import { z } from "zod";

export const schoolProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "School name is required.")
    .min(2, "School name must be at least 2 characters.")
    .max(120, "School name must be 120 characters or fewer."),
  code: z
    .string()
    .trim()
    .min(1, "School code is required.")
    .regex(
      /^[A-Za-z0-9_-]{2,20}$/,
      "School code must be 2–20 characters using letters, numbers, hyphens, or underscores."
    ),
  city: z
    .string()
    .trim()
    .min(1, "City / Town is required.")
    .max(80, "City / Town must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || z.string().email().safeParse(value).success,
      "Enter a valid email address."
    ),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[+\d\s()-]{7,20}$/.test(value),
      "Enter a valid contact number."
    ),
  address: z
    .string()
    .trim()
    .max(300, "Address must be 300 characters or fewer."),
});

export type SchoolProfileFormValues = z.infer<typeof schoolProfileSchema>;

export function generateSchoolCode(schoolName: string): string {
  const words = schoolName
    .trim()
    .replace(/[^A-Za-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return "";
  }

  if (words.length === 1) {
    return words[0].toUpperCase().slice(0, 10);
  }

  return words
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 10);
}

/** Backwards-compatible aliases for existing imports */
export const addSchoolSchema = schoolProfileSchema;
export type AddSchoolFormValues = SchoolProfileFormValues;

export const schoolAdministratorSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required.")
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[+\d\s()-]{7,20}$/.test(value),
      "Enter a valid contact number."
    ),
});

export type SchoolAdministratorFormValues = z.infer<
  typeof schoolAdministratorSchema
>;
