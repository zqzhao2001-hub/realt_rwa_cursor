export interface ROIResult {
  monthlyIncome: number;
  yearlyIncome: number;
  totalValueAfterYears: number;
  totalReturn: number;
  totalReturnPercent: number;
}

/**
 * Compound interest ROI calculator
 * FV = PV × (1 + r/n)^(n×t)
 * n = 12 (monthly compounding)
 */
export function calculateROI(
  investmentAmount: number,
  annualRate: number,
  years: number
): ROIResult {
  const n = 12;
  const r = annualRate / 100;

  const monthlyIncome = (investmentAmount * r) / n;
  const yearlyIncome = investmentAmount * r;

  const totalValueAfterYears =
    investmentAmount * Math.pow(1 + r / n, n * years);
  const totalReturn = totalValueAfterYears - investmentAmount;
  const totalReturnPercent = (totalReturn / investmentAmount) * 100;

  return {
    monthlyIncome: Math.round(monthlyIncome * 100) / 100,
    yearlyIncome: Math.round(yearlyIncome * 100) / 100,
    totalValueAfterYears: Math.round(totalValueAfterYears * 100) / 100,
    totalReturn: Math.round(totalReturn * 100) / 100,
    totalReturnPercent: Math.round(totalReturnPercent * 100) / 100,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
