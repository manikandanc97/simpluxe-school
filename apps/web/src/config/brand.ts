export const brandConfig = {
  name: "Simpluxe School",
  shortName: "Simpluxe",
  productTag: "School",
  wordmark: {
    prefix: "Simp",
    accent: "luxe",
  },
  description:
    "Clean, unified school management platform for administrators, teachers, and parents.",
  version: "Phase 1",
} as const;

export type BrandConfig = typeof brandConfig;
