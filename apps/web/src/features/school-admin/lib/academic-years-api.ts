export type AcademicYearStatus =
  "CURRENT" | "ACTIVE" | "UPCOMING" | "COMPLETED";

export interface AcademicYearItem {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  status: AcademicYearStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AcademicYearsResponse {
  summary: { total: number; current: string | null };
  items: AcademicYearItem[];
}

export interface AcademicYearInput {
  name: string;
  startDate: string;
  endDate: string;
  isCurrent?: boolean;
}

export class AcademicYearsApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "AcademicYearsApiError";
  }
}

function csrfCookie(): string | null {
  const match =
    typeof document === "undefined"
      ? null
      : document.cookie
          .split(";")
          .map((part) => part.trim())
          .find((part) => part.startsWith("simpluxe_csrf="));
  return match
    ? decodeURIComponent(match.slice("simpluxe_csrf=".length))
    : null;
}

async function csrfToken(): Promise<string> {
  const existing = csrfCookie();
  if (existing) return existing;
  const response = await fetch("/api/auth/csrf", {
    credentials: "include",
    cache: "no-store",
  });
  const payload = (await response.json().catch(() => null)) as {
    csrfToken?: string;
  } | null;
  if (!response.ok || !payload?.csrfToken) {
    throw new AcademicYearsApiError(
      response.status,
      "Unable to initialize the security token.",
    );
  }
  return payload.csrfToken;
}

async function parse<T>(response: Response): Promise<T> {
  const payload = (await response.json().catch(() => null)) as
    (T & { error?: string; message?: string | string[] }) | null;
  if (!response.ok) {
    const raw = payload?.error ?? payload?.message;
    const message = Array.isArray(raw) ? raw.join(", ") : raw;
    throw new AcademicYearsApiError(
      response.status,
      typeof message === "string"
        ? message
        : "The request could not be completed.",
    );
  }
  return payload as T;
}

export async function fetchAcademicYears(signal?: AbortSignal) {
  return parse<AcademicYearsResponse>(
    await fetch("/api/school-admin/academic-years", {
      credentials: "include",
      cache: "no-store",
      signal,
    }),
  );
}

async function mutate<T>(
  path: string,
  method: "POST" | "PATCH" | "DELETE",
  body?: unknown,
) {
  const token = await csrfToken();
  return parse<T>(
    await fetch(path, {
      method,
      credentials: "include",
      headers: {
        "x-csrf-token": token,
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    }),
  );
}

export function createAcademicYear(input: AcademicYearInput) {
  return mutate<AcademicYearItem>(
    "/api/school-admin/academic-years",
    "POST",
    input,
  );
}

export function updateAcademicYear(
  id: string,
  input: Omit<AcademicYearInput, "isCurrent">,
) {
  return mutate<AcademicYearItem>(
    `/api/school-admin/academic-years/${encodeURIComponent(id)}`,
    "PATCH",
    input,
  );
}

export function setCurrentAcademicYear(id: string) {
  return mutate<AcademicYearItem>(
    `/api/school-admin/academic-years/${encodeURIComponent(id)}/current`,
    "POST",
    {},
  );
}

export function deleteAcademicYear(id: string) {
  return mutate<{ deleted: true; id: string }>(
    `/api/school-admin/academic-years/${encodeURIComponent(id)}`,
    "DELETE",
  );
}
