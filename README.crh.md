# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit; hakiykiy şahıslarnıñ adları añonimleştirildi (baş arifler) · **Oflayn:** tam (ağ talapları yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — ekran körünişi](screenshot.en.png)

> **Hayal / tahmin.** Haber berilgen bir UAP vakasınıñ (Valea Plopului, Prahova, 1972) izaatlayıcı 3B yañıdan canlandırması. İlmiy isbat teşkil etmey. Nesneniñ içi tasavur etilgendir; "nazariyelerge" qoşulğan yüzdeler müellifniñ tahminleridir, olarnıñ neşir etilgen usulı yoq. Saifedeki da'valar ("añlatılamağan vaqa" dail) bu yerde musteqil suretle tekşerilmedi.

3B tasvirli üç HTML saifesi (three.js r128, yerli olaraq qoşulğan, MIT lisenziyası):
- `index.html` — menyu, dosye (tehnik malümat, tahlil ve nazariyeler), simulyatsiyalı tış saane, keşf etilebilir iç mekân, yol kösterüvli turlar, video ihracı;
- `ValeaPlopului_Model3D_Tehnic.html` — 1:1 masştablı tehnik tış model (8 til);
- `ValeaPlopului_Interior3D.html` — keşf etilebilir iç mekân (tahminiy yañıdan canlandırma) (8 til).

## Qullanuv
`index.html` dosyasını WebGL destekleycek brauzerde (masaüstü yaki mobil) açıñız. İdare: `H` yardım, `T` yol kösterüvli tur, `SPACE` simulyatsiya; erişilebilirlik paneli azaltılğan areket, yüksek kontrast ve büyük metin teklif etedir.

## Menbalar ve çekler
- Tış ölçüler, saifege köre, Prof. C.T. / RUFOR'ğa atfedilgen tehnik eskizden alınğandır; añılğan tedqiqatçılar C.T., I.H. ve J.C.'dir. Ilovede bibliyografiya yoq, eskiz ile tasvirlerniñ aqları körsetilmegen.
- "Mukayese etilebilir" vaqalar (Valensole, Trans-en-Provence, Socorro) menba körsetmeden qısqa añlatılğandır.
- Saife ASFAN-România / Enciclopedia FAN markasını taşıy.
- Hakiykiy adlı şahıslar (C.T., I.H., J.C., D.D.F.): saifedeki atıflar ve ölçüvler müellifniñ menba materialından alınğandır ve **musteqil suretle tekşerilmegendir**; "musteqil suretle tekşerilmedi" notası üç saifede olarnıñ adlarınıñ yanında tura (mezmun degiştirilmedi). "ASFAN netice"si musteqil ilmiy müessisenikî degil, müellifniñ/ASFAN'nıñ neticesidir.
- Valea Plopului metni bu ilove ile [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului) arasında uyğunlaştırıldı: ekisinde de vaqa atıf ile berilgendir ("keltirilgen menbalarda ilk tasdiqlanğan ve ekspertler tarafından baalanğan vaqa olaraq berilgen") ve **musteqil suretle tekşerilmegendir**; vaqa munaqaşalı qala.

## Malümat ve hususiyet
Ağ talapları yoq (`connect-src 'self'` ile CSP, tekşerildi: yüklenüvde 0 tış talap). Skriptlerge yalıñız haş boyunca izin berile (`script-src 'self' 'sha256-…' blob:`, `'unsafe-inline'` olmadan): üç saifede artıq `on*=` atributları yoq. `index.html` ichinde erişilebilirlik panelinıñ parametrleri (azaltılğan areket, kontrast, metin ölçüsi, performans rejimi) yerli olaraq `localStorage` ichinde saqlana (açar `valeaplopului1972.a11y`, yalıñız bu dört qıymet, ve til intihabı, açar `valeaplopului1972.lang`; hiç bir şey yiberilmey). Şriftler ve three.js qoşulğandır. Könüllü destek bağlantıları yalıñız basqanda açıla. Video ihracı brauzerde yerli olaraq yapıla; paylaşuv, bar ise, `navigator.share` qullana.

## Aqlar ve atıf
**Ammaviy menbalardan yañıdan canlandırma, musteqil suretle tekşerilmegen; añılğan şahısnıñ razılığı olmadan yapılğan** (C.T., I.H., J.C., D.D.F.).

- **Müellifniñ kısmı** (kod, 3B modeller, asıl metinler): MIT — ilân etilgen lisenziya YALIÑIZ bu kısımğa şamil. three.js r128: MIT.
- **Üçünci taraf kısımları**: Prof. C.T. / RUFOR'ğa atfedilgen tehnik eskiz, `VP1972_og_image.png` tasviri ve diger er türlü üçünci taraf materialı olarnıñ saiplerine aittir (aqlar körsetilmegen); MIT lisenziyası olarnı qapsamay.
- **Menbalar**: repozitoriyde yalıñız C.T./RUFOR eskizi ve saifede keltirilgen müellifniñ menba materialı bar; bibliyografiya azırlana.
- **Tüzetüv / keri alınuv**: eger siz aq saibi yaki añılğan şahıs olsañız ve tüzetüv yaki keri alınuv isteseñiz, alexio@trom.tf adresine yazıñız; 7 kün içinde cevap bereriz.
- Nota ilovede körüne (menyu alt qısmı, Model3D'deki "Aqlar ve atıf" paneli, Interior3D'deki "Aqlar" tüymesi).

## Hakiykiy şahıslarnıñ adlarınıñ añonimleştirilüvi (2026-10-27, 2.1.0)

Hakiykiy şahıslarnıñ bütün adları üç saifede (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), 8 tilniñ episinde, bu README'de ve onıñ tercümelerinde tutarlı suretle **baş arifler** ile almaştırıldı. Qaide: *ad + soyad* -> er ad parçasınıñ baş arifi, noqtalar ile: yañıdan canlandırmanıñ tedqiqatçıları **C.T.**, **I.H.**, **J.C.**, **D.D.F.** olaraq; Socorro (1964) mukayesesinde añılğan polis memuri **L.Z.** olaraq körüne. Yerler, teşkilâtlar (RUFOR, ASFAN) ve müellifniñ öz adı degiştirilmedi; başqa hiç bir şey çıqarılmadı ve metinniñ manası saqlandı. Kirişte körsetilgen ihtar saqlandı ve uyğunlaştırıldı ("adlar añonimleştirildi"), atfedilgen beyanatlarnıñ musteqil suretle tekşerilmegenini yine de bildire.

- **Git tarihı alâ da eski versiyanı saqlay** (2.1.0'dan evelki commit'ler, PR #2 ve onıñ tasviri, neşir etilgen GitHub Pages keşi). Tarihnı yañıdan yazmaq-yazmamaq (meselâ `git filter-repo` ile) müellifniñ qararıdır; bu yañartuv onı yapmay.
- Ekran körünişleri ve `VP1972_og_image.png` oqulğan adlar içün tekşerildi (CHANGELOG'qa baqıñız).
- `tests/anonimizare.test.mjs` sınavı: er hanki metin dosyasında asıl adlarnıñ hiç bir kelüvi yoq; adlarnıñ özünü degil, yalıñız normalleştirilgen soyad belgilerniñ SHA-256 haşlerini saqlay.

## Lisenziya
Müellifniñ kodu içün MIT, başlıqlarğa köre; three.js MIT'tir (nota dosyalarda saqlandı). `LICENSE`'ke baqıñız.

Denetleme: 2026-10-10 (3-nci tur: aqlar ve atıf)

## Tarih / Deñişiklikler jurnalı

- 1.3.8 — 2026-10-23: eki 3B saife endi ilove işaretçigini ilân ete (http üzerinden hızmet etilgende zımnî `/favicon.ico` talabı yoq); temas ekranlarında (`pointer: coarse`) til intihapçıları ve 3B saifelerniñ tüymeleri 44 px temas maqsadına saip.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: til açarı endi `valeaplopului1972.lang` (`index.html` ve eki 3B saife içün ortaq) ve erişilebilirlik tercihleri `valeaplopului1972.a11y` altında saqlana; eski açarlar (`vp1972_lang`, `vp1972_a11y_v1`) başlanğıçta özbaşına köçürile (eski .fff.json yedegi ithal etilgennen soñ da). 3B saifeler baş saife köçürgenge qadar eski açarnı da yedek olaraq oqula.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: temas maqsadları ve eñ az metin ölçüsi
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 tekrarlama, clickjacking'ge qarşı qorçalav.
- 1.3.3 — 2026-10-22: 3B saanelerniñ (tış ve iç) üstünde daimiy "TAHMİNİY YAÑIDAN CANLANDIRMA" yarlığı, 8 tilge tercüme etilgen; mobilde eñ az 12 px metin.

- 1.3.2 — 2026-10-22: Romen tilindeki ihtarlardaki paralel İngiliz cümleleri çıqarıldı (er til endi yalıñız öz metinini kösterey); meta tasviri ve fff-kit panel tasviri interfeys tilini ketsin.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` ve `ValeaPlopului_Model3D_Tehnic.html` endi 8 tilde mevcut (intihapçı; `index.html` ile aynı `valeaplopului1972.lang` açarı, şuña köre til saifeler arasında ortaq); "Dec. 1972" → "1972" (TerRa ile uyğunlaştırıldı); Model3D başlığında "Poșești"; yañlışlıq tüzetüvleri; `tests/i18n.test.mjs` sınavı. Valea Plopului metni bu ilove ile TerRa arasında uyğunlaştırıldı.
- 1.2.0 — 2026-10-18: Menyuda TerRa haritasındaki haber berilgen yerge bağlantı (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Malümat yedeklemesi ve yarlıqlama (fff-kit).
- 1.0.0 — 2026-10-12: versiya ve soñki yañartuv tarihı ilovede kösterile (ilk nomeralı versiya; başlanğıç menyusınıñ alt qısmında).
- **Kontrast tüzetildi (qıymetlendirüvçiler tarafından tapılğan, öz kontrast ölçüvimiz ile tekrarlanğan qusur):** menyudaki, malümat/tahlil panellerindeki küçük soluq metinler ve saanedeki işaretler qaranğı fonda takriben 1,7:1 ile 3,6:1 arasında kontrast nisbetine saip edi (axe-core olarnı işaretlememişti). Metin renkleri `index.html`, `ValeaPlopului_Model3D_Tehnic.html` ve `ValeaPlopului_Interior3D.html` ichinde soñuq tonlu palitra saqlanıp ≥ 4,5:1 nisbetine qadar açıldı; metin ve fakt'lar degiştirilmedi. CSP haşleri yañıdan esaplandı; `screenshot.png` yañıdan yaratıldı.
- **Nazariye yüzdeleri:** dört nazariyeniñ altında endi (RO + EN) bir nota bar: yüzdeler er farazniñ izlerge ne qadar uyğun olğanına dair müellifniñ tahminleridir, esaplanğan ihtimallik degil; farazlar bir-birini inkâr etmey (yığımları %100 etmey) ve usul ile menbalar neşir etilmegen. Rakamlar degiştirilmedi.
- Menyudaki ve metamalümattaki ifade ("ilk tasdiqlanğan ve ekspertler tarafından baalanğan UAP inişi"), hayal/tahmin notasına uyğun olaraq "haber berilgen UAP inişi … müellifniñ menba materialında tasdiqlanğan ve ekspertler tarafından baalanğan olaraq berilgen — musteqil suretle tekşerilmegen" şeklinde yañıdan ifade etildi (añılğan şahıslar ve aqlar haqqındaki mezmun degiştirilmedi).
- Destek bloku endi saanedeki körünüv çubuğını örtmey; üç saifede mezmun `<main>` ichinde, başlıqlar doğru sıradadır, idare elementlerinde (intihapçılar, sürgüçler) yarlıqlar bar; axe-core = 1280 ve 360 px'te menyuda, tış saanede, iç mekânda ve açılğan panellerde 0 ihlâl.
- 75 satır ichi işleyici (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: `index.html` ichinde 52, Model3D'de 19, Interior3D'de 4) açıq bir funksiya cedveli vastasınen doğrudan elementlerge bağlanğan `data-*` atributları ile almaştırıldı (`eval`/`Function` yoq; argumentler JSON literallerdir). Paritet asıl ve yañı versiyada özbaşına tekşerildi: bütün elementlerde click, Enter, Space, oqlar, input ve change içün aynı çağırımlar, argumentler, `currentTarget`, `preventDefault`. CSP endi er saifedeki eki skript içün haşler qullana, skriptler içün `'unsafe-inline'` yoq.
- Erişilebilirlik paneli: intihaplar ziyaretler arasında saqlana (localStorage); açıq bir intihap sistem tercihlerinden evel keler.
- `ValeaPlopului_Model3D_Tehnic.html`: "Ammaviy malümat sintezi" 10 iyun 2026 tarihli qala, "11 oktyabr 2026 yañartıldı" notası ile.
