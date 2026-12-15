import type { SchoolProfileFormValues } from "./add-school-schema";

export type SchoolStatus = "ACTIVE" | "SUSPENDED" | "ARCHIVED";

export type SchoolAdminMembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";

export interface SchoolSummaryItem {
  id: string;
  name: string;
  code: string;
  city: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  timezone: string;
  status: SchoolStatus;
  createdAt: string;
  updatedAt: string;
  studentCount: number;
}

export interface ListSchoolsResponse {
  items: SchoolSummaryItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  summary: {
    total: number;
    active: number;
    inactive: number;
  };
}

export interface SchoolAdministratorItem {
  id: string;
  membershipId: string;
  fullName: string;
  email: string;
  phone: string | null;
  membershipStatus: SchoolAdminMembershipStatus;
  assignedAt: string;
}

export interface AssignSchoolAdministratorInput {
  fullName: string;
  email: string;
  phone?: string | null;
}

export interface SchoolDetailResponse {
  id: string;
  name: string;
  code: string;
  city: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  timezone: string;
  status: SchoolStatus;
  createdAt: string;
  updatedAt: string;
  currentAcademicYear: string | null;
  metrics: {
    students: number;
    teachers: number;
    classes: number;
    sections: number;
  };
  administrators: SchoolAdministratorItem[];
}

export interface ArchiveOrDeleteSchoolResponse {
  action: "ARCHIVED" | "DELETED";
  school: {
    id: string;
    name: string;
    code: string;
    status: SchoolStatus;
  };
}

export class SchoolsApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "SchoolsApiError";
    this.status = status;
  }
}

export function formatSchoolDateLabel(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function readCsrfCookieFromDocument(): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith("simpluxe_csrf=")) {
      return decodeURIComponent(trimmed.slice("simpluxe_csrf=".length));
    }
  }
  return null;
}

async function getCsrfToken(): Promise<string> {
  const existing = readCsrfCookieFromDocument();
  if (existing) {
    return existing;
  }

  const res = await fetch("/api/auth/csrf", {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) {
    throw new SchoolsApiError(
      res.status,
      "Unable to initialize security token. Please refresh and try again.",
    );
  }
  const data = (await res.json()) as { csrfToken?: string };
  if (!data.csrfToken) {
    throw new SchoolsApiError(
      500,
      "Unable to initialize security token. Please refresh and try again.",
    );
  }
  return data.csrfToken;
}

async function parseApiResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json().catch(() => null)) as
    | (T & { error?: string; message?: string | string[] })
    | null;

  if (!response.ok) {
    const rawMsg = payload?.error ?? payload?.message;
    const message = Array.isArray(rawMsg)
      ? rawMsg.join(", ")
      : typeof rawMsg === "string" && rawMsg.trim().length > 0
        ? rawMsg
        : "An unexpected error occurred. Please try again.";
    throw new SchoolsApiError(response.status, message);
  }

  return payload as T;
}

export async function fetchSchoolsList(params: {
  search?: string;
  status?: "all" | SchoolStatus;
  page?: number;
  pageSize?: number;
  signal?: AbortSignal;
}): Promise<ListSchoolsResponse> {
  const sp = new URLSearchParams();
  if (params.search && params.search.trim().length > 0) {
    sp.set("search", params.search.trim());
  }
  if (params.status && params.status !== "all") {
    sp.set("status", params.status);
  }
  if (params.page && params.page > 0) {
    sp.set("page", String(params.page));
  }
  if (params.pageSize && params.pageSize > 0) {
    sp.set("pageSize", String(params.pageSize));
  }

  const query = sp.toString();
  const res = await fetch(
    query ? `/api/super-admin/schools?${query}` : "/api/super-admin/schools",
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      signal: params.signal,
    },
  );

  return parseApiResponse<ListSchoolsResponse>(res);
}

export async function createSchoolRequest(
  values: SchoolProfileFormValues,
): Promise<SchoolSummaryItem> {
  const csrfToken = await getCsrfToken();
  const res = await fetch("/api/super-admin/schools", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "x-csrf-token": csrfToken,
    },
    body: JSON.stringify({
      name: values.name.trim(),
      code: values.code.trim(),
      city: values.city.trim(),
      email: values.email.trim() || null,
      phone: values.phone.trim() || null,
      address: values.address.trim() || null,
    }),
  });

  return parseApiResponse<SchoolSummaryItem>(res);
}

export async function updateSchoolRequest(
  schoolId: string,
  values: SchoolProfileFormValues,
): Promise<SchoolSummaryItem> {
  const csrfToken = await getCsrfToken();
  const res = await fetch(
    `/api/super-admin/schools/${encodeURIComponent(schoolId)}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "x-csrf-token": csrfToken,
      },
      body: JSON.stringify({
        name: values.name.trim(),
        code: values.code.trim(),
        city: values.city.trim(),
        email: values.email.trim() || null,
        phone: values.phone.trim() || null,
        address: values.address.trim() || null,
      }),
    },
  );

  return parseApiResponse<SchoolSummaryItem>(res);
}

export async function updateSchoolStatusRequest(
  schoolId: string,
  status: SchoolStatus,
): Promise<SchoolSummaryItem> {
  const csrfToken = await getCsrfToken();
  const res = await fetch(
    `/api/super-admin/schools/${encodeURIComponent(schoolId)}/status`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "x-csrf-token": csrfToken,
      },
      body: JSON.stringify({ status }),
    },
  );

  return parseApiResponse<SchoolSummaryItem>(res);
}

export async function archiveOrDeleteSchoolRequest(
  schoolId: string,
): Promise<ArchiveOrDeleteSchoolResponse> {
  const csrfToken = await getCsrfToken();
  const res = await fetch(
    `/api/super-admin/schools/${encodeURIComponent(schoolId)}`,
    {
      method: "DELETE",
      credentials: "include",
      headers: {
        "x-csrf-token": csrfToken,
      },
    },
  );

  return parseApiResponse<ArchiveOrDeleteSchoolResponse>(res);
}

export async function assignSchoolAdministratorRequest(
  schoolId: string,
  input: AssignSchoolAdministratorInput,
): Promise<SchoolAdministratorItem & { provisioning: "INVITED" | "EXISTING_USER" }> {
  const csrfToken = await getCsrfToken();
  const res = await fetch(
    `/api/super-admin/schools/${encodeURIComponent(schoolId)}/administrators`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      body: JSON.stringify(input),
    },
  );
  return parseApiResponse(res);
}

export async function updateSchoolAdministratorStatusRequest(
  schoolId: string,
  membershipId: string,
  status: "ACTIVE" | "SUSPENDED",
): Promise<SchoolAdministratorItem> {
  const csrfToken = await getCsrfToken();
  const res = await fetch(
    `/api/super-admin/schools/${encodeURIComponent(schoolId)}/administrators/${encodeURIComponent(membershipId)}/status`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      body: JSON.stringify({ status }),
    },
  );
  return parseApiResponse(res);
}
