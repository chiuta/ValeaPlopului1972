# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila; nomoj de realaj personoj anonimigitaj (inicialoj) · **Senrete:** kompleta (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Rete / demonstraĵo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — ekrankopio](screenshot.en.png)

> **Fikcio / spekulado.** Ilustra 3D-rekonstruo de raportita UAP-kazo (Valea Plopului, Prahova, 1972). Ĝi ne konsistigas sciencan pruvon. La interno de la objekto estas imagita; la procentoj ligitaj al la "teorioj" estas taksoj de la aŭtoro, sen publikigita metodologio. La asertoj en la paĝo (inkluzive "neklarigita kazo") ne estis ĉi tie sendepende kontrolitaj.

Tri HTML-paĝoj kun 3D-bildigo (three.js r128, inkluzivita loke, licenco MIT):
- `index.html` — menuo, dosiero (teknikaj datumoj, analizo kaj teorioj), ekstera scenejo kun simulado, esplorebla interno, gvidataj turneoj, videa eksportado;
- `ValeaPlopului_Model3D_Tehnic.html` — teknika ekstera modelo laŭ skalo 1:1 (8 lingvoj);
- `ValeaPlopului_Interior3D.html` — esplorebla interno (spekulativa rekonstruo) (8 lingvoj).

## Uzo
Malfermu `index.html` en retumilo kun WebGL-subteno (labortablo aŭ poŝtelefono). Regiloj: `H` helpo, `T` gvidata turneo, `SPACE` simulado; la alirebleca panelo proponas malpliigitan movon, altan kontraston kaj pli grandan tekston.

## Fontoj kaj limigoj
- La eksteraj dimensioj venas, laŭ la paĝo, el la teknika skizo atribuita al Prof. C.T. / RUFOR; la menciitaj esploristoj estas C.T., I.H. kaj J.C. En la aplikaĵo ne ekzistas bibliografio, kaj la rajtoj pri la skizo kaj la bildoj ne estas precizigitaj.
- La "komparindaj" kazoj (Valensole, Trans-en-Provence, Socorro) estas resumitaj sen referencoj al fontoj.
- La paĝo portas la markon ASFAN-România / Enciclopedia FAN.
- Realaj nomitaj personoj (C.T., I.H., J.C., D.D.F.): la atribuoj kaj mezuroj en la paĝo estas reproduktitaj el la fontmaterialo de la aŭtoro kaj **ne estis sendepende kontrolitaj**; la noto "ne sendepende kontrolita" aperas apud iliaj nomoj en la tri paĝoj (la enhavo ne estis reverkita). La "konkludo de ASFAN" estas konkludo de la aŭtoro/ASFAN, ne de sendependa scienca institucio.
- La teksto pri Valea Plopului estas akordigita inter ĉi tiu aplikaĵo kaj [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): en ambaŭ, la kazo estas prezentita kiel atribuita ("prezentita en la citataj fontoj kiel la unua atestita kaj fakule taksita kazo") kaj **ne sendepende kontrolita**; la kazo restas disputata.

## Datumoj kaj privateco
Neniuj retaj petoj (CSP kun `connect-src 'self'`, kontrolite: 0 eksteraj petoj dum ŝargo). Skriptoj estas permesataj nur per haŝo (`script-src 'self' 'sha256-…' blob:`, sen `'unsafe-inline'`): en la tri paĝoj ne plu ekzistas atributoj `on*=`. En `index.html`, la elektoj de la alirebleca panelo (malpliigita movo, kontrasto, teksta grandeco, efikeca reĝimo) estas konservataj loke en `localStorage` (ŝlosilo `valeaplopului1972.a11y`, nur ĉi tiuj kvar valoroj, plus la lingva elekto, ŝlosilo `valeaplopului1972.lang`; nenio estas sendata). La tiparoj kaj three.js estas inkluzivitaj. La ligiloj de libervola subteno malfermiĝas nur per alklako. La videa eksportado okazas loke en la retumilo; la komunigo uzas `navigator.share` se disponebla.

## Rajtoj kaj atribuo
**Rekonstruo el publikaj fontoj, ne sendepende kontrolita; farita sen la konsento de la nomitaj personoj** (C.T., I.H., J.C., D.D.F.).

- **La parto de la aŭtoro** (kodo, 3D-modeloj, originalaj tekstoj): MIT — la deklarita licenco validas NUR por ĉi tiu parto. three.js r128: MIT.
- **Partoj de triaj**: la teknika skizo atribuita al Prof. C.T. / RUFOR, la bildo `VP1972_og_image.png` kaj ĉiu alia materialo de triaj apartenas al iliaj posedantoj (rajtoj ne precizigitaj); la licenco MIT ne kovras ilin.
- **Fontoj**: la deponejo enhavas nur la skizon de C.T./RUFOR kaj la fontmaterialon de la aŭtoro, citatajn en la paĝo; bibliografio en preparo.
- **Korekto / retiro**: se vi estas rajtoposedanto aŭ menciita persono kaj volas korekton aŭ retiron, skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.
- La noto estas videbla en la aplikaĵo (piedo de la menuo, panelo "Rajtoj kaj atribuo" en Model3D, butono "Rajtoj" en Interior3D).

## Anonimigo de nomoj de realaj personoj (2026-10-27, 2.1.0)

Ĉiuj nomoj de realaj personoj estis anstataŭigitaj per **inicialoj**, konsekvence en ĉiuj tri paĝoj (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), en ĉiuj 8 lingvoj, en ĉi tiu README kaj en ĝiaj tradukoj. Regulo: *persona nomo + familia nomo* -> inicialo de ĉiu nomparto, kun punktoj: la esploristoj de la rekonstruo aperas kiel **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; la policisto citita en la komparo de Socorro (1964) kiel **L.Z.**. Lokoj, organizaĵoj (RUFOR, ASFAN) kaj la propra nomo de la aŭtoro ne ŝanĝiĝis; nenio alia estis forigita, kaj la senco de la teksto restas. La enira averto estis konservita kaj adaptita ("la nomoj estis anonimigitaj"), ankoraŭ deklarante ke la atribuitaj asertoj ne estas sendepende kontrolitaj.

- **La Git-historio ankoraŭ enhavas la malnovan version** (kommitoj antaŭ 2.1.0, PR #2 kaj ĝia priskribo, la publikigita kaŝmemoro de GitHub Pages). Ĉu reverki la historion (ekzemple per `git filter-repo`) estas decido de la aŭtoro; ĉi tiu ĝisdatigo ne faras tion.
- La ekrankopioj kaj `VP1972_og_image.png` estis kontrolitaj pri legeblaj nomoj (vidu CHANGELOG).
- Testo `tests/anonimizare.test.mjs`: neniu aperaĵo de la originalaj nomoj en iu ajn tekstdosiero; ĝi konservas nur SHA-256-haŝojn de normigitaj familiaj nomoj-ĵetonoj, ne la nomojn mem.

## Licenco
MIT por la kodo de la aŭtoro, laŭ la kapoj; three.js estas MIT (noto konservita en la dosieroj). Vidu `LICENSE`.

Revizio: 2026-10-10 (3-a raŭndo: rajtoj kaj atribuo)

## Historio / Changelog

- 1.3.8 — 2026-10-23: la du 3D-paĝoj nun deklaras la aplikaĵan bildsimbolon (ne plu implica peto `/favicon.ico` kiam servite per http); sur tuŝekranoj (`pointer: coarse`) la lingvaj elektiloj kaj la butonoj de la 3D-paĝoj havas tuŝcelon de 44 px.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: la lingva ŝlosilo nun estas `valeaplopului1972.lang` (komuna al `index.html` kaj la du 3D-paĝoj) kaj la alireblecaj preferoj estas konservataj sub `valeaplopului1972.a11y`; la malnovaj ŝlosiloj (`vp1972_lang`, `vp1972_a11y_v1`) estas aŭtomate migrataj ĉe starto (ankaŭ post importo de malnova rezervkopio .fff.json). La 3D-paĝoj legas ankaŭ la malnovan ŝlosilon kiel rezervon ĝis la ĉefa paĝo migros ĝin.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 ripetoj, protekto kontraŭ clickjacking.
- 1.3.3 — 2026-10-22: Konstanta etikedo "SPEKULATIVA REKONSTRUO" super la 3D-scenoj (ekstera kaj interna), tradukita en la 8 lingvojn; teksto de almenaŭ 12 px en poŝtelefono.

- 1.3.2 — 2026-10-22: La paralelaj anglaj frazoj en la rumanaj malgarantioj estis forigitaj (ĉiu lingvo nun montras nur sian propran tekston); la meta-priskribo kaj la priskribo de la fff-kit-panelo sekvas la interfacan lingvon.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` kaj `ValeaPlopului_Model3D_Tehnic.html` nun disponeblas en 8 lingvoj (elektilo; sama ŝlosilo `valeaplopului1972.lang` kiel `index.html`, tial la lingvo estas komuna inter la paĝoj); "Dec. 1972" → "1972" (akordigite kun TerRa); "Poșești" en la kapo de Model3D; ĝustigoj de tajperaroj; testo `tests/i18n.test.mjs`. La teksto pri Valea Plopului estas akordigita inter ĉi tiu aplikaĵo kaj TerRa.
- 1.2.0 — 2026-10-18: Menua ligilo al la raportita loko sur la mapo de TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Rezervkopio de datumoj kaj etikedado (fff-kit).
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (unua numerita versio; en la piedo de la starta menuo).
- **Kontrasto riparita (difekto trovita de taksantoj, reproduktita per nia propra kontrasta mezurado):** la malgrandaj malhelaj tekstoj en la menuo, en la datumaj/analizaj paneloj kaj la sugestoj en la sceno havis kontrastan rilatumon inter ~1,7:1 kaj 3,6:1 sur la malhela fono (axe-core ne signalis ilin). La tekstaj koloroj estis heligitaj al ≥ 4,5:1 en `index.html`, `ValeaPlopului_Model3D_Tehnic.html` kaj `ValeaPlopului_Interior3D.html`, konservante la malvarmtonan paletron; la teksto kaj la faktoj ne estis ŝanĝitaj. CSP-haŝoj rekalkulitaj; `screenshot.png` regenerita.
- **Procentoj de la teorioj:** sub la kvar teorioj nun estas noto (RO + EN) dirante ke la procentoj estas taksoj de la aŭtoro pri tio, kiom ĉiu hipotezo konformas al la spuroj, ne kalkulitaj probabloj, ke la hipotezoj ne ekskludas unu la alian (ili ne sumiĝas al 100%) kaj ke la metodologio kaj fontoj ne estas publikigitaj. La ciferoj ne estis ŝanĝitaj.
- La formulo en la menuo kaj en la metadatumoj ("unua atestita kaj fakule taksita UAP-surteriĝo") estis reformulita kiel "raportita UAP-surteriĝo … prezentita en la fontmaterialo de la aŭtoro kiel atestita kaj fakule taksita — ne sendepende kontrolita", laŭ la noto pri fikcio/spekulado (la enhavo pri nomitaj personoj kaj rajtoj ne estis ŝanĝita).
- La subtenbloko ne plu kovras la vidbreton en la sceno; en la tri paĝoj la enhavo estas en `<main>`, la titoloj estas en ĝusta ordo, la reguliloj (elektiloj, ŝovoj) havas etikedojn; axe-core = 0 malrespektoj ĉe 1280 kaj 360 px, en la menuo, la ekstera sceno, la interno kaj la malfermitaj paneloj.
- La 75 enliniaj traktiloj (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 en `index.html`, 19 en Model3D, 4 en Interior3D) estis anstataŭigitaj per atributoj `data-*` ligitaj rekte al la elementoj per eksplicita tabelo de funkcioj (sen `eval`/`Function`; la argumentoj estas JSON-literaloj). Egaleco estis aŭtomate kontrolita sur la originalo kaj sur la nova versio: samaj vokoj, argumentoj, `currentTarget`, `preventDefault` por click, Enter, Space, sagoj, input kaj change sur ĉiuj elementoj. CSP nun uzas haŝojn por la du skriptoj en ĉiu paĝo, sen `'unsafe-inline'` por skriptoj.
- Alirebleca panelo: elektoj estas konservataj inter vizitoj (localStorage); eksplicita elekto havas prioritaton super sistemaj preferoj.
- `ValeaPlopului_Model3D_Tehnic.html`: la "Sintezo de publikaj datumoj" restas datita la 10-a de junio 2026, kun la noto "ĝisdatigita la 11-an de oktobro 2026".
