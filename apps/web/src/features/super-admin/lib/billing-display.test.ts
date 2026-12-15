import assert from "node:assert/strict";
import test from "node:test";
import { getBillingMetricDisplay } from "./billing-display";

test("does not infer collected or pending money without a billing ledger", () => {
  assert.deepEqual(
    getBillingMetricDisplay({
      metric: "collected",
      totalSchools: 0,
      totalEligibleStudents: 0,
    }),
    {
      value: "—",
      description: "Billing ledger not enabled",
      isDeterminate: false,
    },
  );

  assert.equal(
    getBillingMetricDisplay({
      metric: "pending",
      totalSchools: 0,
      totalEligibleStudents: 0,
    }).value,
    "—",
  );
});

test("uses a neutral dash when billing values cannot be determined", () => {
  for (const population of [
    { totalSchools: 1, totalEligibleStudents: 0 },
    { totalSchools: 1, totalEligibleStudents: 24 },
  ]) {
    const display = getBillingMetricDisplay({
      metric: "collected",
      ...population,
    });

    assert.equal(display.value, "—");
    assert.equal(display.isDeterminate, false);
  }
});
