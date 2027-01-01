# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilno; imena stvarnih osoba anonimizirana (inicijali) · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Uživo / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — snimka zaslona](screenshot.en.png)

> **Fikcija / spekulacija.** Ilustrativna 3D rekonstrukcija prijavljenog slučaja UAP-a (Valea Plopului, Prahova, 1972.). Ne predstavlja znanstveni dokaz. Unutrašnjost objekta je zamišljena; postotci uz „teorije“ autorove su procjene, bez objavljene metodologije. Tvrdnje na stranici (uključujući „neobjašnjen slučaj“) ovdje nisu neovisno provjerene.

Tri HTML stranice s 3D prikazom (three.js r128, uključen lokalno, licenca MIT):
- `index.html` — izbornik, dosje (tehnički podaci, analiza i teorije), vanjska scena sa simulacijom, istraživa unutrašnjost, vođeni obilasci, izvoz videa;
- `ValeaPlopului_Model3D_Tehnic.html` — tehnički model vanjštine u omjeru 1:1 (8 jezika);
- `ValeaPlopului_Interior3D.html` — istraživa unutrašnjost (spekulativna rekonstrukcija) (8 jezika).

## Upotreba
Otvorite `index.html` u pregledniku koji podržava WebGL (stolno računalo ili mobitel). Upravljanje: `H` pomoć, `T` vođeni obilazak, `SPACE` simulacija; ploča pristupačnosti nudi smanjeno kretanje, visoki kontrast i veći tekst.

## Izvori i ograničenja
- Vanjske dimenzije potječu, prema stranici, iz tehničke skice pripisane prof. C.T. / RUFOR; spomenuti istražitelji su C.T., I.H. i J.C. U aplikaciji nema bibliografije, a prava na skicu i slike nisu navedena.
- „Usporedivi“ slučajevi (Valensole, Trans-en-Provence, Socorro) sažeti su bez upućivanja na izvore.
- Stranica nosi robnu marku ASFAN-România / Enciclopedia FAN.
- Stvarne osobe imenovane u tekstu (C.T., I.H., J.C., D.D.F.): pripisivanja i mjerenja na stranici preuzeta su iz autorova izvornog materijala i **nisu neovisno provjerena**; napomena „neovisno nije provjereno“ pojavljuje se uz njihova imena na tri stranice (sadržaj nije prepisan). „Zaključak ASFAN-a“ zaključak je autora/ASFAN-a, a ne neovisne znanstvene institucije.
- Tekst o Valea Plopului usklađen je između ove aplikacije i [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): u obje je slučaj predstavljen kao pripisan („u citiranim izvorima predstavljen kao prvi posvjedočeni i stručno ocijenjeni slučaj“) i **neovisno nije provjeren**; slučaj ostaje sporan.

## Podaci i privatnost
Nema mrežnih zahtjeva (CSP s `connect-src 'self'`, provjereno: 0 vanjskih zahtjeva pri učitavanju). Skripte su dopuštene samo putem hasha (`script-src 'self' 'sha256-…' blob:`, bez `'unsafe-inline'`): na tri stranice više nema atributa `on*=`. U `index.html` opcije ploče pristupačnosti (smanjeno kretanje, kontrast, veličina teksta, način rada za performanse) pohranjuju se lokalno u `localStorage` (ključ `valeaplopului1972.a11y`, samo te četiri vrijednosti, uz odabir jezika, ključ `valeaplopului1972.lang`; ništa se ne šalje). Fontovi i three.js su uključeni. Poveznice za dobrovoljnu potporu otvaraju se samo klikom. Izvoz videa odvija se lokalno u pregledniku; dijeljenje koristi `navigator.share` ako je dostupan.

## Prava i navođenje autorstva
**Rekonstrukcija iz javnih izvora, neovisno nije provjerena; izrađena bez pristanka imenovanih osoba** (C.T., I.H., J.C., D.D.F.).

- **Autorov dio** (kod, 3D modeli, izvorni tekstovi): MIT — navedena licenca vrijedi SAMO za taj dio. three.js r128: MIT.
- **Dijelovi trećih strana**: tehnička skica pripisana prof. C.T. / RUFOR, slika `VP1972_og_image.png` i svaki drugi materijal trećih strana pripadaju svojim nositeljima (prava nisu navedena); licenca MIT ne obuhvaća ih.
- **Izvori**: repozitorij sadrži samo skicu C.T./RUFOR i autorov izvorni materijal, citirane na stranici; bibliografija je u izradi.
- **Ispravak / povlačenje**: ako ste nositelj prava ili spomenuta osoba i želite ispravak ili povlačenje, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.
- Napomena je vidljiva u aplikaciji (podnožje izbornika, ploča „Prava i navođenje autorstva“ u Model3D, gumb „Prava“ u Interior3D).

## Anonimizacija imena stvarnih osoba (2026-10-27, 2.1.0)

Sva imena stvarnih osoba zamijenjena su **inicijalima**, dosljedno na sve tri stranice (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), na svih 8 jezika, u ovom README-u i njegovim prijevodima. Pravilo: *ime + prezime* -> inicijal svakog dijela imena, s točkama: istražitelji rekonstrukcije pojavljuju se kao **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; policajac naveden u usporedbi sa Socorrom (1964.) kao **L.Z.**. Mjesta, organizacije (RUFOR, ASFAN) i autorovo vlastito ime nisu promijenjeni; ništa drugo nije uklonjeno, a značenje teksta je sačuvano. Upozorenje pri ulasku zadržano je i prilagođeno („imena su anonimizirana“), i dalje navodeći da pripisane izjave nisu neovisno provjerene.

- **Git povijest i dalje sadrži staru verziju** (commitovi prije 2.1.0, PR #2 i njegov opis, objavljena predmemorija GitHub Pages). Hoće li se povijest prepisati (na primjer pomoću `git filter-repo`) odluka je autora; ovo ažuriranje to ne radi.
- Snimke zaslona i `VP1972_og_image.png` provjereni su na čitljiva imena (vidi CHANGELOG).
- Test `tests/anonimizare.test.mjs`: nijedno pojavljivanje izvornih imena ni u jednoj tekstualnoj datoteci; pohranjuje samo SHA-256 hasheve normaliziranih tokena prezimena, a ne sama imena.

## Licenca
MIT za autorov kod, prema zaglavljima; three.js je MIT (napomena je zadržana u datotekama). Vidi `LICENSE`.

Revizija: 10. listopada 2026. (3. krug: prava i navođenje autorstva)

## Povijest / Popis promjena

- 1.3.8 — 2026-10-23: dvije 3D stranice sada deklariraju ikonu aplikacije (nema više implicitnog zahtjeva za `/favicon.ico` pri posluživanju preko http-a); na zaslonima osjetljivima na dodir (`pointer: coarse`) birači jezika i gumbi 3D stranica imaju dodirnu površinu od 44 px.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: ključ jezika sada je `valeaplopului1972.lang` (dijeli ga `index.html` i dvije 3D stranice), a postavke pristupačnosti pohranjuju se pod `valeaplopului1972.a11y`; stari ključevi (`vp1972_lang`, `vp1972_a11y_v1`) automatski se migriraju pri pokretanju (i nakon uvoza stare sigurnosne kopije .fff.json). 3D stranice čitaju i stari ključ kao zamjenski dok ga glavna stranica ne migrira.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dodirne površine i minimalna veličina teksta
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.
- 1.3.3 — 2026-10-22: Trajna oznaka „SPEKULATIVNA REKONSTRUKCIJA“ preko 3D scena (vanjske i unutarnje), prevedena na 8 jezika; tekst od najmanje 12 px na mobitelima.

- 1.3.2 — 2026-10-22: Paralelne engleske rečenice u rumunjskim upozorenjima uklonjene su (svaki jezik sada prikazuje samo vlastiti tekst); meta opis i opis ploče fff-kit prate jezik sučelja.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` i `ValeaPlopului_Model3D_Tehnic.html` sada su dostupni na 8 jezika (birač; isti ključ `valeaplopului1972.lang` kao `index.html`, pa se jezik dijeli među stranicama); „pros. 1972.“ → „1972.“ (usklađeno s TerRa); „Poșești“ u zaglavlju Model3D; ispravci tipfelera; test `tests/i18n.test.mjs`. Tekst o Valea Plopului usklađen je između ove aplikacije i TerRa.
- 1.2.0 — 2026-10-18: Poveznica iz izbornika na prijavljenu lokaciju na karti TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Sigurnosna kopija podataka i označavanje (fff-kit).
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija; u podnožju početnog izbornika).
- **Ispravljen kontrast (nedostatak koji su otkrili ocjenjivači, reproduciran našim vlastitim mjerenjem kontrasta):** mali prigušeni tekstovi u izborniku, pločama podataka/analize i savjeti u sceni imali su omjer kontrasta između ~1,7:1 i 3,6:1 na tamnoj pozadini (axe-core ih nije označio). Boje teksta posvijetljene su na ≥ 4,5:1 u `index.html`, `ValeaPlopului_Model3D_Tehnic.html` i `ValeaPlopului_Interior3D.html`, uz zadržavanje hladne palete; tekst i činjenice nisu mijenjani. CSP hashevi su ponovno izračunati; `screenshot.png` je ponovno generiran.
- **Postotci teorija:** ispod četiri teorije sada je napomena (RO + EN) koja kaže da su postotci autorove procjene usklađenosti svake hipoteze s tragovima, a ne izračunate vjerojatnosti, da se hipoteze međusobno ne isključuju (ne zbrajaju se u 100 %) te da metodologija i izvori nisu objavljeni. Brojke nisu mijenjane.
- Formulacija u izborniku i u metapodacima („prvo posvjedočeno i stručno ocijenjeno slijetanje UAP-a“) preformulirana je u „prijavljeno slijetanje UAP-a … u autorovu izvornom materijalu predstavljeno kao posvjedočeno i stručno ocijenjeno — neovisno nije provjereno“, u skladu s napomenom o fikciji/spekulaciji (sadržaj o imenovanim osobama i pravima nije mijenjan).
- Blok potpore više ne prekriva traku pogleda u sceni; na tri stranice sadržaj je u `<main>`, naslovi su u ispravnom redoslijedu, kontrole (birači, klizači) imaju oznake; axe-core = 0 povreda pri 1280 i 360 px, u izborniku, vanjskoj sceni, unutrašnjosti i otvorenim pločama.
- 75 umetnutih rukovatelja (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 u `index.html`, 19 u Model3D, 4 u Interior3D) zamijenjeno je atributima `data-*` vezanima izravno uz elemente putem eksplicitne tablice funkcija (bez `eval`/`Function`; argumenti su JSON literali). Paritet je automatski provjeren na izvornoj i novoj verziji: isti pozivi, argumenti, `currentTarget`, `preventDefault` za klik, Enter, razmaknicu, strelice, input i change na svim elementima. CSP sada koristi hasheve za dvije skripte u svakoj stranici, bez `'unsafe-inline'` za skripte.
- Ploča pristupačnosti: odabiri se pamte između posjeta (localStorage); izričit odabir ima prednost pred sustavnim postavkama.
- `ValeaPlopului_Model3D_Tehnic.html`: „Sinteza javnih podataka“ ostaje datirana 10. lipnja 2026., s napomenom „ažurirano 11. listopada 2026.“.
