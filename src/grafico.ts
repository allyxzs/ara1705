
import { analyze, DEMO } from "./plano.ts";
// Deterministic road-strip chart of weekly mileage.
export function graficoSVG(): string {
  const r = analyze(DEMO);
  const mx = Math.max(...r.weeks.map(p => p.totalKm));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420"><rect width="760" height="420" rx="24" fill="#0b0f17"/><text x="36" y="52" font-family="sans-serif" font-size="26" font-weight="700" fill="#ebf0f8">ARA 1705 — Marathon block, weekly km</text>`;
  s += `<text x="36" y="92" font-family="sans-serif" font-size="16" fill="#94a3b8">16 weeks · peak ${r.peakWeekKm} km · longest run ${r.longestKm} km · 3-week taper</text>`;
  s += `<polygon points="36,340 724,340 620,140 140,140" fill="#16233a"/>`;
  r.weeks.forEach((p, i) => {
    const x = 56 + i * 41, h = p.totalKm / mx * 170;
    const color = p.phase === "taper" ? "#fbbf24" : p.cutback ? "#64748b" : "#34d399";
    s += `<rect x="${x}" y="${336 - h}" width="26" height="${h}" rx="7" fill="${color}"/>`;
    s += `<text x="${x + 13}" y="362" font-family="sans-serif" font-size="12" fill="#94a3b8" text-anchor="middle">W${p.week}</text>`;
    s += `<text x="${x + 13}" y="${326 - h}" font-family="sans-serif" font-size="12" font-weight="700" fill="#ebf0f8" text-anchor="middle">${Math.round(p.totalKm)}</text>`;
  });
  s += `<text x="380" y="398" font-family="sans-serif" font-size="15" fill="#34d399" text-anchor="middle">26.2 mi — race day</text></svg>\n`;
  return s;
}
