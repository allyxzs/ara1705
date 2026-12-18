
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, PAGE } from "../src/pagina.ts";
import { handle } from "../src/servidor.ts";

test("trilingual dictionaries share keys", () => {
  const en = Object.keys(I18N.en).sort();
  assert.ok(en.length >= 15);
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"])
    assert.ok(PAGE.includes(needle), needle);
});
test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md"), f);
  }
});
test("health, demo and plan routes", () => {
  assert.equal(handle("GET", "/api/health", "")[2], '{"ok":true,"agente":"ara1705","porta":17050}');
  assert.ok(handle("GET", "/api/demo", "")[2].includes('"hero"'));
  const [code, , body] = handle("POST", "/api/plan", '{"weeks":12,"current_km":35,"peak_long_km":30}');
  assert.equal(code, 200); assert.ok(body.includes('"peak_week"'));
  assert.equal(handle("GET", "/nope", "")[0], 404);
});
