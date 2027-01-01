# Valea Plopului 1972 · UAP Explorer

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; gerçek kişilerin adları anonimleştirildi (baş harfler) · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/ValeaPlopului1972/

![ValeaPlopului1972 — ekran görüntüsü](screenshot.en.png)

> **Kurgu / spekülasyon.** Bildirilen bir UAP olayının (Valea Plopului, Prahova, 1972) açıklayıcı 3B yeniden canlandırması. Bilimsel kanıt oluşturmaz. Nesnenin iç kısmı hayal ürünüdür; "teorilere" eklenen yüzdeler yazarın tahminleridir ve yayımlanmış bir yöntemi yoktur. Sayfadaki iddialar ("açıklanamayan olay" dahil) burada bağımsız olarak doğrulanmamıştır.

3B görselleştirmeli üç HTML sayfası (three.js r128, yerel olarak dahil, MIT lisansı):
- `index.html` — menü, dosya (teknik veriler, analiz ve teoriler), simülasyonlu dış sahne, keşfedilebilir iç mekân, rehberli turlar, video dışa aktarma;
- `ValeaPlopului_Model3D_Tehnic.html` — 1:1 ölçekli teknik dış model (8 dil);
- `ValeaPlopului_Interior3D.html` — keşfedilebilir iç mekân (spekülatif yeniden canlandırma) (8 dil).

## Kullanım
`index.html` dosyasını WebGL destekleyen bir tarayıcıda (masaüstü veya mobil) açın. Kontroller: `H` yardım, `T` rehberli tur, `SPACE` simülasyon; erişilebilirlik paneli azaltılmış hareket, yüksek karşıtlık ve daha büyük metin sunar.

## Kaynaklar ve sınırlamalar
- Dış ölçüler, sayfaya göre, Prof. C.T. / RUFOR'a atfedilen teknik krokiden gelmektedir; adı geçen araştırmacılar C.T., I.H. ve J.C.'dir. Uygulamada kaynakça yoktur ve kroki ile görsellerin hakları belirtilmemiştir.
- "Karşılaştırılabilir" olaylar (Valensole, Trans-en-Provence, Socorro) kaynak göstermeden özetlenmiştir.
- Sayfa ASFAN-România / Enciclopedia FAN markasını taşır.
- Gerçek adlı kişiler (C.T., I.H., J.C., D.D.F.): sayfadaki atıflar ve ölçümler yazarın kaynak materyalinden aktarılmıştır ve **bağımsız olarak doğrulanmamıştır**; "bağımsız olarak doğrulanmadı" notu üç sayfada adlarının yanında yer alır (içerik yeniden yazılmadı). "ASFAN sonucu", bağımsız bir bilimsel kurumun değil, yazarın/ASFAN'ın sonucudur.
- Valea Plopului metni bu uygulama ile [TerRa](https://chiuta.github.io/TerRa/#v=2d&ufo=valea-plopului&from=valeaplopului) arasında uyumlu hâle getirilmiştir: her ikisinde de olay atıfla sunulur ("anılan kaynaklarda ilk kanıtlanmış ve uzmanlarca değerlendirilmiş olay olarak sunulmuştur") ve **bağımsız olarak doğrulanmamıştır**; olay tartışmalı kalmaktadır.

## Veri ve gizlilik
Ağ isteği yoktur (`connect-src 'self'` içeren CSP, doğrulandı: yüklemede 0 harici istek). Betiklere yalnızca karma ile izin verilir (`script-src 'self' 'sha256-…' blob:`, `'unsafe-inline'` olmadan): üç sayfada artık `on*=` öznitelikleri yoktur. `index.html` içinde erişilebilirlik panelinin seçenekleri (azaltılmış hareket, karşıtlık, metin boyutu, performans modu) yerel olarak `localStorage` içinde tutulur (anahtar `valeaplopului1972.a11y`, yalnızca bu dört değer, ayrıca dil seçimi, anahtar `valeaplopului1972.lang`; hiçbir şey gönderilmez). Yazı tipleri ve three.js dahildir. Gönüllü destek bağlantıları yalnızca tıklandığında açılır. Video dışa aktarma tarayıcıda yerel olarak yapılır; paylaşım, varsa `navigator.share` kullanır.

## Haklar ve atıf
**Kamuya açık kaynaklardan yeniden canlandırma, bağımsız olarak doğrulanmamıştır; adı geçen kişilerin rızası olmadan yapılmıştır** (C.T., I.H., J.C., D.D.F.).

- **Yazarın payı** (kod, 3B modeller, özgün metinler): MIT — beyan edilen lisans YALNIZCA bu kısım için geçerlidir. three.js r128: MIT.
- **Üçüncü taraf kısımlar**: Prof. C.T. / RUFOR'a atfedilen teknik kroki, `VP1972_og_image.png` görseli ve diğer tüm üçüncü taraf materyalleri sahiplerine aittir (haklar belirtilmemiştir); MIT lisansı bunları kapsamaz.
- **Kaynaklar**: depo yalnızca C.T./RUFOR krokisini ve sayfada alıntılanan yazarın kaynak materyalini içerir; kaynakça hazırlanmaktadır.
- **Düzeltme / geri çekme**: bir hak sahibiyseniz veya adı geçen bir kişiyseniz ve düzeltme ya da geri çekme istiyorsanız alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.
- Not uygulamada görünür (menü alt bilgisi, Model3D'deki "Haklar ve atıf" paneli, Interior3D'deki "Haklar" düğmesi).

## Gerçek kişi adlarının anonimleştirilmesi (2026-10-27, 2.1.0)

Gerçek kişilerin tüm adları, üç sayfada (`index.html`, `ValeaPlopului_Model3D_Tehnic.html`, `ValeaPlopului_Interior3D.html`), 8 dilin hepsinde, bu README'de ve çevirilerinde tutarlı biçimde **baş harflerle** değiştirildi. Kural: *ad + soyad* -> her ad parçasının baş harfi, noktalarla: yeniden canlandırmanın araştırmacıları **C.T.**, **I.H.**, **J.C.**, **D.D.F.** olarak; Socorro (1964) karşılaştırmasında anılan polis memuru **L.Z.** olarak görünür. Yerler, kuruluşlar (RUFOR, ASFAN) ve yazarın kendi adı değiştirilmedi; başka hiçbir şey çıkarılmadı ve metnin anlamı korundu. Giriş uyarısı korundu ve uyarlandı ("adlar anonimleştirildi"), atfedilen ifadelerin bağımsız olarak doğrulanmadığını yine belirtmektedir.

- **Git geçmişi hâlâ eski sürümü içerir** (2.1.0 öncesi commit'ler, PR #2 ve açıklaması, yayımlanmış GitHub Pages önbelleği). Geçmişin yeniden yazılıp yazılmayacağı (örneğin `git filter-repo` ile) yazarın kararıdır; bu güncelleme bunu yapmaz.
- Ekran görüntüleri ve `VP1972_og_image.png` okunabilir adlar bakımından kontrol edildi (bkz. CHANGELOG).
- `tests/anonimizare.test.mjs` testi: hiçbir metin dosyasında özgün adların hiçbir geçişi yoktur; adların kendisini değil, yalnızca normalleştirilmiş soyad belirteçlerinin SHA-256 karmalarını saklar.

## Lisans
Yazarın kodu için MIT, başlıklara göre; three.js MIT'dir (not dosyalarda korunmuştur). Bkz. `LICENSE`.

Denetim: 2026-10-10 (3. tur: haklar ve atıf)

## Geçmiş / Değişiklik günlüğü

- 1.3.8 — 2026-10-23: iki 3B sayfa artık uygulama simgesini bildiriyor (http üzerinden sunulduğunda örtük `/favicon.ico` isteği yok); dokunmatik ekranlarda (`pointer: coarse`) dil seçicileri ve 3B sayfaların düğmeleri 44 px dokunma hedefine sahiptir.
- 1.3.7 — 2026-10-23: fff-kit 1.2.0: dil anahtarı artık `valeaplopului1972.lang` (`index.html` ve iki 3B sayfa tarafından paylaşılır) ve erişilebilirlik tercihleri `valeaplopului1972.a11y` altında saklanır; eski anahtarlar (`vp1972_lang`, `vp1972_a11y_v1`) başlangıçta otomatik olarak taşınır (eski bir .fff.json yedeği içe aktarıldıktan sonra da). 3B sayfalar, ana sayfa taşıyana kadar eski anahtarı yedek olarak da okur.
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking karşıtı koruma.
- 1.3.3 — 2026-10-22: 3B sahnelerin (dış ve iç) üzerinde kalıcı bir "SPEKÜLATİF YENİDEN CANLANDIRMA" etiketi, 8 dile çevrilmiş; mobilde en az 12 px metin.

- 1.3.2 — 2026-10-22: Romence uyarılardaki paralel İngilizce cümleler kaldırıldı (her dil artık yalnızca kendi metnini gösterir); meta açıklaması ve fff-kit panel açıklaması arayüz dilini izler.
- 1.3.1 — 2026-10-21: `ValeaPlopului_Interior3D.html` ve `ValeaPlopului_Model3D_Tehnic.html` artık 8 dilde mevcut (seçici; `index.html` ile aynı `valeaplopului1972.lang` anahtarı, dolayısıyla dil sayfalar arasında paylaşılır); "Dec. 1972" → "1972" (TerRa ile uyumlu); Model3D başlığında "Poșești"; yazım hatası düzeltmeleri; `tests/i18n.test.mjs` testi. Valea Plopului metni bu uygulama ile TerRa arasında uyumlu hâle getirildi.
- 1.2.0 — 2026-10-18: Menüde TerRa haritasındaki bildirilen konuma bağlantı (`#v=2d&ufo=valea-plopului`).
- 1.1.0 — 2026-10-14: Veri yedekleme ve etiketleme (fff-kit).
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (ilk numaralı sürüm; başlangıç menüsünün alt bilgisinde).
- **Karşıtlık düzeltildi (değerlendiriciler tarafından bulunan, kendi karşıtlık ölçümümüzle yeniden üretilen kusur):** menüdeki, veri/analiz panellerindeki küçük soluk metinlerin ve sahnedeki ipuçlarının koyu arka planda karşıtlık oranı yaklaşık 1,7:1 ile 3,6:1 arasındaydı (axe-core bunları işaretlememişti). Metin renkleri `index.html`, `ValeaPlopului_Model3D_Tehnic.html` ve `ValeaPlopului_Interior3D.html` içinde soğuk tonlu palet korunarak ≥ 4,5:1 oranına açıldı; metin ve olgular değiştirilmedi. CSP karmaları yeniden hesaplandı; `screenshot.png` yeniden üretildi.
- **Teori yüzdeleri:** dört teorinin altında artık (RO + EN) bir not var: yüzdeler, her hipotezin izlerle ne kadar tutarlı olduğuna dair yazarın tahminleridir, hesaplanmış olasılıklar değildir; hipotezler birbirini dışlamaz (toplamları %100 etmez) ve yöntem ile kaynaklar yayımlanmamıştır. Rakamlar değiştirilmedi.
- Menüdeki ve meta verilerdeki ifade ("ilk kanıtlanmış ve uzmanlarca değerlendirilmiş UAP inişi"), kurgu/spekülasyon notuyla uyumlu olarak "bildirilen UAP inişi … yazarın kaynak materyalinde kanıtlanmış ve uzmanlarca değerlendirilmiş olarak sunulur — bağımsız olarak doğrulanmamıştır" şeklinde yeniden ifade edildi (adı geçen kişiler ve haklarla ilgili içerik değiştirilmedi).
- Destek bloğu artık sahnedeki görünüm çubuğunu kapatmıyor; üç sayfada içerik `<main>` içindedir, başlıklar doğru sıradadır, denetimlerin (seçiciler, kaydırıcılar) etiketleri vardır; axe-core = 1280 ve 360 px'te menüde, dış sahnede, iç mekânda ve açılan panellerde 0 ihlal.
- 75 satır içi işleyici (`onclick=`, `onkeydown=`, `oninput=`, `onchange=`: `index.html` içinde 52, Model3D'de 19, Interior3D'de 4) açık bir işlev tablosu aracılığıyla doğrudan öğelere bağlanan `data-*` öznitelikleriyle değiştirildi (`eval`/`Function` yok; bağımsız değişkenler JSON değişmezleridir). Eşdeğerlik, özgün ve yeni sürümde otomatik olarak doğrulandı: tüm öğelerde click, Enter, Space, oklar, input ve change için aynı çağrılar, bağımsız değişkenler, `currentTarget`, `preventDefault`. CSP artık her sayfadaki iki betik için karma kullanır, betikler için `'unsafe-inline'` yoktur.
- Erişilebilirlik paneli: seçimler ziyaretler arasında saklanır (localStorage); açık bir seçim sistem tercihlerine göre önceliklidir.
- `ValeaPlopului_Model3D_Tehnic.html`: "Kamuya açık veri sentezi" 10 Haziran 2026 tarihli kalır, "11 Ekim 2026 güncellendi" notuyla.
