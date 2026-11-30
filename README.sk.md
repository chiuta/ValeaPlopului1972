# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilný; mená skutočných osôb anonymizované (iniciály) · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živá ukážka / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — snímka obrazovky](screenshot.en.png)

> **Fikcia / špekulácia.** Ilustratívna 3D rekonštrukcia hláseného prípadu UAP (Valea Plopului, Prahova, 1972). Nepredstavuje vedecký dôkaz. Vnútro objektu je vymyslené; percentá pripojené k „teóriám“ sú odhady autora, bez zverejnenej metodiky. Tvrdenia na stránke (vrátane „nevysvetlený prípad“) tu neboli nezávisle overené.

Tri stránky HTML s 3D vykresľovaním (three.js r128, zahrnutý lokálne, licencia MIT):
- `index.html` — menu, dosje (technické údaje, analýza a teórie), vonkajšia scéna so simuláciou, preskúmateľný interiér, sprevádzané prehliadky, export videa;
- `ValeaPlopului_Model3D_Tehnic.html` — technický model exteriéru v mierke 1:1 (8 jazykov);
- `ValeaPlopului_Interior3D.html` — preskúmateľný interiér (špekulatívna rekonštrukcia) (8 jazykov).

## Použitie
Otvorte `index.html` v prehliadači podporujúcom WebGL (desktop alebo mobil). Ovládanie: `H` pomocník, `T` sprevádzaná prehliadka, `SPACE` simulácia; panel prístupnosti ponúka zníženie pohybu, vysoký kontrast a väčší text.

## Zdroje a obmedzenia
- Vonkajšie rozmery pochádzajú podľa stránky z technického náčrtu pripisovaného prof. C.T. / RUFOR; uvedení vyšetrovatelia sú C.T., I.H. a J.C. V aplikácii nie je bibliografia a práva k náčrtu a obrázkom nie sú špecifikované.
- „Porovnateľné“ prípady (Valensole, Trans-en-Provence, Socorro) sú zhrnuté bez odkazov na zdroje.
- Stránka nesie značku ASFAN-România / Enciclopedia FAN.
- Skutočné osoby uvedené menom (C.T., I.H., J.C., D.D.F.): pripisovanie a merania na stránke sú prevzaté z autorových zdrojových materiálov a **neboli nezávisle overené**; poznámka „nezávisle neoverené“ sa objavuje vedľa ich mien na troch stránkach (obsah nebol prepísaný). „Záver ASFAN“ je záverom autora/ASFAN, nie nezávislej vedeckej inštitúcie.
- Text o Valea Plopului je zosúladený medzi touto aplikáciou a [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): v oboch je prípad prezentovaný ako pripisovaný („v citovaných zdrojoch prezentovaný ako prvý doložený a odborne posúdený prípad“) a **nezávisle neoverený**; prípad zostáva sporný.

## Údaje a súkromie
Žiadne sieťové požiadavky (CSP s `connect-src 'self'`, overené: 0 externých požiadaviek pri načítaní). Skripty sú povolené iba cez hash (`script-src 'self' 'sha256-…' blob:`, bez `'unsafe-inline'`): na troch stránkach už nie sú atribúty `on*=`. V `index.html` sa možnosti panela prístupnosti (zníženie pohybu, kontrast, veľkosť textu, výkonnostný režim) uchovávajú lokálne v `localStorage` (kľúč `valeaplopului1972.a11y`, iba tieto štyri hodnoty, plus voľba jazyka, kľúč `valeaplopului1972.lang`; nič sa neodosiela). Písma a three.js sú zahrnuté. Odkazy na dobrovoľnú podporu sa otvoria iba po kliknutí. Export videa sa vykonáva lokálne v prehliadači; zdieľanie používa `navigator.share`, ak je dostupné.

## Práva a uvedenie autorstva
**Rekonštrukcia z verejných zdrojov, nezávisle neoverená; vytvorená bez súhlasu menovaných osôb** (C.T., I.H., J.C., D.D.F.).

- **Autorova časť** (kód, 3D modely, pôvodné texty): MIT — deklarovaná licencia sa vzťahuje IBA na túto časť. three.js r128: MIT.
- **Časti tretích strán**: technický náčrt pripisovaný prof. C.T. / RUFOR, obrázok `VP1972_og_image.png` a akýkoľvek iný materiál tretích strán patria ich držiteľom (práva nešpecifikované); licencia MIT sa na ne nevzťahuje.
- **Zdroje**: repozitár obsahuje iba náčrt C.T./RUFOR a autorove zdrojové materiály, citované na stránke; bibliografia sa pripravuje.
- **Oprava / stiahnutie**: ak ste držiteľ práv alebo uvedená osoba a želáte si opravu alebo stiahnutie, napíšte na alexio@trom.tf; odpovieme do 7 dní.
- Poznámka je viditeľná v aplikácii (pätička menu, panel „Práva a uvedenie autorstva“ v Model3D, tlačidlo „Práva“ v Interior3D).

## Anonymizácia mien skutočných osôb (2026-10-27, 2.1.0)

Všetky mená skutočných osôb boli nahradené **iniciálami**, konzistentne na všetkých troch stránkach (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), vo všetkých 8 jazykoch, v tomto README a v jeho prekladoch. Pravidlo: *krstné meno + priezvisko* -> iniciála každej časti mena s bodkami: vyšetrovatelia rekonštrukcie sa objavujú ako **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; policajt citovaný v porovnaní so Socorrom (1964) ako **L.Z.**. Miesta, organizácie (RUFOR, ASFAN) a autorovo vlastné meno sa nemenia; nič iné nebolo odstránené a zmysel textu je zachovaný. Úvodné upozornenie bolo ponechané a upravené („mená boli anonymizované“) a naďalej uvádza, že pripisované výroky nie sú nezávisle overené.

- **História Gitu stále obsahuje starú verziu** (commity pred 2.1.0, PR #2 a jeho popis, publikovaná vyrovnávacia pamäť GitHub Pages). Či prepísať históriu (napríklad pomocou `git filter-repo`), je rozhodnutie autora; táto aktualizácia to nerobí.
- Snímky obrazovky a `VP1972_og_image.png` boli skontrolované na čitateľné mená (pozri CHANGELOG).
- Test `tests/anonimizare.test.mjs`: žiadny výskyt pôvodných mien v žiadnom textovom súbore; ukladá iba hashe SHA-256 normalizovaných tokenov priezvisk, nie samotné mená.

## Licencia
MIT pre autorov kód podľa hlavičiek; three.js je MIT (poznámka zachovaná v súboroch). Pozri `LICENSE`.

Audit: 10. októbra 2026 (3. kolo: práva a uvedenie autorstva)

## História / Zoznam zmien

- 1.3.8 — 2026-10-23: dve 3D stránky teraz deklarujú ikonu aplikácie (už žiadna implicitná požiadavka na `/favicon.ico` pri servírovaní cez http); na dotykových obrazovkách (`pointer: coarse`) majú výbery jazyka a tlačidlá 3D stránok dotykovú plochu 44 px.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: kľúč jazyka je teraz `valeaplopului1972.lang` (zdieľaný medzi `index.html` a dvoma 3D stránkami) a preferencie prístupnosti sú uložené pod `valeaplopului1972.a11y`; staré kľúče (`vp1972_lang`, `vp1972_a11y_v1`) sa pri štarte automaticky migrujú (aj po importe starej zálohy .fff.json). 3D stránky tiež čítajú starý kľúč ako záložný, kým ho hlavná stránka nemigruje.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.
- 1.3.3 — 2026-10-22: Trvalý štítok „ŠPEKULATÍVNA REKONŠTRUKCIA“ nad 3D scénami (exteriér a interiér), preložený do 8 jazykov; text s veľkosťou aspoň 12 px na mobile.

- 1.3.2 — 2026-10-22: Paralelné anglické vety v rumunských upozorneniach boli odstránené (každý jazyk teraz zobrazuje iba vlastný text); meta popis a popis panela fff-kit sledujú jazyk rozhrania.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` a `ValeaPlopului_Model3D_Tehnic.html` sú teraz dostupné v 8 jazykoch (výber; rovnaký kľúč `valeaplopului1972.lang` ako `index.html`, takže jazyk je zdieľaný medzi stránkami); „dec. 1972“ → „1972“ (zosúladené s TerRa); „Poșești“ v hlavičke Model3D; opravy preklepov; test `tests/i18n.test.mjs`. Text o Valea Plopului je zosúladený medzi touto aplikáciou a TerRa.
- 1.2.0 — 2026-10-18: Odkaz z menu na hlásenú lokalitu na mape TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Záloha údajov a označovanie (fff-kit).
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia; v pätičke úvodného menu).
- **Opravený kontrast (chyba zistená hodnotiteľmi, reprodukovaná vlastným meraním kontrastu):** malé stlmené texty v menu, v paneloch údajov/analýzy a nápovedy v scéne mali pomer kontrastu medzi ~1,7:1 a 3,6:1 na tmavom pozadí (axe-core ich neoznačil). Farby textu boli zosvetlené na ≥ 4,5:1 v `index.html`, `ValeaPlopului_Model3D_Tehnic.html` a `ValeaPlopului_Interior3D.html`, pričom sa zachovala studená paleta; text a fakty sa nezmenili. Hashe CSP boli prepočítané; `screenshot.png` bol vygenerovaný znova.
- **Percentá teórií:** pod štyrmi teóriami je teraz poznámka (RO + EN), ktorá uvádza, že percentá sú autorove odhady miery zhody každej hypotézy so stopami, nie vypočítané pravdepodobnosti, že hypotézy sa navzájom nevylučujú (nesčítavajú sa na 100 %) a že metodika a zdroje nie sú zverejnené. Čísla sa nezmenili.
- Formulácia v menu a v metadátach („prvé doložené a odborne posúdené pristátie UAP“) bola preformulovaná na „hlásené pristátie UAP … prezentované v autorových zdrojových materiáloch ako doložené a odborne posúdené — nezávisle neoverené“, v súlade s poznámkou o fikcii/špekulácii (obsah o menovaných osobách a právach sa nezmenil).
- Blok podpory už neprekrýva lištu pohľadov v scéne; na troch stránkach je obsah v `<main>`, nadpisy sú v správnom poradí, ovládacie prvky (výbery, posuvníky) majú popisky; axe-core = 0 porušení pri 1280 a 360 px, v menu, vonkajšej scéne, interiéri a otvorených paneloch.
- 75 inline obsluhovačov (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 v `index.html`, 19 v Model3D, 4 v Interior3D) bolo nahradených atribútmi `data-*` viazanými priamo na prvky cez explicitnú tabuľku funkcií (bez `eval`/`Function`; argumenty sú literály JSON). Parita bola automaticky overená na pôvodnej aj novej verzii: rovnaké volania, argumenty, `currentTarget`, `preventDefault` pre klik, Enter, medzerník, šípky, input a change na všetkých prvkoch. CSP teraz používa hashe pre dva skripty v každej stránke, bez `'unsafe-inline'` pre skripty.
- Panel prístupnosti: voľby sa uchovávajú medzi návštevami (localStorage); explicitná voľba má prednosť pred systémovými preferenciami.
- `ValeaPlopului_Model3D_Tehnic.html`: „Syntéza verejných údajov“ zostáva datovaná 10. júnom 2026, s poznámkou „aktualizované 11. októbra 2026“.
