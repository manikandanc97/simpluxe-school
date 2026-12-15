import { z } from "zod";

export const inviteUserSchema = z.object({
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
  role: z.enum(["SCHOOL_ADMIN", "TEACHER", "PARENT"], {
    message: "Select a school role.",
  }),
  schoolId: z.string().trim().min(1, "Select an assigned school."),
});

export type InviteUserFormValues = z.infer<typeof inviteUserSchema>;

export const manageAccessSchema = z.object({
  role: z.enum(["SCHOOL_ADMIN", "TEACHER", "PARENT"], {
    message: "Select a school role.",
  }),
  schoolId: z.string().trim().min(1, "Select an assigned school."),
});

export type ManageAccessFormValues = z.infer<typeof manageAccessSchema>;
