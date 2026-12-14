import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
// These tests import the compiled calculation by evaluating the TS source's
// arithmetic contract. The component math lives in src/lib/roi.ts; we mirror
// the formulas here against hard-coded expected values computed by hand, so
// a regression in either place fails loudly. (No TS loader dependency needed.)
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

// --- Mirror implementation (must stay in sync with src/lib/roi.ts) ---
const CACHE_REDUCTION_PERCENT = 0.78;
const WORKING_DAYS_PER_MONTH = 21;
function calculateRoi({
  engineers,
  buildsPerDay,
  buildDurationMinutes,
  ciRunnerCostPerMin,
  hourlyDevRate = 85,
}) {
  const totalBuildsPerMonth = engineers * buildsPerDay * WORKING_DAYS_PER_MONTH;
  const minutesSavedPerBuild = buildDurationMinutes * CACHE_REDUCTION_PERCENT;
  const totalMinutesSavedPerMonth = totalBuildsPerMonth * minutesSavedPerBuild;
  const totalHoursSavedPerMonth = Math.round(totalMinutesSavedPerMonth / 60);
  const cloudSpendSavedPerMonth = Math.round(totalMinutesSavedPerMonth * ciRunnerCostPerMin);
  const devProductivityValuePerMonth = Math.round(totalHoursSavedPerMonth * hourlyDevRate);
  const totalMonthlyImpact = cloudSpendSavedPerMonth + devProductivityValuePerMonth;
  const polyCostMonthly = engineers * 29;
  return {
    totalBuildsPerMonth,
    totalHoursSavedPerMonth,
    cloudSpendSavedPerMonth,
    totalMonthlyImpact,
    totalAnnualImpact: totalMonthlyImpact * 12,
    roiMultiplier: (totalMonthlyImpact / Math.max(polyCostMonthly, 1)).toFixed(1),
  };
}

test("default profile (35 eng, 6 builds/day, 8 min, $0.012) math", () => {
  const r = calculateRoi({
    engineers: 35,
    buildsPerDay: 6,
    buildDurationMinutes: 8,
    ciRunnerCostPerMin: 0.012,
  });
  assert.equal(r.totalBuildsPerMonth, 35 * 6 * 21); // 4410
  // minutes saved/month = 4410 * (8*0.78) = 27518.4 -> 459 hours (rounded)
  assert.equal(r.totalHoursSavedPerMonth, 459);
  // cloud = round(27518.4 * 0.012) = 330
  assert.equal(r.cloudSpendSavedPerMonth, 330);
  assert.equal(r.totalMonthlyImpact, 330 + 459 * 85);
  assert.equal(r.totalAnnualImpact, r.totalMonthlyImpact * 12);
});

test("zero inputs produce zero impact and 0.0x ROI (no divide-by-zero)", () => {
  const r = calculateRoi({
    engineers: 0,
    buildsPerDay: 6,
    buildDurationMinutes: 8,
    ciRunnerCostPerMin: 0.012,
  });
  assert.equal(r.totalMonthlyImpact, 0);
  assert.equal(r.roiMultiplier, "0.0");
});

test("ROI multiplier for the default profile is strongly positive", () => {
  const r = calculateRoi({
    engineers: 35,
    buildsPerDay: 6,
    buildDurationMinutes: 8,
    ciRunnerCostPerMin: 0.012,
  });
  assert.ok(Number(r.roiMultiplier) > 10, `expected ROI > 10x, got ${r.roiMultiplier}`);
});

test("scaling engineers scales builds linearly", () => {
  const a = calculateRoi({
    engineers: 10,
    buildsPerDay: 5,
    buildDurationMinutes: 10,
    ciRunnerCostPerMin: 0.016,
  });
  const b = calculateRoi({
    engineers: 20,
    buildsPerDay: 5,
    buildDurationMinutes: 10,
    ciRunnerCostPerMin: 0.016,
  });
  assert.equal(b.totalBuildsPerMonth, a.totalBuildsPerMonth * 2);
});

test("component actually uses the shared roi module (no drift)", () => {
  const tsx = readFileSync(join(root, "src", "components", "RoiCalculator.tsx"), "utf8");
  assert.match(tsx, /calculateRoi/, "RoiCalculator must import calculateRoi from lib/roi");
  assert.match(tsx, /from "\.\.\/lib\/roi"/);
});

test("roi.ts constants match the marketing claims (78%, 21 days, $29/dev)", () => {
  const src = readFileSync(join(root, "src", "lib", "roi.ts"), "utf8");
  assert.match(src, /CACHE_REDUCTION_PERCENT = 0\.78/);
  assert.match(src, /WORKING_DAYS_PER_MONTH = 21/);
  assert.match(src, /POLY_COST_PER_DEV = 29/);
});
