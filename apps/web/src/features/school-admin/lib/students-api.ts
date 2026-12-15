export type StudentStatus = "ACTIVE" | "INACTIVE" | "ALUMNI" | "TRANSFERRED";
export type StudentStatusFilterValue = "ALL" | StudentStatus;
export type EnrollmentStatus =
  | "ACTIVE"
  | "PROMOTED"
  | "RETAINED"
  | "TRANSFERRED"
  | "GRADUATED"
  | "WITHDRAWN";

export interface AcademicYearOption {
  id: string;
  name: string;
  isCurrent: boolean;
}

export interface StudentSectionOption {
  id: string;
  name: string;
  classId: string;
  academicYearId: string;
  capacity: number | null;
  enrolledStudentCount: number;
}

export interface StudentClassOption {
  id: string;
  name: string;
  displayOrder: number;
  sections: StudentSectionOption[];
}

export interface StudentEnrollmentItem {
  id: string;
  academicYearId: string;
  academicYearName: string;
  academicYearIsCurrent: boolean;
  classId: string;
  className: string;
  sectionId: string;
  sectionName: string;
  rollNumber: string | null;
  status: EnrollmentStatus;
  previousEnrollmentId: string | null;
  effectiveFrom: string;
  effectiveTo: string | null;
  createdAt: string;
}

export interface StudentItem {
  id: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  fullName: string;
  dateOfBirth: string | null;
  status: StudentStatus;
  currentEnrollment: StudentEnrollmentItem | null;
  createdAt: string;
  updatedAt: string;
}

export interface StudentDetailItem extends StudentItem {
  enrollments: StudentEnrollmentItem[];
}

export interface StudentsResponse {
  academicYears: AcademicYearOption[];
  selectedAcademicYearId: string | null;
  classes: StudentClassOption[];
  summary: {
    totalStudents: number;
    activeStudents: number;
    inactiveStudents: number;
  };
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  items: StudentItem[];
}

export interface ListStudentsParams {
  academicYearId?: string;
  classId?: string;
  sectionId?: string;
  status?: StudentStatusFilterValue;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CreateStudentInput {
  admissionNo: string;
  firstName: string;
  lastName: string;
  academicYearId: string;
  classId?: string;
  sectionId: string;
  rollNumber?: string | null;
  dateOfBirth?: string | null;
  status?: StudentStatus;
}

export interface UpdateStudentInput {
  admissionNo?: string;
  firstName?: string;
  lastName?: string;
  academicYearId?: string;
  classId?: string;
  sectionId?: string;
  rollNumber?: string | null;
  dateOfBirth?: string | null;
  status?: StudentStatus;
}

export class StudentsApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "StudentsApiError";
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
    throw new StudentsApiError(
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
    const rawMessage = Array.isArray(raw) ? raw.join(", ") : raw;
    const isInternalOrRouteError =
      response.status >= 500 ||
      (typeof rawMessage === "string" &&
        /^Cannot (GET|POST|PATCH|PUT|DELETE)\s+/i.test(rawMessage));

    const friendlyMessage = isInternalOrRouteError
      ? "Unable to reach the students service right now. Please try again."
      : typeof rawMessage === "string" && rawMessage.trim().length > 0
        ? rawMessage
        : "The request could not be completed.";

    throw new StudentsApiError(response.status, friendlyMessage);
  }
  return payload as T;
}

export async function fetchStudents(
  params: ListStudentsParams = {},
  signal?: AbortSignal,
) {
  const searchParams = new URLSearchParams();
  if (params.academicYearId) {
    searchParams.set("academicYearId", params.academicYearId);
  }
  if (params.classId) {
    searchParams.set("classId", params.classId);
  }
  if (params.sectionId) {
    searchParams.set("sectionId", params.sectionId);
  }
  if (params.status && params.status !== "ALL") {
    searchParams.set("status", params.status);
  }
  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.page) {
    searchParams.set("page", String(params.page));
  }
  if (params.pageSize) {
    searchParams.set("pageSize", String(params.pageSize));
  }
  const query = searchParams.toString();
  return parse<StudentsResponse>(
    await fetch(`/api/school-admin/students${query ? `?${query}` : ""}`, {
      credentials: "include",
      cache: "no-store",
      signal,
    }),
  );
}

export async function fetchStudent(
  studentId: string,
  academicYearId?: string,
  signal?: AbortSignal,
) {
  const query = academicYearId
    ? `?academicYearId=${encodeURIComponent(academicYearId)}`
    : "";
  return parse<StudentDetailItem>(
    await fetch(
      `/api/school-admin/students/${encodeURIComponent(studentId)}${query}`,
      {
        credentials: "include",
        cache: "no-store",
        signal,
      },
    ),
  );
}

export async function createStudent(input: CreateStudentInput) {
  const token = await csrfToken();
  return parse<StudentDetailItem>(
    await fetch("/api/school-admin/students", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "x-csrf-token": token,
      },
      body: JSON.stringify(input),
    }),
  );
}

export async function updateStudent(
  studentId: string,
  input: UpdateStudentInput,
) {
  const token = await csrfToken();
  return parse<StudentDetailItem>(
    await fetch(`/api/school-admin/students/${encodeURIComponent(studentId)}`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "x-csrf-token": token,
      },
      body: JSON.stringify(input),
    }),
  );
}

export async function updateStudentStatus(
  studentId: string,
  status: StudentStatus,
) {
  const token = await csrfToken();
  return parse<{ id: string; status: StudentStatus; updatedAt: string }>(
    await fetch(
      `/api/school-admin/students/${encodeURIComponent(studentId)}/status`,
      {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": token,
        },
        body: JSON.stringify({ status }),
      },
    ),
  );
}
