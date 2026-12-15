export interface BillingMetricDisplay {
  value: string;
  description: string;
  isDeterminate: boolean;
}

type BillingMetric = "collected" | "pending";

interface GetBillingMetricDisplayOptions {
  metric: BillingMetric;
  totalSchools: number;
  totalEligibleStudents: number;
}

export function getBillingMetricDisplay({
  metric,
}: GetBillingMetricDisplayOptions): BillingMetricDisplay {
  return {
    value: "—",
    description:
      metric === "collected"
        ? "Billing ledger not enabled"
        : "Invoicing not enabled",
    isDeterminate: false,
  };
}
