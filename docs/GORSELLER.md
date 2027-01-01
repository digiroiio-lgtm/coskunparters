# Tasarım dili ve görseller

## Kurallar
- Bir kurumsal sayfada en çok bir fotoğraf; ana sayfada beş. Rehber, takvim ve Chestny Znak sayfaları bilerek fotoğrafsızdır.
- Metin fotoğrafın üstüne yazılmaz. Başlıkta metin solda lacivert alanda, fotoğraf sağda kenara dayanır.
- Fotoğrafın sol alt köşesi logonun tabanındaki eğimle (30°) kesilir. Başka süs yoktur; mobilde kesim uygulanmaz.
- Altın rengi: ana düğme, etkin menü, ince çizgi, adım numaraları.
- Bütün fotoğraflar aynı renk ayarından geçer: doygunluk 0,72; lacivert gölge ve sıcak ışık karışımı %20; kontrast 1,03.
- Tokalaşma, bayrak, yazı ve başka firmanın logosu olan fotoğraf kullanılmaz.
- Gerçek ofis, ekip ve etkinlik fotoğrafı geldiğinde temsilî olanların yerine geçer. Alt bilgideki cümle yalnız mekân ve şehir fotoğraflarını kapsar.

## Kaynaklar (`src/assets/img/`)
Hepsi Pexels lisansıyla: ticari kullanım serbest, kaynak belirtmek zorunlu değil. Adres: `https://www.pexels.com/photo/<numara>/`

| Dosya | Pexels no | Kullanıldığı sayfa |
|---|---|---|
| moscow | 5059246 | Ana sayfa |
| fair | 34748950 | Fuar, ana sayfa |
| stand | 40987443 | Stant |
| meeting | 19841124 | Heyet, UR-GE, ana sayfa |
| room | 18306898 | Tercüman, B2B |
| documents | 16998263 | Şirket kurma, ana sayfa |
| facade | 11205825 | Danışmanlık |
| evening | 8936593 | Otel ve transfer |
| lab | 9628834 | EAC, SGR |
| towers | 38166202 | Hakkımızda |
| warehouse | Global Trading setinden | Depolama |

**Kişi fotoğrafı:** `portrait-ismet`, İsmet Coşkun'un kendi WhatsApp profil fotoğrafı; yalnız kendi profil sayfasında kullanılır. Yüze ve renge müdahale edilmedi. Yaklaşık 350 piksel olduğu için küçük, yuvarlak gösterilir; büyütülmemeli. Büyük orijinal gelince `team-ismet-640/1000/1600` (.webp ve .avif, 4:3) adıyla eklenirse başlık fotoğrafı olarak kendiliğinden öne geçer. Ekip ve Hakkımızda sayfalarına Bora'nın portresiyle birlikte eklenmeli.

Yapay zekâ ile üretilmiş görsel kullanılmıyor. Kullanılırsa üretim aracının **ticari kullanım hakkı** önce kontrol edilmeli; ücretsiz planlar çoğu zaman izin vermez.

## Teknik
AVIF ve WebP, 640/1000/1600 px. Başlık görseli öncelikli, diğerleri tembel yüklenir. Yeni görsel eklemek için dosyaları aynı adlandırmayla koyun, `src/content/images.mjs` içine sayfa ve 3 dilde alt metin yazın.
