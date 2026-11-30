# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilny; imiona i nazwiska prawdziwych osób zanonimizowane (inicjały) · **Offline:** w pełni (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Na żywo / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — zrzut ekranu](screenshot.en.png)

> **Fikcja / spekulacja.** Ilustracyjna rekonstrukcja 3D zgłoszonego przypadku UAP (Valea Plopului, Prahova, 1972). Nie stanowi dowodu naukowego. Wnętrze obiektu jest wyobrażone; procenty przypisane „teoriom” są szacunkami autora, bez opublikowanej metodologii. Twierdzenia na stronie (w tym „przypadek niewyjaśniony”) nie zostały tu niezależnie zweryfikowane.

Trzy strony HTML z renderowaniem 3D (three.js r128, dołączony lokalnie, licencja MIT):
- `index.html` — menu, dossier (dane techniczne, analiza i teorie), scena zewnętrzna z symulacją, wnętrze do eksploracji, wycieczki z przewodnikiem, eksport wideo;
- `ValeaPlopului_Model3D_Tehnic.html` — techniczny model zewnętrzny w skali 1:1 (8 języków);
- `ValeaPlopului_Interior3D.html` — wnętrze do eksploracji (rekonstrukcja spekulatywna) (8 języków).

## Użycie
Otwórz `index.html` w przeglądarce obsługującej WebGL (komputer lub telefon). Sterowanie: `H` pomoc, `T` wycieczka z przewodnikiem, `SPACE` symulacja; panel dostępności oferuje ograniczenie ruchu, wysoki kontrast i większy tekst.

## Źródła i ograniczenia
- Wymiary zewnętrzne pochodzą, według strony, z rysunku technicznego przypisywanego prof. C.T. / RUFOR; wymienieni badacze to C.T., I.H. i J.C. W aplikacji nie ma bibliografii, a prawa do rysunku i obrazów nie zostały określone.
- „Porównywalne” przypadki (Valensole, Trans-en-Provence, Socorro) są streszczone bez odniesień do źródeł.
- Strona nosi markę ASFAN-România / Enciclopedia FAN.
- Prawdziwe osoby wymienione z imienia i nazwiska (C.T., I.H., J.C., D.D.F.): przypisania i pomiary na stronie są odtworzone z materiałów źródłowych autora i **nie zostały niezależnie zweryfikowane**; adnotacja „niezależnie niezweryfikowane” pojawia się obok ich nazwisk na trzech stronach (treść nie została przepisana). „Wniosek ASFAN” jest wnioskiem autora/ASFAN, a nie niezależnej instytucji naukowej.
- Tekst o Valea Plopului jest ujednolicony między tą aplikacją a [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului): w obu przypadek jest przedstawiony jako przypisywany („przedstawiony w cytowanych źródłach jako pierwszy poświadczony i oceniony przez ekspertów przypadek”) i **niezależnie niezweryfikowany**; przypadek pozostaje sporny.

## Dane i prywatność
Brak żądań sieciowych (CSP z `connect-src 'self'`, zweryfikowano: 0 zewnętrznych żądań przy ładowaniu). Skrypty są dozwolone wyłącznie przez hash (`script-src 'self' 'sha256-…' blob:`, bez `'unsafe-inline'`): na trzech stronach nie ma już atrybutów `on*=`. W `index.html` opcje panelu dostępności (ograniczenie ruchu, kontrast, rozmiar tekstu, tryb wydajności) są przechowywane lokalnie w `localStorage` (klucz `valeaplopului1972.a11y`, tylko te cztery wartości, plus wybór języka, klucz `valeaplopului1972.lang`; nic nie jest wysyłane). Czcionki i three.js są dołączone. Linki do dobrowolnego wsparcia otwierają się dopiero po kliknięciu. Eksport wideo odbywa się lokalnie w przeglądarce; udostępnianie używa `navigator.share`, jeśli jest dostępne.

## Prawa i uznanie autorstwa
**Rekonstrukcja z źródeł publicznych, niezależnie niezweryfikowana; wykonana bez zgody wymienionych osób** (C.T., I.H., J.C., D.D.F.).

- **Część autora** (kod, modele 3D, teksty oryginalne): MIT — zadeklarowana licencja dotyczy WYŁĄCZNIE tej części. three.js r128: MIT.
- **Części stron trzecich**: rysunek techniczny przypisywany prof. C.T. / RUFOR, obraz `VP1972_og_image.png` i wszelkie inne materiały stron trzecich należą do ich właścicieli (prawa nieokreślone); licencja MIT ich nie obejmuje.
- **Źródła**: repozytorium zawiera tylko rysunek C.T./RUFOR i materiały źródłowe autora, cytowane na stronie; bibliografia w opracowaniu.
- **Sprostowanie / wycofanie**: jeśli jesteś właścicielem praw lub osobą wymienioną i chcesz sprostowania lub wycofania, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.
- Informacja jest widoczna w aplikacji (stopka menu, panel „Prawa i uznanie autorstwa” w Model3D, przycisk „Prawa” w Interior3D).

## Anonimizacja imion i nazwisk prawdziwych osób (2026-10-27, 2.1.0)

Wszystkie imiona i nazwiska prawdziwych osób zastąpiono **inicjałami**, konsekwentnie na wszystkich trzech stronach (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), we wszystkich 8 językach, w tym README i jego tłumaczeniach. Reguła: *imię + nazwisko* -> inicjał każdego członu nazwy, z kropkami: badacze rekonstrukcji występują jako **C.T.**, **I.H.**, **J.C.**, **D.D.F.**; policjant cytowany w porównaniu z Socorro (1964) jako **L.Z.**. Miejsca, organizacje (RUFOR, ASFAN) i nazwisko samego autora pozostają bez zmian; nic innego nie zostało usunięte, a sens tekstu zachowano. Ostrzeżenie przy wejściu zachowano i dostosowano („nazwiska zostały zanonimizowane”), nadal stwierdzając, że przypisywane wypowiedzi nie są niezależnie zweryfikowane.

- **Historia Gita nadal zawiera starą wersję** (commity sprzed 2.1.0, PR #2 i jego opis, opublikowana pamięć podręczna GitHub Pages). To, czy przepisać historię (na przykład za pomocą `git filter-repo`), jest decyzją autora; ta aktualizacja tego nie robi.
- Zrzuty ekranu i `VP1972_og_image.png` sprawdzono pod kątem czytelnych nazwisk (zob. CHANGELOG).
- Test `tests/anonimizare.test.mjs`: brak występowania oryginalnych nazwisk w jakimkolwiek pliku tekstowym; przechowuje tylko hasze SHA-256 znormalizowanych tokenów nazwisk, a nie same nazwiska.

## Licencja
MIT dla kodu autora, zgodnie z nagłówkami; three.js jest na licencji MIT (adnotacja zachowana w plikach). Zob. `LICENSE`.

Audyt: 10 października 2026 (runda 3: prawa i uznanie autorstwa)

## Historia / Dziennik zmian

- 1.3.8 — 2026-10-23: dwie strony 3D deklarują teraz ikonę aplikacji (koniec z niejawnym żądaniem `/favicon.ico` przy serwowaniu przez http); na ekranach dotykowych (`pointer: coarse`) selektory języka i przyciski stron 3D mają obszar dotyku 44 px.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: klucz języka to teraz `valeaplopului1972.lang` (wspólny dla `index.html` i dwóch stron 3D), a preferencje dostępności są zapisywane pod `valeaplopului1972.a11y`; stare klucze (`vp1972_lang`, `vp1972_a11y_v1`) są automatycznie migrowane przy uruchomieniu (także po zaimportowaniu starej kopii zapasowej .fff.json). Strony 3D odczytują też stary klucz jako rezerwowy, dopóki strona główna go nie zmigruje.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
- 1.3.3 — 2026-10-22: Stała etykieta „REKONSTRUKCJA SPEKULATYWNA” nad scenami 3D (zewnętrzną i wewnętrzną), przetłumaczona na 8 języków; tekst co najmniej 12 px na telefonach.

- 1.3.2 — 2026-10-22: Równoległe angielskie zdania w rumuńskich zastrzeżeniach zostały usunięte (każdy język pokazuje teraz tylko własny tekst); opis meta i opis panelu fff-kit podążają za językiem interfejsu.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` i `ValeaPlopului_Model3D_Tehnic.html` są teraz dostępne w 8 językach (selektor; ten sam klucz `valeaplopului1972.lang` co `index.html`, więc język jest wspólny dla stron); „gru. 1972” → „1972” (ujednolicone z TerRa); „Poșești” w nagłówku Model3D; poprawki literówek; test `tests/i18n.test.mjs`. Tekst o Valea Plopului jest ujednolicony między tą aplikacją a TerRa.
- 1.2.0 — 2026-10-18: Link z menu do zgłoszonej lokalizacji na mapie TerRa (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Kopia zapasowa danych i etykietowanie (fff-kit).
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; w stopce menu startowego).
- **Poprawiono kontrast (wada wykryta przez oceniających, odtworzona własnym pomiarem kontrastu):** małe przyciemnione teksty w menu, panelach danych/analizy i podpowiedzi w scenie miały współczynnik kontrastu od ~1,7:1 do 3,6:1 na ciemnym tle (axe-core ich nie oznaczył). Kolory tekstu rozjaśniono do ≥ 4,5:1 w `index.html`, `ValeaPlopului_Model3D_Tehnic.html` i `ValeaPlopului_Interior3D.html`, zachowując chłodną paletę; tekst i fakty nie zostały zmienione. Hasze CSP przeliczono; `screenshot.png` wygenerowano ponownie.
- **Procenty teorii:** pod czterema teoriami znajduje się teraz adnotacja (RO + EN) stwierdzająca, że procenty są szacunkami autora co do zgodności każdej hipotezy ze śladami, a nie obliczonymi prawdopodobieństwami, że hipotezy nie wykluczają się wzajemnie (nie sumują się do 100 %) oraz że metodologia i źródła nie zostały opublikowane. Liczby nie zostały zmienione.
- Sformułowanie w menu i w metadanych („pierwsze poświadczone i oszacowane przez ekspertów lądowanie UAP”) zostało przeformułowane na „zgłoszone lądowanie UAP … przedstawione w materiałach źródłowych autora jako poświadczone i ocenione przez ekspertów — niezależnie niezweryfikowane”, zgodnie z adnotacją o fikcji/spekulacji (treść dotycząca osób wymienionych z nazwiska i praw nie została zmieniona).
- Blok wsparcia nie zasłania już paska widoków w scenie; na trzech stronach treść znajduje się w `<main>`, nagłówki są w prawidłowej kolejności, kontrolki (selektory, suwaki) mają etykiety; axe-core = 0 naruszeń przy 1280 i 360 px, w menu, scenie zewnętrznej, wnętrzu i otwartych panelach.
- 75 wbudowanych obsług zdarzeń (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: 52 w `index.html`, 19 w Model3D, 4 w Interior3D) zastąpiono atrybutami `data-*` powiązanymi bezpośrednio z elementami za pomocą jawnej tabeli funkcji (bez `eval`/`Function`; argumenty są literałami JSON). Zgodność zweryfikowano automatycznie na wersji oryginalnej i nowej: te same wywołania, argumenty, `currentTarget`, `preventDefault` dla kliknięcia, Enter, spacji, strzałek, input i change na wszystkich elementach. CSP używa teraz haszy dla dwóch skryptów na każdej stronie, bez `'unsafe-inline'` dla skryptów.
- Panel dostępności: wybory są zapamiętywane między wizytami (localStorage); jawny wybór ma pierwszeństwo przed preferencjami systemowymi.
- `ValeaPlopului_Model3D_Tehnic.html`: „Synteza danych publicznych” pozostaje datowana na 10 czerwca 2026, z adnotacją „zaktualizowano 11 października 2026”.
