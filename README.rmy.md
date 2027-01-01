# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Ultimo nevipe:** 2026-11-22

**Statusi:** stabilo; e anava e čačune manušenge si garude (inicialurja) · **Offline:** sa (bi retelakere ciridimata)

Čhiba e interfaćako: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Djivdo / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — screenshot](screenshot.en.png)

> **Fikcia / spekulacia.** Ilustrativo 3D rekonstruktia vareso UAP kazusosko so sas phendo (Valea Plopului, Prahova, 1972). Na si ni sikavipen sientifiko. E andral e objektosko si dikhlo ando gindo; e procenturja kaj si lipsime e „teoriensa" si e autoreskere prețuirimata, bi publikuime metodologia. E phenipena ke si ando pajina (khetane e „na-sikado kazusosa") na sas verificuime kathe korkoro.

Trin HTML pajine 3D rendersa (three.js r128, ande mek lokalo, licenca MIT):
- `index.html` — menuo, dosaro (tehnikane datumurja, analiza thaj teorie), e avrutni scena e simulaciasa, e andral so šaj te pharuvel, e ghidime turura, video exporto;
- `ValeaPlopului_Model3D_Tehnic.html` — tehnikano avrutno model ando scara 1:1 (8 čhiba);
- `ValeaPlopului_Interior3D.html` — e andral so šaj te pharuvel (spekulativo rekonstruktia) (8 čhiba).

## Xasnaripen
Putr `index.html` ando browseri so zumavel WebGL (desktop vaj mobilo). Kontroli: `H` ghedipen, `T` ghidimo tur, `SPACE` simulacia; o panelo e accesibilitateako del zmeniti miškimaskoro, boldo kontrasto thaj bareder skrisoro.

## Surse thaj limiti
- E avrutne marimata aven, sar phenel e pajina, andar e tehnikano skico so si dino e Prof. C.T. / RUFOR; e cercetatorja so si phende si C.T., I.H. thaj J.C. Ande aplikacia na si bibliografia, thaj e prava pe skico thaj pe fotografie na si phende.
- E „peske-tala" kazusura (Valensole, Trans-en-Provence, Socorro) si ando skurto bi referince ki surse.
- E pajina si la o brando ASFAN-România / Enciclopedia FAN.
- E čačune anava manušenge (C.T., I.H., J.C., D.D.F.): e atribuirimata thaj e masurimata ke si ando pajina si lime andar e autoreskere surse thaj **na si verificuime nezavisimo**; e nota „na verificuime nezavisimo" si paše lengere anava pe e trin pajine (e jekhetanipen na sas pharuvdo). O „ASFAN konkluzia" si konkluzia e autoreskoro/e ASFAN, na e nezavisimo sientifikane institutiakoro.
- O lav pal Valea Plopului si pheravdo maškar custi aplikacia thaj [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): ande duj o kazusi si sikado sar atribuime („sikado ande ćitime surse sar o angluno atestuime thaj ekspertizuime kazusi") thaj **na verificuime nezavisimo**; o kazusi mukhlo kontestuime.

## Datumurja thaj privatnost
Ni jekh retelako ciridipen (CSP e `connect-src 'self'`-sa, verificuime: 0 avrutne ciridimata ando incărkarimos). E skripturi si alaudime numa pal haš (`script-src 'self' 'sha256-…' blob:`, bi `'unsafe-inline'`): ni si majbut atributurja `on*=` pe e trin pajine. Ando `index.html`, e opciji e panelosko e accesibilitateako (miškimaskoro zmeniti, kontrasto, bipaš e skrisorosko, režimo performancako) si ćidine lokalo ando `localStorage` (çavi `valeaplopului1972.a11y`, numa kala štar vrednosti, thaj e čhibako alosaripen, çavi `valeaplopului1972.lang`; ništi na si bičhaldo). E fontura thaj three.js si ande. E linkija e voluntarno ašavipen putren numa pe klik. O video exporto si kerdo lokalo ando browseri; o xelavipen xasnavel `navigator.share` te si.

## Prava thaj atribuiripen
**Rekonstruktia andar publike surse, na verificuime nezavisimo; kerdi bi e akordo e anavengo manušengo** (C.T., I.H., J.C., D.D.F.).

- **E autoreskero kotor** (kodo, 3D modelurja, originale skrisorja): MIT — e phendi licenca xasnavel NUMA pe kava kotor. three.js r128: MIT.
- **E aver-ćhonenge kotora**: o tehnikano skico so si dino e Prof. C.T. / RUFOR, e imaģia `VP1972_og_image.png` thaj sa aver materialo e trito rigako si le lengere sikavne (prava na si phende); e licenca MIT na putrel len.
- **Surse**: o repozitorio ćidel numa o skico C.T./RUFOR thaj e autoreskere surse materiale, citime ande pajina; bibliografia si ande buti.
- **Koreksia / tradipen**: te san tu e pravengo sikavno vaj e phendo manuš thaj kames koreksia vaj tradipen, ramo ko alexio@trom.tf; ame phenas pe 7 źivesa.
- E nota si dikhli ande aplikacia (o kraj e menuosko, o panelo „Prava thaj atribuiripen" ando Model3D, o buton „Prava" ando Interior3D).

## Garuvipen e anavengo e čačune manušengo (2026-10-27, 2.1.0)

Sa e anava e čačune manušengo sas pharuvde e **inicialurjenca**, jekhe-rigasa pe sa e trin pajine (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), ande sa e 8 čhiba, ando kava README thaj ande lesko targomaja. Regula: *anav + familia* -> inicialo e sako kotoresko e anavesko, punktiensa: e cercetatorja e rekonstruktiakere si sikade sar **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; o politisto so si ćitime ando paraleliso e Socorro (1964) sar **L.Z.**. E than, e organizacie (RUFOR, ASFAN) thaj e autoreskoro korkoro anav na sas pharuvde; ništi aver na sas ladino, thaj o gindo e skrisorosko si ašardo. O phurdipen andar o ingrisaripen sas ašardo thaj adaptuime („e anava sas garude"), thaj phenel mek ke e atribuime phenipena na si verificuime nezavisimo.

- **E Git istoria mek ćidel e purani versia** (commitja angle 2.1.0, PR #2 thaj lesko opisaripen, o publikuime GitHub Pages cache). Te si te pisinel pale e istoria (sar ka `git filter-repo`) si e autoreskero rodipen; kava nevipen na kerel len.
- E screenshoturja thaj `VP1972_og_image.png` sas dikhle pale pale pal e čitime anava (dikh CHANGELOG).
- Testo `tests/anonimizare.test.mjs`: ni jekh ando originale anava ando ni jekh skrisoro file; ćidel numa e SHA-256 haševa e normalizuime e familiake tokenengere, na e anava korkoro.

## Licenca
MIT e autoreskere kodoske, sar phenen e headerurja; three.js si MIT (e nota si ladini ande file). Dikh `LICENSE`.

Audito: 2026-10-10 (raundo 3: prava thaj atribuiripen)

## Istoria / Changelog

- 1.3.8 — 2026-10-23: e duj 3D pajine akana phenen e ikona e aplikaciakiri (ni si majbut e implicito ciridipen `/favicon.ico` kana si servime pe http); pe e ekrane so dikhen pe e angušta (`pointer: coarse`) e selektorja e čhibako thaj e butonurja e 3D pajinengere si len 44 px tačuno cil.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: o çavi e čhibako si akana `valeaplopului1972.lang` (jekhetano e `index.html` thaj e duj 3D pajinengo), thaj e accesibilitateako preferinci si ćidine tele `valeaplopului1972.a11y`; e phurane çavurja (`vp1972_lang`, `vp1972_a11y_v1`) si migruime korkoro ando start (thaj palal importo e phuranes .fff.json backupesko). E 3D pajine ćitin vi o phuro çavi sar rezerva dži kaj e bari pajin na migruil les.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: cilurja pe angušta thaj minimalo skrisorosko baripen
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600,000 iteracie, tutela kontra clickjacking.
- 1.3.3 — 2026-10-22: Jekh stabilo etiketo „SPEKULATIVO REKONSTRUKTIA" pe e 3D scene (avrutni thaj andrutni), phendi ande e 8 čhiba; skrisoro bar 12 px pe mobilo.

- 1.3.2 — 2026-10-22: E paralele engleze propozicie ande e romanikane disclaimerja sas lime avri (sako čhib akana sikavel numa peskoro skrisoro); e meta opisaripen thaj o opisaripen e fff-kit panelosko džan palal e čhib e interfaćako.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` thaj `ValeaPlopului_Model3D_Tehnic.html` si akana ande 8 čhiba (selektori; o isto çavi `valeaplopului1972.lang` sar `index.html`, uzo kova e čhib si jekhetani pe e pajine); „Dec. 1972" → „1972" (jekhetano e TerRa-sa); „Poșești" ando header e Model3D; koreksie e greșalengere; testo `tests/i18n.test.mjs`. O lav pal Valea Plopului si pheravdo maškar kaja aplikacia thaj TerRa.
- 1.2.0 — 2026-10-18: Link ando menuo kaj o phendo than pe e harta TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Backup e datumengo thaj etiketuipen (fff-kit).
- 1.0.0 — 2026-10-12: e versia thaj o dives e ultimo neviponesko si sikado ande aplikacia (e angluni numerime versia; ando kraj e start-menuosko).
- **Kontrasto lungardo (greșala arakhli katar e evaluatorja, kerdi pale amare korkore masurimasa e kontrastosko):** e cike dimmed skrisorja ando menuo, ande e panelurja e datumengere/analizakere thaj e ghedipena ando scena sas len kontrasto maškar ~1.7:1 thaj 3.6:1 pe e tamlo fono (axe-core na sas lan sikado). E ranga e skrisorosko sas ćerde majpurane dži ≥ 4.5:1 ando `index.html`, `ValeaPlopului_Model3D_Tehnic.html` thaj `ValeaPlopului_Interior3D.html`, ašarindoj e šilalo paleta; o skrisoro thaj e faktura na sas pharuvde. E CSP haševa sas pale kalkulime; `screenshot.png` sas pale kerdo.
- **E procenturja e teoriengere:** tele e štar teorie si akana jekh nota (RO + EN) kaj phenel ke e procenturja si e autoreskere prețuirimata sar but si jekh hipoteza jekhetano e urmentsa, na kalkulime probabilitaci, ke e hipotezi na si jekh-avreske eliminuime (na khelen 100%) thaj ke e metodologia thaj e surse na si publikuime. E cifre na sas pharuvde.
- O phenipen ando menuo thaj ando metadatumurja („o pervo atestuime thaj ekspertizuime UAP ušťipen") sas pale phendo sar „phendo UAP ušťipen … sikado ande e autoreskere surse materiale sar atestuime thaj ekspertizuime — na verificuime nezavisimo", sar si e nota e fikciakiri/spekulaciakiri (o gindo pal e phende manuša thaj e prava na sas pharuvdo).
- O bloko e ašavipnaskoro na pokrel majbut o views bar ando scena; pe e trin pajine o gindo si ando `<main>`, e headingurja si ando sasto rendo, e kontrolja (selektorja, slajderja) si len etiketurja; axe-core = 0 violacie pe 1280 thaj 360 px, ando menuo, e avrutni scena, e andral thaj e putrde panelurja.
- E 75 inline handlerja (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 ando `index.html`, 19 ando Model3D, 4 ando Interior3D) sas pharuvde e `data-*` atributurjensa phandle direkto e elementurjenca prin jekh eksplicito tabela e funkciengiri (bi `eval`/`Function`; e argumentja si JSON literali). O paritet sas verificuime automatik pe o original thaj pe e nevi versia: e iste vilimata, argumentja, `currentTarget`, `preventDefault` pe click, Enter, Space, strelitsi, input thaj change pe sa e elementurja. E CSP xasnavel akana haševa pe e duj skripturja pe sako pajin, bi `'unsafe-inline'` pe skripturja.
- Panelo e accesibilitateako: e alosaripena si ćidine maškar e dikhipena (localStorage); jekh eksplicito alosaripen si majangle sar e sistemoskere preferinci.
- `ValeaPlopului_Model3D_Tehnic.html`: e „Sintezia e publikane datumengiri" ašel datuime 10 junio 2026, e notasa „nevipen 11 oktombri 2026".
