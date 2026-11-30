# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní; jména skutečných osob anonymizována (iniciály) · **Offline:** plně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živě / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — snímek obrazovky](screenshot.en.png)

> **Fikce / spekulace.** Ilustrativní 3D rekonstrukce hlášeného případu UAP (Valea Plopului, Prahova, 1972). Nepředstavuje vědecký důkaz. Vnitřek objektu je vymyšlený; procenta připojená k „teoriím“ jsou odhady autora, bez zveřejněné metodiky. Tvrzení na stránce (včetně „nevysvětlený případ“) zde nebyla nezávisle ověřena.

Tři stránky HTML s 3D vykreslováním (three.js r128, zahrnut lokálně, licence MIT):
- `index.html` — menu, spis (technické údaje, analýza a teorie), vnější scéna se simulací, prozkoumatelný interiér, vedené prohlídky, export videa;
- `ValeaPlopului_Model3D_Tehnic.html` — technický model exteriéru v měřítku 1:1 (8 jazyků);
- `ValeaPlopului_Interior3D.html` — prozkoumatelný interiér (spekulativní rekonstrukce) (8 jazyků).

## Použití
Otevřete `index.html` v prohlížeči podporujícím WebGL (počítač nebo mobil). Ovládání: `H` nápověda, `T` vedená prohlídka, `SPACE` simulace; panel přístupnosti nabízí omezení pohybu, vysoký kontrast a větší text.

## Zdroje a omezení
- Vnější rozměry pocházejí podle stránky z technického náčrtu připisovaného prof. C.T. / RUFOR; uvedení vyšetřovatelé jsou C.T., I.H. a J.C. V aplikaci není bibliografie a práva k náčrtu a obrázkům nejsou upřesněna.
- „Srovnatelné“ případy (Valensole, Trans-en-Provence, Socorro) jsou shrnuty bez odkazů na zdroje.
- Stránka nese značku ASFAN-România / Enciclopedia FAN.
- Skutečné osoby uvedené jmény (C.T., I.H., J.C., D.D.F.): připisování a měření na stránce jsou převzaty z autorových zdrojových materiálů a **nebyly nezávisle ověřeny**; poznámka „nezávisle neověřeno“ se objevuje vedle jejich jmen na třech stránkách (obsah nebyl přepsán). „Závěr ASFAN“ je závěrem autora/ASFAN, nikoli nezávislé vědecké instituce.
- Text o Valea Plopului je sladěn mezi touto aplikací a [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): v obou je případ prezentován jako připisovaný („v citovaných zdrojích prezentován jako první doložený a odborně posouzený případ“) a **nezávisle neověřený**; případ zůstává sporný.

## Data a soukromí
Žádné síťové požadavky (CSP s `connect-src 'self'`, ověřeno: 0 externích požadavků při načtení). Skripty jsou povoleny pouze podle hashe (`script-src 'self' 'sha256-…' blob:`, bez `'unsafe-inline'`): na třech stránkách už nejsou atributy `on*=`. V `index.html` se možnosti panelu přístupnosti (omezení pohybu, kontrast, velikost textu, výkonnostní režim) uchovávají lokálně v `localStorage` (klíč `valeaplopului1972.a11y`, pouze tyto čtyři hodnoty, plus volba jazyka, klíč `valeaplopului1972.lang`; nic se neodesílá). Písma a three.js jsou zahrnuty. Odkazy na dobrovolnou podporu se otevírají pouze po kliknutí. Export videa probíhá lokálně v prohlížeči; sdílení používá `navigator.share`, je-li k dispozici.

## Práva a uvedení autorství
**Rekonstrukce z veřejných zdrojů, nezávisle neověřená; vytvořená bez souhlasu jmenovaných osob** (C.T., I.H., J.C., D.D.F.).

- **Autorova část** (kód, 3D modely, původní texty): MIT — deklarovaná licence se vztahuje POUZE na tuto část. three.js r128: MIT.
- **Části třetích stran**: technický náčrt připisovaný prof. C.T. / RUFOR, obrázek `VP1972_og_image.png` a jakýkoli jiný materiál třetích stran patří jejich držitelům (práva neupřesněna); licence MIT se na ně nevztahuje.
- **Zdroje**: repozitář obsahuje pouze náčrt C.T./RUFOR a autorovy zdrojové materiály, citované na stránce; bibliografie se připravuje.
- **Oprava / stažení**: jste-li držitelem práv nebo uvedenou osobou a přejete si opravu či stažení, napište na alexio@trom.tf; odpovíme do 7 dnů.
- Poznámka je viditelná v aplikaci (patička menu, panel „Práva a uvedení autorství“ v Model3D, tlačítko „Práva“ v Interior3D).

## Anonymizace jmen skutečných osob (2026-10-27, 2.1.0)

Všechna jména skutečných osob byla nahrazena **iniciálami**, důsledně na všech třech stránkách (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), ve všech 8 jazycích, v tomto README a v jeho překladech. Pravidlo: *křestní jméno + příjmení* -> iniciála každé části jména s tečkami: vyšetřovatelé rekonstrukce se objevují jako **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; policista citovaný v porovnání se Socorrem (1964) jako **L.Z.**. Místa, organizace (RUFOR, ASFAN) a autorovo vlastní jméno se nemění; nic jiného nebylo odstraněno a smysl textu je zachován. Úvodní upozornění bylo ponecháno a upraveno („jména byla anonymizována“) a nadále uvádí, že připisované výroky nejsou nezávisle ověřeny.

- **Historie Gitu stále obsahuje starou verzi** (commity před 2.1.0, PR #2 a jeho popis, publikovaná mezipaměť GitHub Pages). Zda přepsat historii (například pomocí `git filter-repo`), je rozhodnutí autora; tato aktualizace to nedělá.
- Snímky obrazovky a `VP1972_og_image.png` byly zkontrolovány na čitelná jména (viz CHANGELOG).
- Test `tests/anonimizare.test.mjs`: žádný výskyt původních jmen v žádném textovém souboru; ukládá pouze hashe SHA-256 normalizovaných tokenů příjmení, nikoli samotná jména.

## Licence
MIT pro autorův kód podle hlaviček; three.js je MIT (poznámka zachována v souborech). Viz `LICENSE`.

Audit: 10. října 2026 (3. kolo: práva a uvedení autorství)

## Historie / Seznam změn

- 1.3.8 — 2026-10-23: obě 3D stránky nyní deklarují ikonu aplikace (už žádný implicitní požadavek na `/favicon.ico` při servírování přes http); na dotykových obrazovkách (`pointer: coarse`) mají výběry jazyka a tlačítka 3D stránek dotykovou plochu 44 px.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: klíč jazyka je nyní `valeaplopului1972.lang` (sdílený mezi `index.html` a oběma 3D stránkami) a předvolby přístupnosti jsou uloženy pod `valeaplopului1972.a11y`; staré klíče (`vp1972_lang`, `vp1972_a11y_v1`) se při spuštění automaticky migrují (i po importu staré zálohy .fff.json). 3D stránky také čtou starý klíč jako záložní, dokud jej hlavní stránka nemigruje.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.
- 1.3.3 — 2026-10-22: Trvalý štítek „SPEKULATIVNÍ REKONSTRUKCE“ nad 3D scénami (exteriér a interiér), přeložený do 8 jazyků; text o velikosti alespoň 12 px na mobilu.

- 1.3.2 — 2026-10-22: Paralelní anglické věty v rumunských upozorněních byly odstraněny (každý jazyk nyní zobrazuje pouze vlastní text); meta popis a popis panelu fff-kit sledují jazyk rozhraní.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` a `ValeaPlopului_Model3D_Tehnic.html` jsou nyní dostupné v 8 jazycích (výběr; stejný klíč `valeaplopului1972.lang` jako `index.html`, takže jazyk je sdílen mezi stránkami); „pros. 1972“ → „1972“ (sladěno s TerRa); „Poșești“ v záhlaví Model3D; opravy překlepů; test `tests/i18n.test.mjs`. Text o Valea Plopului je sladěn mezi touto aplikací a TerRa.
- 1.2.0 — 2026-10-18: Odkaz z menu na hlášenou lokalitu na mapě TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Záloha dat a označování (fff-kit).
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v patičce úvodního menu).
- **Opraven kontrast (vada zjištěná hodnotiteli, reprodukovaná naším vlastním měřením kontrastu):** malé ztlumené texty v menu, v panelech údajů/analýzy a nápovědy ve scéně měly poměr kontrastu mezi ~1,7:1 a 3,6:1 na tmavém pozadí (axe-core je neoznačil). Barvy textu byly zesvětleny na ≥ 4,5:1 v `index.html`, `ValeaPlopului_Model3D_Tehnic.html` a `ValeaPlopului_Interior3D.html`, přičemž byla zachována studená paleta; text a fakta nebyly změněny. Hashe CSP byly přepočítány; `screenshot.png` byl vygenerován znovu.
- **Procenta teorií:** pod čtyřmi teoriemi je nyní poznámka (RO + EN), která uvádí, že procenta jsou autorovy odhady míry souladu každé hypotézy se stopami, nikoli vypočtené pravděpodobnosti, že hypotézy se navzájem nevylučují (nesčítají se do 100 %) a že metodika a zdroje nejsou zveřejněny. Čísla nebyla změněna.
- Formulace v menu a v metadatech („první doložené a odborně posouzené přistání UAP“) byla přeformulována na „hlášené přistání UAP … prezentované v autorových zdrojových materiálech jako doložené a odborně posouzené — nezávisle neověřeno“, v souladu s poznámkou o fikci/spekulaci (obsah o jmenovaných osobách a právech nebyl změněn).
- Blok podpory již nepřekrývá lištu pohledů ve scéně; na třech stránkách je obsah v `<main>`, nadpisy jsou ve správném pořadí, ovládací prvky (výběry, posuvníky) mají popisky; axe-core = 0 porušení při 1280 a 360 px, v menu, vnější scéně, interiéru a otevřených panelech.
- 75 inline obsluhovačů (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 v `index.html`, 19 v Model3D, 4 v Interior3D) bylo nahrazeno atributy `data-*` vázanými přímo na prvky přes explicitní tabulku funkcí (bez `eval`/`Function`; argumenty jsou literály JSON). Parita byla automaticky ověřena na původní i nové verzi: stejná volání, argumenty, `currentTarget`, `preventDefault` pro klik, Enter, mezerník, šipky, input a change na všech prvcích. CSP nyní používá hashe pro dva skripty v každé stránce, bez `'unsafe-inline'` pro skripty.
- Panel přístupnosti: volby se uchovávají mezi návštěvami (localStorage); explicitní volba má přednost před systémovými předvolbami.
- `ValeaPlopului_Model3D_Tehnic.html`: „Syntéza veřejných údajů“ zůstává datována 10. červnem 2026, s poznámkou „aktualizováno 11. října 2026“.
