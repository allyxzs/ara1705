
import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, DEMO, phaseFor } from "../src/plano.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo block shape", () => {
  const r = analyze(DEMO);
  assert.equal(r.weeks.length, 16);
  assert.equal(r.phases.taper, 3);
  assert.ok(r.peakWeekKm > 55 && r.peakWeekKm < 90, String(r.peakWeekKm));
  assert.ok(r.longestKm >= 28 && r.longestKm <= 32);
  assert.ok(r.raceWeekKm < r.peakWeekKm * 0.5);
  assert.ok(r.cutbacks >= 2);
  assert.ok(r.totalKm > 700);
});
test("growth is capped outside cutback recovery", () => {
  const r = analyze(DEMO);
  for (let i = 1; i < r.weeks.length; i++) {
    const prev = r.weeks[i - 1], cur = r.weeks[i];
    if (cur.phase !== "taper" && !cur.cutback && !prev.cutback)
      assert.ok(cur.totalKm <= prev.totalKm * 1.095, `week ${cur.week}`);
  }
});
test("phases progress base to taper", () => {
  assert.equal(phaseFor(1, 16), "base");
  assert.equal(phaseFor(16, 16), "taper");
});
test("grafico deterministic", () => assert.equal(graficoSVG(), graficoSVG()));
