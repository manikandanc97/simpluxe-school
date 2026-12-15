import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest, NextResponse } from "next/server";
import { callBackendRefresh } from "./backend-auth-client";
import { signInSchoolAdmin } from "../../features/auth/lib/school-admin-login";
import { signInSchoolPortal } from "../../features/auth/lib/portal-login";
import {
  issueCsrfToken,
  setCsrfCookie,
  validateCsrfRequest,
  verifyCsrfToken,
} from "./csrf";
import {
  ACCESS_TOKEN_COOKIE,
  ACTIVE_ROLE_COOKIE,
  CSRF_COOKIE,
  OAUTH_FLOW_COOKIE,
  REFRESH_TOKEN_COOKIE,
  SCHOOL_ID_COOKIE,
  clearOAuthFlowCookie,
  clearSessionCookies,
  readOAuthFlowCookie,
  readSessionCookies,
  sealCookieValue,
  setOAuthFlowCookie,
  setSessionCookies,
  unsealCookieValue,
} from "./session-cookies";
import {
  extractWorkspaceOptions,
  resolveAuthenticatedDestination,
} from "./workspace-routing";
import { POST as selectWorkspacePost } from "../../app/api/auth/select-workspace/route";

test("cookie sealing/unsealing protects tokens and rejects tampered values", () => {
  const sealed = sealCookieValue("secret-jwt-token");
  assert.notEqual(sealed, "secret-jwt-token");
  assert.equal(unsealCookieValue(sealed), "secret-jwt-token");
  assert.equal(unsealCookieValue(`${sealed}tampered`), null);
  assert.equal(unsealCookieValue(undefined), null);
});

test("setSessionCookies sets HttpOnly, SameSite=Lax, and Secure in production", () => {
  const originalEnv = process.env.NODE_ENV;
  try {
    (process.env as Record<string, string | undefined>).NODE_ENV = "production";
    process.env.COOKIE_SECRET = "prod-cookie-secret-at-least-32-chars!!";

    const res = NextResponse.json({ ok: true });
    setSessionCookies(res, {
      accessToken: "acc-1",
      refreshToken: "ref-1",
      expiresIn: 3600,
    });

    const accessCookie = res.cookies.get(ACCESS_TOKEN_COOKIE);
    const refreshCookie = res.cookies.get(REFRESH_TOKEN_COOKIE);
    assert.ok(accessCookie);
    assert.ok(refreshCookie);
    assert.equal(accessCookie.httpOnly, true);
    assert.equal(accessCookie.sameSite, "lax");
    assert.equal(accessCookie.secure, true);
    assert.equal(refreshCookie.httpOnly, true);
    assert.equal(refreshCookie.sameSite, "lax");
    assert.equal(refreshCookie.secure, true);

    clearSessionCookies(res);
    assert.equal(res.cookies.get(ACCESS_TOKEN_COOKIE)?.maxAge, 0);
    assert.equal(res.cookies.get(REFRESH_TOKEN_COOKIE)?.maxAge, 0);
  } finally {
    (process.env as Record<string, string | undefined>).NODE_ENV = originalEnv;
    delete process.env.COOKIE_SECRET;
  }
});

test("readSessionCookies unseals valid cookies from NextRequest", () => {
  const req = new NextRequest("http://localhost:3000/api/auth/session", {
    headers: {
      cookie: [
        `${ACCESS_TOKEN_COOKIE}=${sealCookieValue("acc-123")}`,
        `${REFRESH_TOKEN_COOKIE}=${sealCookieValue("ref-456")}`,
      ].join("; "),
    },
  });

  const parsed = readSessionCookies(req);
  assert.equal(parsed.accessToken, "acc-123");
  assert.equal(parsed.refreshToken, "ref-456");
});

test("CSRF validation enforces signed double-submit token and origin matching", () => {
  const token = issueCsrfToken();
  assert.equal(verifyCsrfToken(token), true);
  assert.equal(verifyCsrfToken("invalid.token"), false);

  const csrfRes = NextResponse.json({ csrfToken: token });
  setCsrfCookie(csrfRes, token);
  assert.equal(csrfRes.cookies.get(CSRF_COOKIE)?.sameSite, "lax");

  const validReq = new NextRequest("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: {
      origin: "http://localhost:3000",
      cookie: `${CSRF_COOKIE}=${token}`,
      "x-csrf-token": token,
    },
  });
  assert.deepEqual(validateCsrfRequest(validReq), { ok: true });

  const missingHeaderReq = new NextRequest(
    "http://localhost:3000/api/auth/login",
    {
      method: "POST",
      headers: {
        origin: "http://localhost:3000",
        cookie: `${CSRF_COOKIE}=${token}`,
      },
    },
  );
  assert.equal(validateCsrfRequest(missingHeaderReq).ok, false);

  const crossOriginReq = new NextRequest(
    "http://localhost:3000/api/auth/login",
    {
      method: "POST",
      headers: {
        origin: "https://evil.example.com",
        cookie: `${CSRF_COOKIE}=${token}`,
        "x-csrf-token": token,
      },
    },
  );
  assert.equal(validateCsrfRequest(crossOriginReq).ok, false);
});

test("callBackendRefresh coalesces concurrent refresh requests with the same token", async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;

  globalThis.fetch = (async () => {
    fetchCalls += 1;
    await new Promise((resolve) => setTimeout(resolve, 25));
    return new Response(
      JSON.stringify({
        accessToken: "rotated-access",
        refreshToken: "rotated-refresh",
        expiresAt: 1900000000,
        expiresIn: 3600,
        user: { userId: "u-1" },
        tenant: {
          user: { id: "u-1" },
          isSuperAdmin: false,
          memberships: [],
          activeSchoolId: null,
          activeRoles: [],
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }) as typeof fetch;

  try {
    const [r1, r2, r3] = await Promise.all([
      callBackendRefresh("same-refresh-token"),
      callBackendRefresh("same-refresh-token"),
      callBackendRefresh("same-refresh-token"),
    ]);

    assert.equal(fetchCalls, 1);
    assert.equal(r1.data?.refreshToken, "rotated-refresh");
    assert.equal(r2.data?.refreshToken, "rotated-refresh");
    assert.equal(r3.data?.refreshToken, "rotated-refresh");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("School Admin login uses the CSRF-protected BFF and requires school-scoped role context", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    if (url === "/api/auth/csrf") {
      return new Response(JSON.stringify({ csrfToken: "dummy-csrf-token" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(JSON.stringify({
      tenant: { activeRoles: ["SCHOOL_ADMIN"], activeSchoolId: "22222222-2222-4222-8222-222222222222" },
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  }) as typeof fetch;

  try {
    const result = await signInSchoolAdmin({
      email: "dummy.admin@example.test",
      password: "Dummy-password-2026!",
    });
    assert.deepEqual(result, { ok: true });
    assert.equal(calls[1].url, "/api/auth/login");
    assert.equal(new Headers(calls[1].init?.headers).get("x-csrf-token"), "dummy-csrf-token");
    const body = JSON.parse(String(calls[1].init?.body)) as { portal?: string };
    assert.equal(body.portal, "school-admin");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("School Admin login surfaces an explicit school choice for multi-school accounts", async () => {
  const originalFetch = globalThis.fetch;
  let call = 0;
  globalThis.fetch = (async () => {
    call += 1;
    if (call === 1) {
      return new Response(JSON.stringify({ csrfToken: "dummy-csrf-token" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(JSON.stringify({
      error: "Select a school to continue",
      selectionRequired: true,
      schools: [
        { id: "22222222-2222-4222-8222-222222222222", name: "Dummy A", code: "DA" },
        { id: "33333333-3333-4333-8333-333333333333", name: "Dummy B", code: "DB" },
      ],
    }), { status: 403, headers: { "Content-Type": "application/json" } });
  }) as typeof fetch;

  try {
    const result = await signInSchoolAdmin({
      email: "multi.admin@example.test",
      password: "Dummy-password-2026!",
    });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.schools?.length, 2);
      assert.equal(result.schools?.[1].code, "DB");
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("OAuth flow cookie is sealed, HttpOnly, SameSite=Lax, and expires", () => {
  const res = NextResponse.json({ ok: true });
  setOAuthFlowCookie(res, {
    flowId: "flow-123",
    state: "state-456",
    portal: "teacher",
    schoolId: null,
    issuedAt: Date.now(),
  });

  const cookie = res.cookies.get(OAUTH_FLOW_COOKIE);
  assert.ok(cookie);
  assert.equal(cookie.httpOnly, true);
  assert.equal(cookie.sameSite, "lax");
  assert.equal(cookie.path, "/api/auth/oauth/google");

  const req = new NextRequest("http://localhost:3000/api/auth/oauth/google/callback", {
    headers: {
      cookie: `${OAUTH_FLOW_COOKIE}=${cookie.value}`,
    },
  });
  const parsed = readOAuthFlowCookie(req);
  assert.equal(parsed?.flowId, "flow-123");
  assert.equal(parsed?.state, "state-456");
  assert.equal(parsed?.portal, "teacher");

  const expiredRes = NextResponse.json({ ok: true });
  setOAuthFlowCookie(expiredRes, {
    flowId: "flow-old",
    state: "state-old",
    portal: "parent",
    schoolId: null,
    issuedAt: Date.now() - 10 * 60 * 1000,
  });
  const expiredReq = new NextRequest("http://localhost:3000/api/auth/oauth/google/callback", {
    headers: {
      cookie: `${OAUTH_FLOW_COOKIE}=${expiredRes.cookies.get(OAUTH_FLOW_COOKIE)?.value}`,
    },
  });
  assert.equal(readOAuthFlowCookie(expiredReq), null);

  clearOAuthFlowCookie(res);
  assert.equal(res.cookies.get(OAUTH_FLOW_COOKIE)?.maxAge, 0);
});

test("setSessionCookies clears SCHOOL_ID_COOKIE when schoolId is null", () => {
  const res = NextResponse.json({ ok: true });
  setSessionCookies(res, {
    accessToken: "acc-1",
    refreshToken: "ref-1",
    expiresIn: 3600,
    schoolId: null,
  });
  assert.equal(res.cookies.get(SCHOOL_ID_COOKIE)?.maxAge, 0);
});

test("signInSchoolPortal enforces Teacher and Parent portal roles via CSRF-protected BFF", async () => {
  const originalFetch = globalThis.fetch;
  let call = 0;
  globalThis.fetch = (async () => {
    call += 1;
    if (call % 2 === 1) {
      return new Response(JSON.stringify({ csrfToken: "dummy-csrf-token" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(
      JSON.stringify({
        tenant: {
          activeRoles: ["TEACHER"],
          activeSchoolId: "22222222-2222-4222-8222-222222222222",
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }) as typeof fetch;

  try {
    const teacherRes = await signInSchoolPortal("teacher", {
      email: "teacher@school.edu",
      password: "Password-123!",
    });
    assert.deepEqual(teacherRes, { ok: true });

    const parentMismatchRes = await signInSchoolPortal("parent", {
      email: "teacher@school.edu",
      password: "Password-123!",
    });
    assert.equal(parentMismatchRes.ok, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("resolveAuthenticatedDestination handles single-role, multi-workspace, suspended, and super-admin routing", () => {
  const schoolA = "11111111-1111-4111-8111-111111111111";
  const schoolB = "22222222-2222-4222-8222-222222222222";

  // Super Admin isolation
  assert.equal(
    resolveAuthenticatedDestination({
      user: {},
      isSuperAdmin: true,
      memberships: [],
      activeSchoolId: null,
      activeRoles: [],
    }),
    "/super-admin",
  );

  // Single-role direct routing
  assert.equal(
    resolveAuthenticatedDestination({
      user: {},
      isSuperAdmin: false,
      memberships: [
        { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "SCHOOL_ADMIN", status: "ACTIVE" },
      ],
      activeSchoolId: schoolA,
      activeRoles: ["SCHOOL_ADMIN"],
    }),
    "/school-admin",
  );
  assert.equal(
    resolveAuthenticatedDestination({
      user: {},
      isSuperAdmin: false,
      memberships: [
        { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "TEACHER", status: "ACTIVE" },
      ],
      activeSchoolId: schoolA,
      activeRoles: ["TEACHER"],
    }),
    "/teacher",
  );
  assert.equal(
    resolveAuthenticatedDestination({
      user: {},
      isSuperAdmin: false,
      memberships: [
        { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "PARENT", status: "ACTIVE" },
      ],
      activeSchoolId: schoolA,
      activeRoles: ["PARENT"],
    }),
    "/parent",
  );

  // Multiple roles in same school -> /select-workspace until chosen
  const multiRoleTenant = {
    user: {},
    isSuperAdmin: false,
    memberships: [
      { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "TEACHER", status: "ACTIVE" },
      { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "PARENT", status: "ACTIVE" },
    ],
    activeSchoolId: null,
    activeRoles: [],
  };
  assert.equal(resolveAuthenticatedDestination(multiRoleTenant), "/select-workspace");

  // Reloading after choosing TEACHER in same school
  assert.equal(
    resolveAuthenticatedDestination(
      { ...multiRoleTenant, activeSchoolId: schoolA, activeRoles: ["TEACHER", "PARENT"] },
      "TEACHER",
    ),
    "/teacher",
  );

  // Multiple schools -> /select-workspace
  assert.equal(
    resolveAuthenticatedDestination({
      user: {},
      isSuperAdmin: false,
      memberships: [
        { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "TEACHER", status: "ACTIVE" },
        { schoolId: schoolB, schoolName: "B", schoolCode: "B", role: "TEACHER", status: "ACTIVE" },
      ],
      activeSchoolId: null,
      activeRoles: [],
    }),
    "/select-workspace",
  );

  // Suspended / unauthorized -> null
  assert.equal(
    resolveAuthenticatedDestination({
      user: {},
      isSuperAdmin: false,
      memberships: [
        { schoolId: schoolA, schoolName: "A", schoolCode: "A", role: "TEACHER", status: "SUSPENDED" },
      ],
      activeSchoolId: null,
      activeRoles: [],
    }),
    null,
  );
  assert.equal(extractWorkspaceOptions({
    user: {},
    isSuperAdmin: false,
    memberships: [],
    activeSchoolId: null,
    activeRoles: [],
  }).length, 0);
});

test("POST /api/auth/select-workspace validates membership server-side and sets/clears cookies", async () => {
  const originalFetch = globalThis.fetch;
  const schoolA = "11111111-1111-4111-8111-111111111111";
  const csrfToken = issueCsrfToken();
  const sealedAccess = sealCookieValue("acc-token");
  const sealedRefresh = sealCookieValue("ref-token");

  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        user: { userId: "u-1" },
        tenant: {
          user: { id: "u-1" },
          isSuperAdmin: false,
          memberships: [
            { schoolId: schoolA, schoolName: "School A", schoolCode: "SA", role: "TEACHER", status: "ACTIVE" },
            { schoolId: schoolA, schoolName: "School A", schoolCode: "SA", role: "PARENT", status: "ACTIVE" },
          ],
          activeSchoolId: schoolA,
          activeRoles: ["TEACHER", "PARENT"],
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    )) as typeof fetch;

  try {
    // Valid selection sets SCHOOL_ID_COOKIE and ACTIVE_ROLE_COOKIE
    const okReq = new NextRequest("http://localhost:3000/api/auth/select-workspace", {
      method: "POST",
      headers: {
        origin: "http://localhost:3000",
        "content-type": "application/json",
        "x-csrf-token": csrfToken,
        cookie: [
          `${CSRF_COOKIE}=${csrfToken}`,
          `${ACCESS_TOKEN_COOKIE}=${sealedAccess}`,
          `${REFRESH_TOKEN_COOKIE}=${sealedRefresh}`,
        ].join("; "),
      },
      body: JSON.stringify({ schoolId: schoolA, role: "TEACHER" }),
    });
    const okRes = await selectWorkspacePost(okReq);
    assert.equal(okRes.status, 200);
    const okBody = (await okRes.json()) as { redirectTo?: string };
    assert.equal(okBody.redirectTo, "/teacher");
    assert.equal(okRes.cookies.get(SCHOOL_ID_COOKIE)?.value, schoolA);
    assert.equal(okRes.cookies.get(ACTIVE_ROLE_COOKIE)?.value, "TEACHER");

    // Client-supplied unauthorized role is rejected with 403 and clears cookies
    const badReq = new NextRequest("http://localhost:3000/api/auth/select-workspace", {
      method: "POST",
      headers: {
        origin: "http://localhost:3000",
        "content-type": "application/json",
        "x-csrf-token": csrfToken,
        cookie: [
          `${CSRF_COOKIE}=${csrfToken}`,
          `${ACCESS_TOKEN_COOKIE}=${sealedAccess}`,
          `${REFRESH_TOKEN_COOKIE}=${sealedRefresh}`,
        ].join("; "),
      },
      body: JSON.stringify({ schoolId: schoolA, role: "SCHOOL_ADMIN" }),
    });
    const badRes = await selectWorkspacePost(badReq);
    assert.equal(badRes.status, 403);
    assert.equal(badRes.cookies.get(ACCESS_TOKEN_COOKIE)?.maxAge, 0);
    assert.equal(badRes.cookies.get(ACTIVE_ROLE_COOKIE)?.maxAge, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
