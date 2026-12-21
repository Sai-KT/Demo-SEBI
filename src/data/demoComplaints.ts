import type {
  ComplaintGrandTotalRow,
  ComplaintSource,
  ComplaintSourceRow,
  ComplaintsDataset,
} from "@/types/config";

/** Exact 3 official SEBI Annexure E complaint source rows (no Stock Exchanges row). */
export const OFFICIAL_ANNEXURE_E_SOURCES: readonly ComplaintSource[] = [
  "Directly from Investors",
  "SEBI (SCORES)",
  "Other Sources (if any)",
];

/**
 * Illustrative DEMO MODE complaints dataset structured strictly per
 * SEBI Annexure E. Replace with verified monthly records (or a database
 * adapter) before setting `clientConfig.isDemoMode` to `false`.
 */
export const demoComplaints: ComplaintsDataset = {
  asOfMonthLabel: "November 2026",
  lastUpdatedDate: "December 5, 2026",
  currentMonthRows: [
    {
      srNo: 1,
      receivedFrom: "Directly from Investors",
      pendingLastMonth: 0,
      received: 1,
      resolved: 1,
      totalPending: 0,
      pendingOver3Months: 0,
      avgResolutionDays: 3,
    },
    {
      srNo: 2,
      receivedFrom: "SEBI (SCORES)",
      pendingLastMonth: 0,
      received: 0,
      resolved: 0,
      totalPending: 0,
      pendingOver3Months: 0,
      avgResolutionDays: null,
    },
    {
      srNo: 3,
      receivedFrom: "Other Sources (if any)",
      pendingLastMonth: 0,
      received: 0,
      resolved: 0,
      totalPending: 0,
      pendingOver3Months: 0,
      avgResolutionDays: null,
    },
  ],
  impersonationComplaintsCount: 0,
  impersonationLabel:
    "Number of complaints received during the month against the RA due to impersonation by some other entity",
  footnotes: {
    resolvedNote:
      "* Inclusive of complaints of previous months resolved in the current month.",
    pendingNote:
      "# Inclusive of complaints pending as on the last day of the month.",
    avgTimeNote:
      "^ Average Resolution time is the sum total of time taken to resolve each complaint in days, in the current month divided by total number of complaints resolved in the current month.",
  },
  fyLabel: "FY 2026-27",
  fyMonthlyTrend: [
    {
      srNo: 1,
      month: "April 2026",
      carriedForward: 0,
      received: 0,
      resolved: 0,
      pending: 0,
    },
    {
      srNo: 2,
      month: "May 2026",
      carriedForward: 0,
      received: 0,
      resolved: 0,
      pending: 0,
    },
    {
      srNo: 3,
      month: "June 2026",
      carriedForward: 0,
      received: 1,
      resolved: 1,
      pending: 0,
    },
    {
      srNo: 4,
      month: "July 2026",
      carriedForward: 0,
      received: 0,
      resolved: 0,
      pending: 0,
    },
    {
      srNo: 5,
      month: "August 2026",
      carriedForward: 0,
      received: 0,
      resolved: 0,
      pending: 0,
    },
    {
      srNo: 6,
      month: "September 2026",
      carriedForward: 0,
      received: 0,
      resolved: 0,
      pending: 0,
    },
    {
      srNo: 7,
      month: "October 2026",
      carriedForward: 0,
      received: 0,
      resolved: 0,
      pending: 0,
    },
    {
      srNo: 8,
      month: "November 2026",
      carriedForward: 0,
      received: 1,
      resolved: 1,
      pending: 0,
    },
  ],
  annualTrend: [
    {
      srNo: 1,
      year: "FY 2024-25",
      carriedForward: 0,
      received: 1,
      resolved: 1,
      pending: 0,
    },
    {
      srNo: 2,
      year: "FY 2025-26",
      carriedForward: 0,
      received: 2,
      resolved: 2,
      pending: 0,
    },
    {
      srNo: 3,
      year: "FY 2026-27 (Up to Nov 2026)",
      carriedForward: 0,
      received: 2,
      resolved: 2,
      pending: 0,
    },
  ],
};

function assertNonNegativeInteger(value: number, label: string): void {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${label} must be a non-negative integer; received ${value}.`);
  }
}

/**
 * Computes the Grand Total row for Annexure E Table 1.
 * Weighted average resolution days follow footnote `^` exactly and return
 * `null` when zero complaints were resolved in the month.
 */
export function calculateGrandTotal(
  rows: readonly ComplaintSourceRow[],
): ComplaintGrandTotalRow {
  let pendingLastMonth = 0;
  let received = 0;
  let resolved = 0;
  let totalPending = 0;
  let pendingOver3Months = 0;
  let weightedResolutionDaysSum = 0;
  let weightedResolvedCount = 0;

  for (const row of rows) {
    pendingLastMonth += row.pendingLastMonth;
    received += row.received;
    resolved += row.resolved;
    totalPending += row.totalPending;
    pendingOver3Months += row.pendingOver3Months;

    if (row.resolved > 0 && row.avgResolutionDays !== null) {
      weightedResolutionDaysSum += row.resolved * row.avgResolutionDays;
      weightedResolvedCount += row.resolved;
    }
  }

  const avgResolutionDays =
    weightedResolvedCount > 0
      ? Number((weightedResolutionDaysSum / weightedResolvedCount).toFixed(1))
      : null;

  return {
    label: "Grand Total",
    pendingLastMonth,
    received,
    resolved,
    totalPending,
    pendingOver3Months,
    avgResolutionDays,
  };
}

/**
 * Verifies complete mathematical and structural compliance across all three
 * SEBI Annexure E tables and their cross-table carry-forward links.
 * Throws a descriptive `Error` on any mismatch.
 */
export function assertComplaintsMath(dataset: ComplaintsDataset): void {
  if (dataset.currentMonthRows.length !== OFFICIAL_ANNEXURE_E_SOURCES.length) {
    throw new Error(
      `currentMonthRows must contain exactly ${OFFICIAL_ANNEXURE_E_SOURCES.length} rows; received ${dataset.currentMonthRows.length}.`,
    );
  }

  for (let i = 0; i < dataset.currentMonthRows.length; i += 1) {
    const row = dataset.currentMonthRows[i];
    const expectedSource = OFFICIAL_ANNEXURE_E_SOURCES[i];
    const expectedSrNo = i + 1;

    if (row.srNo !== expectedSrNo) {
      throw new Error(
        `currentMonthRows[${i}].srNo must be ${expectedSrNo}; received ${row.srNo}.`,
      );
    }
    if (row.receivedFrom !== expectedSource) {
      throw new Error(
        `currentMonthRows[${i}].receivedFrom must be "${expectedSource}"; received "${row.receivedFrom}".`,
      );
    }

    assertNonNegativeInteger(
      row.pendingLastMonth,
      `currentMonthRows[${i}].pendingLastMonth`,
    );
    assertNonNegativeInteger(row.received, `currentMonthRows[${i}].received`);
    assertNonNegativeInteger(row.resolved, `currentMonthRows[${i}].resolved`);
    assertNonNegativeInteger(
      row.totalPending,
      `currentMonthRows[${i}].totalPending`,
    );
    assertNonNegativeInteger(
      row.pendingOver3Months,
      `currentMonthRows[${i}].pendingOver3Months`,
    );

    const expectedPending = row.pendingLastMonth + row.received - row.resolved;
    if (row.totalPending !== expectedPending) {
      throw new Error(
        `currentMonthRows[${i}] (${row.receivedFrom}) totalPending mismatch: expected ${expectedPending}, received ${row.totalPending}.`,
      );
    }
    if (row.pendingOver3Months > row.totalPending) {
      throw new Error(
        `currentMonthRows[${i}] (${row.receivedFrom}) pendingOver3Months (${row.pendingOver3Months}) exceeds totalPending (${row.totalPending}).`,
      );
    }

    if (row.resolved === 0) {
      if (row.avgResolutionDays !== null) {
        throw new Error(
          `currentMonthRows[${i}] (${row.receivedFrom}) avgResolutionDays must be null when resolved === 0.`,
        );
      }
    } else if (
      row.avgResolutionDays === null ||
      !Number.isFinite(row.avgResolutionDays) ||
      row.avgResolutionDays < 0
    ) {
      throw new Error(
        `currentMonthRows[${i}] (${row.receivedFrom}) avgResolutionDays must be a non-negative finite number when resolved > 0.`,
      );
    }
  }

  assertNonNegativeInteger(
    dataset.impersonationComplaintsCount,
    "impersonationComplaintsCount",
  );

  if (dataset.fyMonthlyTrend.length === 0) {
    throw new Error("fyMonthlyTrend must contain at least one monthly row.");
  }

  for (let i = 0; i < dataset.fyMonthlyTrend.length; i += 1) {
    const row = dataset.fyMonthlyTrend[i];
    if (row.srNo !== i + 1) {
      throw new Error(
        `fyMonthlyTrend[${i}].srNo must be ${i + 1}; received ${row.srNo}.`,
      );
    }
    assertNonNegativeInteger(
      row.carriedForward,
      `fyMonthlyTrend[${i}].carriedForward`,
    );
    assertNonNegativeInteger(row.received, `fyMonthlyTrend[${i}].received`);
    assertNonNegativeInteger(row.resolved, `fyMonthlyTrend[${i}].resolved`);
    assertNonNegativeInteger(row.pending, `fyMonthlyTrend[${i}].pending`);

    if (i > 0) {
      const prevPending = dataset.fyMonthlyTrend[i - 1].pending;
      if (row.carriedForward !== prevPending) {
        throw new Error(
          `fyMonthlyTrend[${i}] (${row.month}) carriedForward (${row.carriedForward}) must equal previous month pending (${prevPending}).`,
        );
      }
    }

    const expectedPending = row.carriedForward + row.received - row.resolved;
    if (row.pending !== expectedPending) {
      throw new Error(
        `fyMonthlyTrend[${i}] (${row.month}) pending mismatch: expected ${expectedPending}, received ${row.pending}.`,
      );
    }
  }

  if (dataset.annualTrend.length === 0) {
    throw new Error("annualTrend must contain at least one financial year row.");
  }

  for (let i = 0; i < dataset.annualTrend.length; i += 1) {
    const row = dataset.annualTrend[i];
    if (row.srNo !== i + 1) {
      throw new Error(
        `annualTrend[${i}].srNo must be ${i + 1}; received ${row.srNo}.`,
      );
    }
    assertNonNegativeInteger(
      row.carriedForward,
      `annualTrend[${i}].carriedForward`,
    );
    assertNonNegativeInteger(row.received, `annualTrend[${i}].received`);
    assertNonNegativeInteger(row.resolved, `annualTrend[${i}].resolved`);
    assertNonNegativeInteger(row.pending, `annualTrend[${i}].pending`);

    if (i > 0) {
      const prevPending = dataset.annualTrend[i - 1].pending;
      if (row.carriedForward !== prevPending) {
        throw new Error(
          `annualTrend[${i}] (${row.year}) carriedForward (${row.carriedForward}) must equal previous year pending (${prevPending}).`,
        );
      }
    }

    const expectedPending = row.carriedForward + row.received - row.resolved;
    if (row.pending !== expectedPending) {
      throw new Error(
        `annualTrend[${i}] (${row.year}) pending mismatch: expected ${expectedPending}, received ${row.pending}.`,
      );
    }
  }

  const grandTotal = calculateGrandTotal(dataset.currentMonthRows);
  const latestMonth = dataset.fyMonthlyTrend[dataset.fyMonthlyTrend.length - 1];
  if (
    latestMonth.carriedForward !== grandTotal.pendingLastMonth ||
    latestMonth.received !== grandTotal.received ||
    latestMonth.resolved !== grandTotal.resolved ||
    latestMonth.pending !== grandTotal.totalPending
  ) {
    throw new Error(
      `Latest fyMonthlyTrend row (${latestMonth.month}) does not match currentMonthRows Grand Total.`,
    );
  }

  const fyOpeningCarriedForward = dataset.fyMonthlyTrend[0].carriedForward;
  const fyTotalReceived = dataset.fyMonthlyTrend.reduce(
    (sum, row) => sum + row.received,
    0,
  );
  const fyTotalResolved = dataset.fyMonthlyTrend.reduce(
    (sum, row) => sum + row.resolved,
    0,
  );
  const fyClosingPending = latestMonth.pending;
  const currentAnnualRow = dataset.annualTrend[dataset.annualTrend.length - 1];

  if (
    currentAnnualRow.carriedForward !== fyOpeningCarriedForward ||
    currentAnnualRow.received !== fyTotalReceived ||
    currentAnnualRow.resolved !== fyTotalResolved ||
    currentAnnualRow.pending !== fyClosingPending
  ) {
    throw new Error(
      `Latest annualTrend row (${currentAnnualRow.year}) does not match cumulative fyMonthlyTrend totals.`,
    );
  }
}
