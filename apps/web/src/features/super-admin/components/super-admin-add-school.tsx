"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { SchoolProfileFormValues } from "../lib/add-school-schema";
import { SchoolsApiError, createSchoolRequest } from "../lib/schools-api";
import {
  SuperAdminSchoolForm,
  type SchoolFormSubmitHelpers,
} from "./super-admin-school-form";

const EMPTY_SCHOOL_VALUES: SchoolProfileFormValues = {
  name: "",
  code: "",
  city: "",
  email: "",
  phone: "",
  address: "",
};

export function SuperAdminAddSchool() {
  const router = useRouter();

  async function handleSubmit(
    values: SchoolProfileFormValues,
    helpers: SchoolFormSubmitHelpers,
  ) {
    try {
      const created = await createSchoolRequest(values);
      toast.success("School created", {
        description: `${created.name} (${created.code}) has been registered.`,
      });
      router.push(`/super-admin/schools/${created.id}`);
      router.refresh();
    } catch (error) {
      const message =
        error instanceof SchoolsApiError
          ? error.message
          : "Failed to create school. Please try again.";

      if (error instanceof SchoolsApiError && error.status === 409) {
        helpers.setCodeError(message);
      } else {
        helpers.setFormError(message);
      }
      toast.error("Unable to create school", { description: message });
    }
  }

  return (
    <SuperAdminSchoolForm
      backHref="/super-admin/schools"
      backLabel="Back to schools"
      title="Add school"
      description="Register a new school on the platform."
      defaultValues={EMPTY_SCHOOL_VALUES}
      submitLabel="Create school"
      submittingLabel="Creating school..."
      submitIcon="create"
      onValidSubmit={handleSubmit}
    />
  );
}
