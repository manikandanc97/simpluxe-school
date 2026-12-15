export interface AcademicYearOption {
  id: string;
  name: string;
  isCurrent: boolean;
}

export interface SectionItem {
  id: string;
  academicYearId: string;
  classId: string;
  name: string;
  capacity: number | null;
  enrolledStudentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ClassItem {
  id: string;
  name: string;
  displayOrder: number;
  sectionCount: number;
  enrolledStudentCount: number;
  sections: SectionItem[];
  createdAt: string;
  updatedAt: string;
}

export interface ClassesResponse {
  academicYears: AcademicYearOption[];
  selectedAcademicYearId: string | null;
  summary: {
    totalClasses: number;
    totalSections: number;
    totalEnrolledStudents: number;
  };
  items: ClassItem[];
}

export interface ClassInput {
  name: string;
  displayOrder: number;
}

export interface CreateSectionInput {
  academicYearId: string;
  name: string;
  capacity: number | null;
}

export interface UpdateSectionInput {
  name: string;
  capacity: number | null;
}

export class ClassesApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ClassesApiError";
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
    throw new ClassesApiError(
      response.status,
      "Unable to initialize the security token.",
    );
  }
  return payload.csrfToken;
}

async function parse<T>(response: Response): Promise<T> {
  const payload = (await response.json().catch(() => null)) as
    | (T & { error?: string; message?: string | string[] })
    | null;
  if (!response.ok) {
    const raw = payload?.error ?? payload?.message;
    const message = Array.isArray(raw) ? raw.join(", ") : raw;
    throw new ClassesApiError(
      response.status,
      typeof message === "string"
        ? message
        : "The request could not be completed.",
    );
  }
  return payload as T;
}

export async function fetchClasses(
  academicYearId?: string,
  signal?: AbortSignal,
) {
  const query = academicYearId
    ? `?academicYearId=${encodeURIComponent(academicYearId)}`
    : "";
  return parse<ClassesResponse>(
    await fetch(`/api/school-admin/classes${query}`, {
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

export function createClass(input: ClassInput) {
  return mutate<ClassItem>("/api/school-admin/classes", "POST", input);
}

export function updateClass(id: string, input: ClassInput) {
  return mutate<ClassItem>(
    `/api/school-admin/classes/${encodeURIComponent(id)}`,
    "PATCH",
    input,
  );
}

export function deleteClass(id: string) {
  return mutate<{ deleted: true; id: string }>(
    `/api/school-admin/classes/${encodeURIComponent(id)}`,
    "DELETE",
  );
}

export function createSection(classId: string, input: CreateSectionInput) {
  return mutate<SectionItem>(
    `/api/school-admin/classes/${encodeURIComponent(classId)}/sections`,
    "POST",
    input,
  );
}

export function updateSection(id: string, input: UpdateSectionInput) {
  return mutate<SectionItem>(
    `/api/school-admin/sections/${encodeURIComponent(id)}`,
    "PATCH",
    input,
  );
}

export function deleteSection(id: string) {
  return mutate<{ deleted: true; id: string }>(
    `/api/school-admin/sections/${encodeURIComponent(id)}`,
    "DELETE",
  );
}
