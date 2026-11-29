// ValeaPlopului1972 — secțiunea „Ipoteze alternative” (2.2.4): static, fără browser.
// Rulare: node tests/ipoteze.test.mjs
import fs from "fs";
import path from "path";
import {ROOT, LANGS, check, summary} from "./_lib.mjs";
const h = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const KEYS = ["ipo_t", "ipo_in", "ipo_e1", "ipo_e2", "ipo_e3", "ipo_e4", "ipo_fn", ...[1, 2, 3, 4, 5].flatMap(i => [`ipo${i}_n`, `ipo${i}_t`])];
check("secțiunea #ipoteze-alt există", /id="ipoteze-alt"/.test(h));
const sec = h.slice(h.indexOf('id="ipoteze-alt"'), h.indexOf('id="dp2"'));
for (const k of KEYS.filter(k => /^ipo\d_n$|^ipo_t$|^ipo_in$|^ipo_fn$/.test(k))) check(`marcaj data-i18h="${k}" în secțiune`, sec.includes(`data-i18h="${k}"`));
const people = /\b(C\.T\.|I\.H\.|J\.C\.|D\.D\.F\.|L\.Z\.)/;
for (const L of LANGS) {
  const m = h.match(new RegExp(`Object\\.assign\\(I18N\\.${L},(\\{"ipo_t".*?\\})\\);\\n`));
  check(`${L}: blocul ipo_* există`, !!m);
  if (!m) continue;
  const o = JSON.parse(m[1]);
  check(`${L}: toate cheile, nevide`, KEYS.every(k => typeof o[k] === "string" && o[k].length > 20), KEYS.filter(k => !o[k]));
  check(`${L}: fără inițialele persoanelor`, !Object.values(o).some(v => people.test(v)));
}
check("ro: mențiunea „speculativă”", /speculativ/i.test(sec));
check("secțiune fără inițialele persoanelor", !people.test(sec));
summary();
