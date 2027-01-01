# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm; emrat e personave realë janë anonimizuar (inicialet) · **Jashtë linje:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Drejtpërdrejt / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — pamje ekrani](screenshot.en.png)

> **Trillim / spekulim.** Rindërtim ilustrues 3D i një rasti të raportuar UAP (Valea Plopului, Prahova, 1972). Nuk përbën provë shkencore. Brendësia e objektit është e imagjinuar; përqindjet e lidhura me "teoritë" janë vlerësime të autorit, pa metodologji të botuar. Pohimet në faqe (përfshirë "rast i pashpjegueshëm") nuk janë verifikuar këtu në mënyrë të pavarur.

Tri faqe HTML me paraqitje 3D (three.js r128, i përfshirë lokalisht, licenca MIT):
- `index.html` — menuja, dosja (të dhëna teknike, analizë dhe teori), skena e jashtme me simulim, brendësia e eksplorueshme, turne të udhëhequra, eksport videoje;
- `ValeaPlopului_Model3D_Tehnic.html` — modeli teknik i jashtëm në shkallë 1:1 (8 gjuhë);
- `ValeaPlopului_Interior3D.html` — brendësia e eksplorueshme (rindërtim spekulativ) (8 gjuhë).

## Përdorimi
Hapni `index.html` në një shfletues me mbështetje WebGL (kompjuter ose celular). Kontrollet: `H` ndihmë, `T` turne i udhëhequr, `SPACE` simulim; paneli i qasshmërisë ofron lëvizje të reduktuar, kontrast të lartë dhe tekst më të madh.

## Burimet dhe kufizimet
- Përmasat e jashtme vijnë, sipas faqes, nga skica teknike që i atribuohet Prof. C.T. / RUFOR; hetuesit e përmendur janë C.T., I.H. dhe J.C. Në aplikacion nuk ka bibliografi, dhe të drejtat mbi skicën dhe imazhet nuk janë specifikuar.
- Rastet "të krahasueshme" (Valensole, Trans-en-Provence, Socorro) janë përmbledhur pa referenca burimesh.
- Faqja mban markën ASFAN-România / Enciclopedia FAN.
- Persona realë të emërtuar (C.T., I.H., J.C., D.D.F.): atribuimet dhe matjet në faqe janë riprodhuar nga materiali burimor i autorit dhe **nuk janë verifikuar në mënyrë të pavarur**; shënimi "nuk është verifikuar në mënyrë të pavarur" shfaqet pranë emrave të tyre në tri faqet (përmbajtja nuk u rishkrua). "Përfundimi i ASFAN" është përfundim i autorit/ASFAN, jo i një institucioni shkencor të pavarur.
- Teksti për Valea Plopului është i harmonizuar mes këtij aplikacioni dhe [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): në të dyja, rasti paraqitet si i atribuuar ("paraqitur në burimet e cituara si rasti i parë i dëshmuar dhe i vlerësuar nga ekspertë") dhe **i paverifikuar në mënyrë të pavarur**; rasti mbetet i diskutueshëm.

## Të dhënat dhe privatësia
Pa kërkesa rrjeti (CSP me `connect-src 'self'`, verifikuar: 0 kërkesa të jashtme gjatë ngarkimit). Skriptet lejohen vetëm me hash (`script-src 'self' 'sha256-…' blob:`, pa `'unsafe-inline'`): nuk ka më atribute `on*=` në tri faqet. Në `index.html`, opsionet e panelit të qasshmërisë (lëvizje e reduktuar, kontrast, madhësia e tekstit, modaliteti i performancës) ruhen lokalisht në `localStorage` (çelësi `valeaplopului1972.a11y`, vetëm këto katër vlera, plus zgjedhja e gjuhës, çelësi `valeaplopului1972.lang`; asgjë nuk dërgohet). Shkronjat dhe three.js janë të përfshira. Lidhjet e mbështetjes vullnetare hapen vetëm me klikim. Eksporti i videos bëhet lokalisht në shfletues; ndarja përdor `navigator.share` nëse ofrohet.

## Të drejtat dhe atribuimi
**Rindërtim nga burime publike, i paverifikuar në mënyrë të pavarur; i bërë pa pëlqimin e personave të emërtuar** (C.T., I.H., J.C., D.D.F.).

- **Pjesa e autorit** (kodi, modelet 3D, tekstet origjinale): MIT — licenca e deklaruar vlen VETËM për këtë pjesë. three.js r128: MIT.
- **Pjesët e palëve të treta**: skica teknike që i atribuohet Prof. C.T. / RUFOR, imazhi `VP1972_og_image.png` dhe çdo material tjetër i palëve të treta u përkasin zotëruesve të tyre (të drejtat të paspecifikuara); licenca MIT nuk i mbulon.
- **Burimet**: depoja përmban vetëm skicën C.T./RUFOR dhe materialin burimor të autorit, të cituara në faqe; bibliografia është në proces.
- **Korrigjim / tërheqje**: nëse jeni zotërues të drejtash ose person i përmendur dhe dëshironi korrigjim ose tërheqje, shkruani te alexio@trom.tf; përgjigjemi brenda 7 ditëve.
- Shënimi është i dukshëm në aplikacion (fundi i menusë, paneli "Të drejtat dhe atribuimi" te Model3D, butoni "Të drejtat" te Interior3D).

## Anonimizimi i emrave të personave realë (2026-10-27, 2.1.0)

Të gjithë emrat e personave realë u zëvendësuan me **inicialet**, në mënyrë të njëtrajtshme në të tri faqet (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), në të 8 gjuhët, në këtë README dhe në përkthimet e tij. Rregulli: *emri + mbiemri* -> inicialja e çdo pjese të emrit, me pika: hetuesit e rindërtimit shfaqen si **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; oficeri i policisë i cituar në krahasimin Socorro (1964) si **L.Z.**. Vendet, organizatat (RUFOR, ASFAN) dhe emri i vetë autorit nuk ndryshuan; asgjë tjetër nuk u hoq dhe kuptimi i tekstit u ruajt. Paralajmërimi i hyrjes u ruajt dhe u përshtat ("emrat u anonimizuan"), duke thënë prapë se deklaratat e atribuuara nuk janë verifikuar në mënyrë të pavarur.

- **Historiku i Git ende e mban versionin e vjetër** (commit-et para 2.1.0, PR #2 dhe përshkrimi i tij, cache-i i botuar i GitHub Pages). Nëse historiku do të rishkruhet (për shembull me `git filter-repo`) është vendim i autorit; ky përditësim nuk e bën.
- Pamjet e ekranit dhe `VP1972_og_image.png` u kontrolluan për emra të lexueshëm (shih CHANGELOG).
- Testi `tests/anonimizare.test.mjs`: asnjë shfaqje e emrave origjinalë në asnjë skedar teksti; ai ruan vetëm hash-e SHA-256 të tokenëve të normalizuar të mbiemrave, jo vetë emrat.

## Licenca
MIT për kodin e autorit, sipas kokave; three.js është MIT (shënimi i ruajtur në skedarë). Shih `LICENSE`.

Auditimi: 2026-10-10 (raundi 3: të drejtat dhe atribuimi)

## Historiku / Changelog

- 1.3.8 — 2026-10-23: dy faqet 3D tani deklarojnë ikonën e aplikacionit (nuk ka më kërkesë të nënkuptuar `/favicon.ico` kur shërbehet përmes http); në ekranet me prekje (`pointer: coarse`) përzgjedhësit e gjuhës dhe butonat e faqeve 3D kanë objektiv prekjeje 44 px.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: çelësi i gjuhës tani është `valeaplopului1972.lang` (i përbashkët për `index.html` dhe dy faqet 3D) dhe preferencat e qasshmërisë ruhen te `valeaplopului1972.a11y`; çelësat e vjetër (`vp1972_lang`, `vp1972_a11y_v1`) migrohen automatikisht në nisje (edhe pas importimit të një kopjeje rezervë të vjetër .fff.json). Faqet 3D e lexojnë çelësin e vjetër si rezervë derisa faqja kryesore ta migrojë.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600,000 përsëritje, mbrojtje kundër clickjacking.
- 1.3.3 — 2026-10-22: Një etiketë e përhershme "RINDËRTIM SPEKULATIV" mbi skenat 3D (jashtë dhe brenda), e përkthyer në 8 gjuhët; tekst prej të paktën 12 px në celular.

- 1.3.2 — 2026-10-22: Fjalitë paralele në anglisht në mohimet në rumanisht u hoqën (çdo gjuhë tani shfaq vetëm tekstin e vet); përshkrimi meta dhe përshkrimi i panelit fff-kit ndjekin gjuhën e ndërfaqes.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` dhe `ValeaPlopului_Model3D_Tehnic.html` tani ofrohen në 8 gjuhë (përzgjedhës; i njëjti çelës `valeaplopului1972.lang` si te `index.html`, kështu gjuha ndahet mes faqeve); "Dec. 1972" → "1972" (në përputhje me TerRa); "Poșești" në kokën e Model3D; korrigjime gabimesh shkrimi; testi `tests/i18n.test.mjs`. Teksti për Valea Plopului është i harmonizuar mes këtij aplikacioni dhe TerRa.
- 1.2.0 — 2026-10-18: Lidhje në menu drejt vendndodhjes së raportuar në hartën TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Kopje rezervë e të dhënave dhe etiketim (fff-kit).
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar; në fund të menusë fillestare).
- **Kontrasti u korrigjua (defekt i gjetur nga vlerësuesit, i riprodhuar me matjen tonë të kontrastit):** tekstet e vogla të zbehta në menu, në panelet e të dhënave/analizës dhe këshillat në skenë kishin raport kontrasti midis ~1.7:1 dhe 3.6:1 mbi sfondin e errët (axe-core nuk i kishte shënuar). Ngjyrat e tekstit u çelën në ≥ 4.5:1 te `index.html`, `ValeaPlopului_Model3D_Tehnic.html` dhe `ValeaPlopului_Interior3D.html`, duke ruajtur paletën me tone të ftohta; teksti dhe faktet nuk u ndryshuan. Hash-et CSP u rillogaritën; `screenshot.png` u rigjenerua.
- **Përqindjet e teorive:** nën katër teoritë tani ka një shënim (RO + EN) që thotë se përqindjet janë vlerësime të autorit se sa në përputhje është secila hipotezë me gjurmët, jo probabilitete të llogaritura, se hipotezat nuk përjashtojnë njëra-tjetrën (nuk shtohen në 100%) dhe se metodologjia dhe burimet nuk janë botuar. Shifrat nuk u ndryshuan.
- Formulimi në menu dhe në metadata ("ulje e parë e dëshmuar dhe e vlerësuar nga ekspertë e UAP") u riformulua si "ulje e raportuar e UAP … e paraqitur në materialin burimor të autorit si e dëshmuar dhe e vlerësuar nga ekspertë — e paverifikuar në mënyrë të pavarur", në përputhje me shënimin e trillimit/spekulimit (përmbajtja për personat e emërtuar dhe të drejtat nuk u ndryshua).
- Blloku i mbështetjes nuk mbulon më shiritin e pamjeve në skenë; në tri faqet përmbajtja është në `<main>`, titujt janë në rendin e duhur, kontrollet (përzgjedhësit, rrëshqitësit) kanë etiketa; axe-core = 0 shkelje në 1280 dhe 360 px, në menu, skenën e jashtme, brendësinë dhe panelet e hapura.
- 75 trajtuesit e brendshëm (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 te `index.html`, 19 te Model3D, 4 te Interior3D) u zëvendësuan me atribute `data-*` të lidhura drejtpërdrejt me elementët përmes një tabele të qartë funksionesh (pa `eval`/`Function`; argumentet janë literale JSON). Barazia u verifikua automatikisht te origjinali dhe te versioni i ri: të njëjtat thirrje, argumente, `currentTarget`, `preventDefault` për click, Enter, Space, shigjeta, input dhe change në të gjithë elementët. CSP tani përdor hash-e për dy skriptet në secilën faqe, pa `'unsafe-inline'` për skriptet.
- Paneli i qasshmërisë: zgjedhjet ruhen mes vizitave (localStorage); një zgjedhje e qartë ka përparësi mbi preferencat e sistemit.
- `ValeaPlopului_Model3D_Tehnic.html`: "Sinteza e të dhënave publike" mbetet e datuar 10 qershor 2026, me shënimin "përditësuar më 11 tetor 2026".
