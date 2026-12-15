export type ParentMembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";
export type ParentStatusFilterValue = "ALL" | ParentMembershipStatus;
export type ParentRelationshipValue = "MOTHER" | "FATHER" | "GUARDIAN";
export type StudentStatusValue = "ACTIVE" | "ALUMNI" | "TRANSFERRED" | "INACTIVE";

export interface ParentLinkedStudentItem {
  linkId: string;
  studentId: string;
  admissionNo: string;
  fullName: string;
  studentStatus: StudentStatusValue;
  relationship: ParentRelationshipValue;
  isPrimary: boolean;
  className: string | null;
  sectionName: string | null;
  createdAt: string;
}

export interface ParentItem {
  id: string;
  membershipId: string;
  fullName: string;
  email: string;
  phone: string | null;
  membershipStatus: ParentMembershipStatus;
  createdAt: string;
  updatedAt: string;
  linkedStudents: ParentLinkedStudentItem[];
  provisioning?: "PROVISIONED" | "EXISTING_USER";
}

export interface SelectableStudentItem {
  id: string;
  admissionNo: string;
  fullName: string;
  status: StudentStatusValue;
  className: string | null;
  sectionName: string | null;
}

export interface ParentsResponse {
  summary: {
    totalParents: number;
    activeParents: number;
    linkedStudents: number;
  };
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  items: ParentItem[];
}

export interface ListParentsParams {
  search?: string;
  status?: ParentStatusFilterValue;
  page?: number;
  pageSize?: number;
}

export interface CreateParentInput {
  fullName: string;
  email: string;
  phone?: string | null;
  studentId?: string;
  relationship?: ParentRelationshipValue;
  isPrimary?: boolean;
}

export interface UpdateParentInput {
  fullName: string;
  phone?: string | null;
}

export interface LinkParentStudentInput {
  studentId: string;
  relationship: ParentRelationshipValue;
  isPrimary?: boolean;
}

export class ParentsApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ParentsApiError";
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

  if (!match) return null;
  const value = match.slice("simpluxe_csrf=".length);
  return value ? decodeURIComponent(value) : null;
}

async function parseErrorMessage(response: Response): Promise<string> {
  if (response.status >= 500) {
    return "Unable to complete the request right now. Please try again.";
  }

  const body = (await response.json().catch(() => null)) as
    | { error?: string; message?: string | string[] }
    | null;

  const rawMessage = Array.isArray(body?.message)
    ? String(body.message[0] ?? "")
    : typeof body?.message === "string"
      ? body.message
      : typeof body?.error === "string"
        ? body.error
        : "";

  if (
    response.status === 404 &&
    (!rawMessage || rawMessage.startsWith("Cannot "))
  ) {
    return "Parents service endpoint could not be reached. Please try again.";
  }

  if (rawMessage.trim().length > 0 && !rawMessage.startsWith("Cannot ")) {
    return rawMessage;
  }

  return "Unable to complete the request. Please try again.";
}

async function requestJson<T>(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  const method = (init.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    const csrf = csrfCookie();
    if (csrf) {
      headers.set("x-csrf-token", csrf);
    }
    if (init.body && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
  }

  const response = await fetch(input, {
    ...init,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new ParentsApiError(response.status, await parseErrorMessage(response));
  }

  return (await response.json()) as T;
}

export function fetchParents(
  params: ListParentsParams = {},
  signal?: AbortSignal,
): Promise<ParentsResponse> {
  const searchParams = new URLSearchParams();
  if (params.search) searchParams.set("search", params.search);
  if (params.status && params.status !== "ALL") {
    searchParams.set("status", params.status);
  }
  if (params.page) searchParams.set("page", String(params.page));
  if (params.pageSize) searchParams.set("pageSize", String(params.pageSize));
  const query = searchParams.toString();

  return requestJson<ParentsResponse>(
    query ? `/api/school-admin/parents?${query}` : "/api/school-admin/parents",
    { method: "GET", signal },
  );
}

export function fetchSelectableStudents(
  signal?: AbortSignal,
): Promise<SelectableStudentItem[]> {
  return requestJson<SelectableStudentItem[]>(
    "/api/school-admin/parents/students",
    { method: "GET", signal },
  );
}

export function createParent(input: CreateParentInput): Promise<ParentItem> {
  return requestJson<ParentItem>("/api/school-admin/parents", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateParent(
  membershipId: string,
  input: UpdateParentInput,
): Promise<ParentItem> {
  return requestJson<ParentItem>(
    `/api/school-admin/parents/${encodeURIComponent(membershipId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
}

export function updateParentStatus(
  membershipId: string,
  status: "ACTIVE" | "SUSPENDED",
): Promise<ParentItem> {
  return requestJson<ParentItem>(
    `/api/school-admin/parents/${encodeURIComponent(membershipId)}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
}

export function linkParentStudent(
  membershipId: string,
  input: LinkParentStudentInput,
): Promise<ParentLinkedStudentItem> {
  return requestJson<ParentLinkedStudentItem>(
    `/api/school-admin/parents/${encodeURIComponent(membershipId)}/links`,
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}

export function unlinkParentStudent(
  membershipId: string,
  linkId: string,
): Promise<{ unlinked: true; linkId: string }> {
  return requestJson<{ unlinked: true; linkId: string }>(
    `/api/school-admin/parents/${encodeURIComponent(membershipId)}/links/${encodeURIComponent(linkId)}`,
    {
      method: "DELETE",
    },
  );
}
