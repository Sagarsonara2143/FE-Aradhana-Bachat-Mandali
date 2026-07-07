export type MaturityInput = {
  /** Recurring deposit amount per month. */
  deposit: number;
  /** Total tenure in months. */
  months: number;
  /** Annual interest rate as a percentage, e.g. 10 for 10%. */
  annualRate: number;
};

export type MaturityResult = {
  totalDeposit: number;
  maturityAmount: number;
  estimatedBenefit: number;
};

/**
 * Recurring-deposit maturity using the society's simple-interest method, which
 * reproduces the published RD schedule on aradhanabachat.com:
 *   interest = deposit × (n(n+1)/2) × (annualRate / 1200), where n = months
 *   maturity = totalDeposit + interest
 * (e.g. ₹1,000 × 72 months @ 6% → ₹13,140 interest → ₹85,140, matching the table.)
 */
export function calculateMaturity({ deposit, months, annualRate }: MaturityInput): MaturityResult {
  const totalDeposit = deposit * months;

  if (deposit <= 0 || months <= 0) {
    return { totalDeposit: Math.max(0, totalDeposit), maturityAmount: 0, estimatedBenefit: 0 };
  }

  const interest = deposit * ((months * (months + 1)) / 2) * (annualRate / 1200);
  const roundedInterest = Math.round(interest);

  return {
    totalDeposit,
    maturityAmount: totalDeposit + roundedInterest,
    estimatedBenefit: roundedInterest,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
