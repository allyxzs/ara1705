
// Marathon block planner: base/build/peak/taper phases, capped weekly
// growth, cutback every fourth week, long-run progression, 3-week taper.
export interface PlanInput { weeks: number; current_km: number; peak_long_km: number }
export interface WeekPlan { week: number; phase: string; totalKm: number; longKm: number; cutback: boolean }
export interface Report {
  weeks: WeekPlan[]; peakWeekKm: number; totalKm: number; longestKm: number;
  raceWeekKm: number; phases: Record<string, number>; cutbacks: number; longRuns28: number;
}

export function phaseFor(week: number, weeks: number): string {
  if (week > weeks - 3) return "taper";
  const frac = week / weeks;
  if (frac <= 0.3) return "base";
  if (frac <= 0.7) return "build";
  return "peak";
}

export function analyze(input: PlanInput): Report {
  const weeks = Math.max(6, Math.min(24, Math.round(input.weeks || 16)));
  const start = Math.max(10, input.current_km || 40);
  const peakLong = Math.max(18, Math.min(36, input.peak_long_km || 32));
  const plan: WeekPlan[] = [];
  let total = start;
  const startLong = Math.min(peakLong, Math.max(14, start * 0.38));
  for (let w = 1; w <= weeks; w++) {
    const phase = phaseFor(w, weeks);
    const cutback = phase !== "taper" && w % 4 === 0;
    // Long run interpolates toward the peak target by the last build week.
    const progress = Math.min(1, w / Math.max(1, weeks - 3));
    let long = startLong + (peakLong - startLong) * Math.pow(progress, 0.85);
    if (cutback) long = Math.max(14, long * 0.78);
    if (w > 1) {
      if (phase === "taper") {
        const taperStep = w - (weeks - 3); // 1..3
        total = plan[weeks - 4].totalKm * [0.75, 0.55, 0.35][taperStep - 1];
        long = peakLong * [0.62, 0.45, 0.25][taperStep - 1];
      } else if (cutback) {
        total = plan[w - 2].totalKm * 0.8;
      } else {
        total = plan[w - 2].totalKm * (plan[w - 2].cutback ? 1.2 : 1.09);
      }
    }
    plan.push({ week: w, phase, totalKm: Math.round(total * 10) / 10,
                longKm: Math.round(Math.min(long, total * 0.55) * 10) / 10, cutback });
  }
  const phases: Record<string, number> = {};
  for (const p of plan) phases[p.phase] = (phases[p.phase] || 0) + 1;
  return {
    weeks: plan,
    peakWeekKm: Math.max(...plan.map(p => p.totalKm)),
    totalKm: Math.round(plan.reduce((s, p) => s + p.totalKm, 0) * 10) / 10,
    longestKm: Math.max(...plan.map(p => p.longKm)),
    raceWeekKm: plan[plan.length - 1].totalKm,
    phases,
    cutbacks: plan.filter(p => p.cutback).length,
    longRuns28: plan.filter(p => p.longKm >= 28).length,
  };
}

export const DEMO: PlanInput = { weeks: 16, current_km: 40, peak_long_km: 32 };

export function reportJSON(r: Report) {
  return {
    metrics: [
      { k: "peak_week", v: String(r.peakWeekKm) },
      { k: "total_km", v: String(r.totalKm) },
      { k: "longest", v: String(r.longestKm) },
      { k: "race_week", v: String(r.raceWeekKm) },
    ],
    rows: [
      { k: "base", v: String(r.phases.base || 0) },
      { k: "build", v: String(r.phases.build || 0) },
      { k: "peak", v: String(r.phases.peak || 0) },
      { k: "taper", v: String(r.phases.taper || 0) },
      { k: "cutbacks", v: String(r.cutbacks) },
      { k: "long_runs", v: String(r.longRuns28) },
    ],
    hero: { values: r.weeks.map(p => p.totalKm), labels: r.weeks.map(p => "W" + p.week) },
  };
}
