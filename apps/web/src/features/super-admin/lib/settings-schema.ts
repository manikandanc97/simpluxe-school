import { z } from "zod";

export const generalSettingsSchema = z.object({
  applicationName: z
    .string()
    .trim()
    .min(1, "Application name is required.")
    .min(2, "Application name must be at least 2 characters.")
    .max(80, "Application name must be 80 characters or fewer."),
  supportEmail: z
    .string()
    .trim()
    .min(1, "Support email is required.")
    .email("Enter a valid support email address."),
  supportPhone: z
    .string()
    .trim()
    .min(1, "Support phone number is required.")
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid support phone number."),
});

export type GeneralSettingsFormValues = z.infer<typeof generalSettingsSchema>;

export const billingSettingsSchema = z.object({
  annualPricePerStudentInr: z
    .number({ message: "Enter a valid annual price." })
    .int("Annual price must be a whole number in INR.")
    .min(50, "Annual price must be at least ₹50 per student.")
    .max(50000, "Annual price must be ₹50,000 or less."),
});

export type BillingSettingsFormValues = z.infer<typeof billingSettingsSchema>;

export const maintenanceSettingsSchema = z.object({
  maintenanceMessage: z
    .string()
    .trim()
    .min(10, "Maintenance message must be at least 10 characters.")
    .max(300, "Maintenance message must be 300 characters or fewer."),
});

export type MaintenanceSettingsFormValues = z.infer<
  typeof maintenanceSettingsSchema
>;
