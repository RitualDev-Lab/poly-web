export interface RoiInputs {
  engineers: number;
  buildsPerDay: number;
  buildDurationMinutes: number;
  ciRunnerCostPerMin: number;
  hourlyDevRate?: number;
}

export interface RoiResult {
  totalBuildsPerMonth: number;
  minutesSavedPerBuild: number;
  totalMinutesSavedPerMonth: number;
  totalHoursSavedPerMonth: number;
  cloudSpendSavedPerMonth: number;
  devProductivityValuePerMonth: number;
  totalMonthlyImpact: number;
  totalAnnualImpact: number;
  polyCostMonthly: number;
  roiMultiplier: string;
}

// Poly typically slashes build & install duration by 72% - 84% via remote cache
export const CACHE_REDUCTION_PERCENT = 0.78;
export const WORKING_DAYS_PER_MONTH = 21;
export const HOURLY_DEV_RATE = 85;
export const POLY_COST_PER_DEV = 29;

export function calculateRoi(inputs: RoiInputs): RoiResult {
  const { engineers, buildsPerDay, buildDurationMinutes, ciRunnerCostPerMin } = inputs;
  const hourlyDevRate = inputs.hourlyDevRate ?? HOURLY_DEV_RATE;

  const totalBuildsPerMonth = engineers * buildsPerDay * WORKING_DAYS_PER_MONTH;
  const minutesSavedPerBuild = buildDurationMinutes * CACHE_REDUCTION_PERCENT;
  const totalMinutesSavedPerMonth = totalBuildsPerMonth * minutesSavedPerBuild;
  const totalHoursSavedPerMonth = Math.round(totalMinutesSavedPerMonth / 60);

  const cloudSpendSavedPerMonth = Math.round(totalMinutesSavedPerMonth * ciRunnerCostPerMin);
  const devProductivityValuePerMonth = Math.round(totalHoursSavedPerMonth * hourlyDevRate);

  const totalMonthlyImpact = cloudSpendSavedPerMonth + devProductivityValuePerMonth;
  const polyCostMonthly = engineers * POLY_COST_PER_DEV;

  return {
    totalBuildsPerMonth,
    minutesSavedPerBuild,
    totalMinutesSavedPerMonth,
    totalHoursSavedPerMonth,
    cloudSpendSavedPerMonth,
    devProductivityValuePerMonth,
    totalMonthlyImpact,
    totalAnnualImpact: totalMonthlyImpact * 12,
    polyCostMonthly,
    roiMultiplier: (totalMonthlyImpact / Math.max(polyCostMonthly, 1)).toFixed(1),
  };
}
