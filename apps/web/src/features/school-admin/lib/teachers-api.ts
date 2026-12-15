export type TeacherMembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";
export type TeacherStatusFilterValue = "ALL" | TeacherMembershipStatus;

export interface AcademicYearOption {
  id: string;
  name: string;
  isCurrent: boolean;
}

export interface TeacherAssignmentItem {
  id: string;
  sectionId: string;
  sectionName: string;
  classId: string;
  className: string;
  academicYearId: string;
  subjectName: string | null;
  isClassTeacher: boolean;
  createdAt: string;
}

export interface TeacherItem {
  id: string;
  membershipId: string;
  fullName: string;
  employeeId: string | null;
  email: string;
  phone: string | null;
  membershipStatus: TeacherMembershipStatus;
  createdAt: string;
  updatedAt: string;
  assignments: TeacherAssignmentItem[];
  provisioning?: "PROVISIONED" | "EXISTING_USER";
}

export interface TeachersResponse {
  academicYears: AcademicYearOption[];
  selectedAcademicYearId: string | null;
  summary: {
    totalTeachers: number;
    activeTeachers: number;
    inactiveTeachers: number;
    suspendedTeachers: number;
    invitedTeachers: number;
    assignedTeachersInYear: number;
  };
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  items: TeacherItem[];
}

export interface ListTeachersParams {
  academicYearId?: string;
  search?: string;
  status?: TeacherStatusFilterValue;
  page?: number;
  pageSize?: number;
}

export interface CreateTeacherInput {
  fullName: string;
  employeeId: string;
  email: string;
  phone?: string | null;
}

export interface UpdateTeacherInput {
  fullName: string;
  employeeId?: string;
  phone?: string | null;
}

export interface CreateTeacherAssignmentInput {
  sectionId: string;
  subjectName?: string | null;
  isClassTeacher?: boolean;
}

export class TeachersApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "TeachersApiError";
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
    throw new TeachersApiError(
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
    throw new TeachersApiError(
      response.status,
      typeof message === "string"
        ? message
        : "The request could not be completed.",
    );
  }
  return payload as T;
}

export async function fetchTeachers(
  params: ListTeachersParams = {},
  signal?: AbortSignal,
) {
  const searchParams = new URLSearchParams();
  if (params.academicYearId) {
    searchParams.set("academicYearId", params.academicYearId);
  }
  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.status && params.status !== "ALL") {
    searchParams.set("status", params.status);
  }
  if (params.page) {
    searchParams.set("page", String(params.page));
  }
  if (params.pageSize) {
    searchParams.set("pageSize", String(params.pageSize));
  }
  const query = searchParams.toString();
  return parse<TeachersResponse>(
    await fetch(`/api/school-admin/teachers${query ? `?${query}` : ""}`, {
      credentials: "include",
      cache: "no-store",
      signal,
    }),
  );
}

export async function fetchTeacherDetail(
  membershipId: string,
  academicYearId?: string,
  signal?: AbortSignal,
) {
  const query = academicYearId
    ? `?academicYearId=${encodeURIComponent(academicYearId)}`
    : "";
  return parse<TeacherItem>(
    await fetch(
      `/api/school-admin/teachers/${encodeURIComponent(membershipId)}${query}`,
      {
        credentials: "include",
        cache: "no-store",
        signal,
      },
    ),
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

export function createTeacher(input: CreateTeacherInput) {
  return mutate<TeacherItem>("/api/school-admin/teachers", "POST", input);
}

export function updateTeacher(membershipId: string, input: UpdateTeacherInput) {
  return mutate<TeacherItem>(
    `/api/school-admin/teachers/${encodeURIComponent(membershipId)}`,
    "PATCH",
    input,
  );
}

export function updateTeacherStatus(
  membershipId: string,
  status: "ACTIVE" | "SUSPENDED",
) {
  return mutate<TeacherItem>(
    `/api/school-admin/teachers/${encodeURIComponent(membershipId)}/status`,
    "PATCH",
    { status },
  );
}

export function createTeacherAssignment(
  membershipId: string,
  input: CreateTeacherAssignmentInput,
) {
  return mutate<TeacherAssignmentItem>(
    `/api/school-admin/teachers/${encodeURIComponent(membershipId)}/assignments`,
    "POST",
    input,
  );
}

export function deleteTeacherAssignment(
  membershipId: string,
  assignmentId: string,
) {
  return mutate<{ deleted: true; id: string }>(
    `/api/school-admin/teachers/${encodeURIComponent(membershipId)}/assignments/${encodeURIComponent(assignmentId)}`,
    "DELETE",
  );
}
