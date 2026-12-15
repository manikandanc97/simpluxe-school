"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { SchoolProfileFormValues } from "../lib/add-school-schema";
import {
  SchoolsApiError,
  type SchoolDetailResponse,
  updateSchoolRequest,
} from "../lib/schools-api";
import {
  SuperAdminSchoolForm,
  type SchoolFormSubmitHelpers,
} from "./super-admin-school-form";

interface SuperAdminEditSchoolProps {
  school: SchoolDetailResponse;
}

export function SuperAdminEditSchool({ school }: SuperAdminEditSchoolProps) {
  const router = useRouter();

  async function handleSubmit(
    values: SchoolProfileFormValues,
    helpers: SchoolFormSubmitHelpers,
  ) {
    try {
      const updated = await updateSchoolRequest(school.id, values);
      toast.success("School updated", {
        description: `Profile details for ${updated.name} have been saved.`,
      });
      router.push(`/super-admin/schools/${school.id}`);
      router.refresh();
    } catch (error) {
      const message =
        error instanceof SchoolsApiError
          ? error.message
          : "Failed to update school. Please try again.";

      if (error instanceof SchoolsApiError && error.status === 409) {
        helpers.setCodeError(message);
      } else {
        helpers.setFormError(message);
      }
      toast.error("Unable to update school", { description: message });
    }
  }

  return (
    <SuperAdminSchoolForm
      backHref={`/super-admin/schools/${school.id}`}
      backLabel="Back to school details"
      title="Edit school"
      description={`Update profile details for ${school.name}.`}
      defaultValues={{
        name: school.name,
        code: school.code,
        city: school.city,
        email: school.email ?? "",
        phone: school.phone ?? "",
        address: school.address ?? "",
      }}
      submitLabel="Save changes"
      submittingLabel="Saving changes..."
      submitIcon="save"
      requireDirtyToSubmit
      onValidSubmit={handleSubmit}
    />
  );
}
