
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO, type Report } from "./plano.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printReport(r: Report): void {
  for (const p of r.weeks)
    console.log(`week ${String(p.week).padStart(2)}  ${p.phase.padEnd(6)} total ${p.totalKm} km  long run ${p.longKm} km${p.cutback ? "  (cutback)" : ""}`);
  console.log(`peak week ${r.peakWeekKm} km | block total ${r.totalKm} km | longest ${r.longestKm} km | race week ${r.raceWeekKm} km`);
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "--version" || cmd === "version") console.log("ara1705 1.0.0");
else if (cmd === "demo") printReport(analyze(DEMO));
else if (cmd === "plan") {
  if (!arg) { console.error("usage: ara1705 plan <file.json>"); process.exit(1); }
  printReport(analyze(JSON.parse(readFileSync(arg, "utf8"))));
} else if (cmd === "grafico") {
  if (arg) { writeFileSync(arg, graficoSVG()); console.log("wrote", arg); }
  else process.stdout.write(graficoSVG());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1705 <demo|plan <file.json>|grafico [out.svg]|serve|--version>"); process.exit(1); }
