export const I18N = {"en": {"title": "Marathon Planner", "subtitle": "Training blocks, long runs and taper — local and private.", "hero": "Weekly mileage road", "calculate": "Build the plan", "result": "Block summary", "note": "Growth is capped near 8%/week with a cutback every fourth week and a three-week taper.", "footer": "ARA 1705 · runs only on 127.0.0.1:17050 · no data leaves this machine", "in_weeks": "Weeks to race", "in_current_km": "Current weekly km", "in_peak_long_km": "Peak long run (km)", "m_peak_week": "Peak week (km)", "m_total_km": "Total block (km)", "m_longest": "Longest run (km)", "m_race_week": "Race week (km)", "r_base": "Base weeks", "r_build": "Build weeks", "r_peak": "Peak weeks", "r_taper": "Taper weeks", "r_cutbacks": "Cutback weeks", "r_long_runs": "Long runs ≥ 28 km"}, "pt": {"title": "Planejador de Maratona", "subtitle": "Blocos de treino, longões e polimento — local e privado.", "hero": "Estrada do volume semanal", "calculate": "Montar o plano", "result": "Resumo do bloco", "note": "O crescimento é limitado a ~8%/semana, com alívio a cada quarta semana e três semanas de taper.", "footer": "ARA 1705 · roda só em 127.0.0.1:17050 · nenhum dado sai desta máquina", "in_weeks": "Semanas até a prova", "in_current_km": "Km semanais atuais", "in_peak_long_km": "Longão máximo (km)", "m_peak_week": "Semana de pico (km)", "m_total_km": "Total do bloco (km)", "m_longest": "Maior longão (km)", "m_race_week": "Semana da prova (km)", "r_base": "Semanas de base", "r_build": "Semanas de construção", "r_peak": "Semanas de pico", "r_taper": "Semanas de taper", "r_cutbacks": "Semanas de alívio", "r_long_runs": "Longões ≥ 28 km"}, "es": {"title": "Planificador de Maratón", "subtitle": "Bloques de entrenamiento, tiradas largas y taper — local y privado.", "hero": "Carretera del volumen semanal", "calculate": "Armar el plan", "result": "Resumen del bloque", "note": "El crecimiento se limita a ~8%/semana, con descarga cada cuarta semana y tres semanas de taper.", "footer": "ARA 1705 · corre solo en 127.0.0.1:17050 · ningún dato sale de esta máquina", "in_weeks": "Semanas hasta la carrera", "in_current_km": "Km semanales actuales", "in_peak_long_km": "Tirada larga máxima (km)", "m_peak_week": "Semana pico (km)", "m_total_km": "Total del bloque (km)", "m_longest": "Tirada más larga (km)", "m_race_week": "Semana de carrera (km)", "r_base": "Semanas de base", "r_build": "Semanas de construcción", "r_peak": "Semanas pico", "r_taper": "Semanas de taper", "r_cutbacks": "Semanas de descarga", "r_long_runs": "Tiradas ≥ 28 km"}} as const;

export const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1705 — Marathon Planner</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#090c14;color:#ebf0f8;min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:28px 18px 48px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(28px,5vw,46px);margin:4px 0} .sub{color:#94a3b8;max-width:640px}
.badge{color:#34d399;font-weight:800;letter-spacing:.18em}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);padding:5px;border-radius:999px;backdrop-filter:blur(10px)}
.langs button{border:0;background:transparent;color:#ebf0f8;padding:8px 16px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#34d399;color:#0b0f17}
.card{background:rgba(20,26,40,.78);border:1px solid #34d39955;border-radius:24px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.45)}
.grid{display:grid;gap:18px;margin-top:20px;grid-template-columns:1fr;max-width:980px;margin-left:auto;margin-right:auto}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.metric{background:rgba(255,255,255,.05);border-radius:18px;padding:16px}
.metric b{font-size:clamp(24px,4vw,36px);display:block;color:#34d399}
.metric span,.fld span{color:#94a3b8;font-size:13px}
.fld{display:flex;flex-direction:column;gap:6px;flex:1 1 140px}
input{background:#0b0f17;border:1px solid #334155;color:#ebf0f8;border-radius:12px;padding:12px;font-size:16px;width:100%}
form,.row{display:flex;flex-wrap:wrap;gap:12px;align-items:end}
button.go{background:#34d399;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-weight:800;cursor:pointer}
table{width:100%;border-collapse:collapse}td{padding:9px 6px;border-bottom:1px solid rgba(255,255,255,.08);overflow-wrap:anywhere}
td:last-child{text-align:right;font-weight:700}
footer{color:#94a3b8;margin-top:22px;font-size:13px}
svg{width:100%;height:auto;display:block}
</style></head><body><div class="wrap">
<header><div><div class="badge">ARA 1705</div><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="card hero"><h2 data-i18n="hero"></h2><div id="hero"></div>
<div class="metrics" id="metrics" style="margin-top:16px"></div></section>
<section class="card"><h2 data-i18n="calculate"></h2>
<form id="form"><label class="fld"><span data-i18n="in_weeks"></span><input id="f_weeks" type="number" step="any" value="16"></label><label class="fld"><span data-i18n="in_current_km"></span><input id="f_current_km" type="number" step="any" value="40"></label><label class="fld"><span data-i18n="in_peak_long_km"></span><input id="f_peak_long_km" type="number" step="any" value="32"></label><button class="go" type="submit" data-i18n="calculate"></button></form>
<h3 data-i18n="result"></h3><div id="rows"></div>
<p class="sub" data-i18n="note"></p></section>
</div>
<footer data-i18n="footer"></footer></div>
<script>
const I18N = {"en": {"title": "Marathon Planner", "subtitle": "Training blocks, long runs and taper — local and private.", "hero": "Weekly mileage road", "calculate": "Build the plan", "result": "Block summary", "note": "Growth is capped near 8%/week with a cutback every fourth week and a three-week taper.", "footer": "ARA 1705 · runs only on 127.0.0.1:17050 · no data leaves this machine", "in_weeks": "Weeks to race", "in_current_km": "Current weekly km", "in_peak_long_km": "Peak long run (km)", "m_peak_week": "Peak week (km)", "m_total_km": "Total block (km)", "m_longest": "Longest run (km)", "m_race_week": "Race week (km)", "r_base": "Base weeks", "r_build": "Build weeks", "r_peak": "Peak weeks", "r_taper": "Taper weeks", "r_cutbacks": "Cutback weeks", "r_long_runs": "Long runs ≥ 28 km"}, "pt": {"title": "Planejador de Maratona", "subtitle": "Blocos de treino, longões e polimento — local e privado.", "hero": "Estrada do volume semanal", "calculate": "Montar o plano", "result": "Resumo do bloco", "note": "O crescimento é limitado a ~8%/semana, com alívio a cada quarta semana e três semanas de taper.", "footer": "ARA 1705 · roda só em 127.0.0.1:17050 · nenhum dado sai desta máquina", "in_weeks": "Semanas até a prova", "in_current_km": "Km semanais atuais", "in_peak_long_km": "Longão máximo (km)", "m_peak_week": "Semana de pico (km)", "m_total_km": "Total do bloco (km)", "m_longest": "Maior longão (km)", "m_race_week": "Semana da prova (km)", "r_base": "Semanas de base", "r_build": "Semanas de construção", "r_peak": "Semanas de pico", "r_taper": "Semanas de taper", "r_cutbacks": "Semanas de alívio", "r_long_runs": "Longões ≥ 28 km"}, "es": {"title": "Planificador de Maratón", "subtitle": "Bloques de entrenamiento, tiradas largas y taper — local y privado.", "hero": "Carretera del volumen semanal", "calculate": "Armar el plan", "result": "Resumen del bloque", "note": "El crecimiento se limita a ~8%/semana, con descarga cada cuarta semana y tres semanas de taper.", "footer": "ARA 1705 · corre solo en 127.0.0.1:17050 · ningún dato sale de esta máquina", "in_weeks": "Semanas hasta la carrera", "in_current_km": "Km semanales actuales", "in_peak_long_km": "Tirada larga máxima (km)", "m_peak_week": "Semana pico (km)", "m_total_km": "Total del bloque (km)", "m_longest": "Tirada más larga (km)", "m_race_week": "Semana de carrera (km)", "r_base": "Semanas de base", "r_build": "Semanas de construcción", "r_peak": "Semanas pico", "r_taper": "Semanas de taper", "r_cutbacks": "Semanas de descarga", "r_long_runs": "Tiradas ≥ 28 km"}};
const FIELDS = ["weeks", "current_km", "peak_long_km"];
let lang = localStorage.getItem("ara1705-lang") || "en";
let last = null;
function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  if (last) render(last);
}
document.querySelectorAll(".langs button").forEach(b => b.onclick = () => {
  lang = b.dataset.lang; localStorage.setItem("ara1705-lang", lang); applyLang();
});
function render(d){
  last = d;
  document.getElementById("metrics").innerHTML = d.metrics.map(m =>
    \`<div class="metric"><b>\${m.v}</b><span>\${t("m_"+m.k)}</span></div>\`).join("");
  document.getElementById("rows").innerHTML = "<table>" + d.rows.map(r =>
    \`<tr><td>\${t("r_"+r.k)}</td><td>\${String(r.v).startsWith("@")?t(String(r.v).slice(1)):r.v}</td></tr>\`).join("") + "</table>";
  
  const mx = Math.max(...d.hero.values, 1);
  document.getElementById("hero").innerHTML =
    \`<svg viewBox="0 0 700 240"><polygon points="20,190 680,190 560,40 140,40" fill="#16233a"/>\` +
    d.hero.values.map((v,i)=>{
      const x = 40+i*(620/Math.max(d.hero.values.length,1)), h = v/mx*120;
      return \`<rect x="\${x}" y="\${186-h}" width="16" height="\${h}" rx="6" fill="#34d399" opacity="\${0.45+0.55*v/mx}"/>\`+
        \`<text x="\${x+8}" y="212" fill="#94a3b8" font-size="13" text-anchor="middle">\${d.hero.labels[i]}</text>\`;
    }).join("") +
    \`<text x="350" y="30" fill="#34d399" font-size="17" font-weight="800" text-anchor="middle">26.2 mi</text></svg>\`;
}
async function load(){ const r = await fetch("/api/demo"); render(await r.json()); }
document.getElementById("form").onsubmit = async e => {
  e.preventDefault();
  const body = {}; FIELDS.forEach(f => body[f] = parseFloat(document.getElementById("f_"+f).value));
  const r = await fetch("/api/plan", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  render(await r.json());
};
applyLang(); load();
</script></body></html>
`;
