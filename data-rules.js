window.MI_RULES_DATA = {
  dashboardImage: "assets/diagrams/dashboard.png",
  modules: [
    {
      id: "pre-drive",
      icon: "🪞",
      titleTr: "1. Sürüş Öncesi, Kemer, Çocuk Koltuğu ve Aynalar",
      titleEn: "Before You Drive: Mirrors, Seatbelts & Child Seats",
      descTr: "Araç kontrolü, ayna ayarları, emniyet kemeri yasası ve yaşa göre çocuk koltuğu kuralları.",
      items: [
        {
          id: "pre-1",
          tag: "Aynalar",
          trTitle: "Ayna Ayarları ve Dikiz Aynası (Rearview Mirror)",
          trBody: "Sol ve sağ yan aynalarınızı, aracınızın yan gövdesini yalnızca çok az görecek şekilde ayarlayın (bu kör noktaları küçültür). İç dikiz aynanız (rearview mirror) ise arkanızdaki yolun tam ortasını gösterecek şekilde ayarlanmalıdır.",
          enText: "Adjust your left and right side mirrors until you can barely see the sides of your vehicle. Set your rearview mirror to show the center of the road behind you."
        },
        {
          id: "pre-2",
          tag: "Emniyet Kemeri",
          trTitle: "Michigan Emniyet Kemeri Yasası",
          trBody: "Michigan yasalarına göre sürücüler, ön koltuk yolcuları ve 16 yaşından küçük TÜM yolcular (arka koltuk dahil) araçtaki tüm oturma pozisyonlarında emniyet kemeri veya yaşına uygun koltuk kullanmak zorundadır.",
          enText: "Michigan law requires drivers, front-seat passengers, and all passengers under 16 to be buckled in all seating positions."
        },
        {
          id: "pre-3",
          tag: "Çocuk Koltuğu",
          trTitle: "Yaş ve Boya Göre Çocuk Koltuğu Kuralları",
          trBody: "Bebek – 2 yaş: Arkaya dönük (rear-facing) koltuk. 2 – 5 yaş: Öne dönük (forward-facing) koltuk. 5 – 8 yaş: Kemer konumlandırıcı yükseltici (booster seat) — çocuk 4 feet 9 inç (yaklaşık 145 cm) boya ulaşana veya 8 yaşını doldurana kadar. 13 yaşından küçük tüm çocuklar mümkün olduğunca arka koltukta oturmalıdır.",
          enText: "Infant to 2: rear-facing seat. Ages 2 to 5: forward-facing seat. Ages 5 to 8 (or under 4 feet 9 inches): booster seat. Children under 13 must ride in the rear seat whenever available."
        },
        {
          id: "pre-4",
          tag: "Araçta Çocuk",
          trTitle: "6 Yaş Altı Çocuğu Araçta Yalnız Bırakmak Yasaktır",
          trBody: "Michigan'da 6 yaşından küçük bir çocuğu zarar görme riski olan bir araçta yalnız bırakmak yasaktır. Çocuk en az 13 yaşında ve bakım sağlayabilecek biri tarafından gözetiliyorsa gözetimsiz sayılmaz.",
          enText: "It is illegal in Michigan to leave children under 6 alone in a vehicle if there is any risk of harm (unless watched by someone at least 13 years old capable of care)."
        },
        {
          id: "pre-5",
          tag: "Kontrol",
          trTitle: "Sürüş Öncesi Araç ve Gösterge Kontrolü",
          trBody: "Yola çıkmadan önce farların, stop lambalarının, fren lambalarının ve sinyallerin çalıştığından, lastiklerin diş derinliğinin ve hava basıncının yeterli olduğundan emin olun. Gösterge panelindeki tüm uyarı ışıklarının anlamını bilin.",
          enText: "Before each drive, make sure headlights, taillights, brake lights, and turn signals work, tires have sufficient tread and pressure, and you understand all dashboard symbols.",
          images: [{"src": "assets/diagrams/dashboard.png", "captionTr": "Resmi Rehber (Sayfa 18): Hız göstergesi ve 10 gösterge paneli uyarı ışığı"}]
        }
      ]
    },
    {
      id: "impaired-phone",
      icon: "📵",
      titleTr: "2. Alkol, Esrar, Telefon (Hands-Free) ve Yol Öfkesi",
      titleEn: "Impaired Driving, Hands-Free Law & Road Rage",
      descTr: "BAC alkol sınırları, Hands-Free para cezaları, Kelsey Yasası ve saldırgan sürücüler.",
      items: [
        {
          id: "imp-1",
          tag: "Alkol (BAC)",
          trTitle: "Yasal BAC Sınırları (0.08% ve Sıfır Tolerans)",
          trBody: "21 yaş ve üzeri için yasal kan alkol sınırı (BAC) %0.08'dir; ancak daha düşük oranda bile görünür sarhoşluk belirtisi varsa OWI cezası alabilirsiniz. 21 yaş altı için 'Sıfır Tolerans Yasası' geçerlidir (herhangi bir miktar / %0.02+ yasaktır).",
          enText: "For adults 21+, the legal BAC limit is 0.08% (you can still be charged with OWI for visible impairment). Michigan's Zero Tolerance Law prohibits anyone under 21 from driving after consuming alcohol."
        },
        {
          id: "imp-2",
          tag: "BAC Efsanesi",
          trTitle: "Kahve veya Yemek BAC'yi Düşürmez — Sadece ZAMAN!",
          trBody: "Kandaki alkol oranını (BAC) kahve içmek, yemek yemek, soğuk duş almak veya su içmek DÜŞÜRMEZ. Vücuttan alkolü yalnızca ZAMAN atar. İçki içtiyseniz içki başına en az 1 saat bekleyin.",
          enText: "Only time lowers your blood alcohol content (BAC). Coffee, food, and water will not help. Wait at least one hour per drink."
        },
        {
          id: "imp-3",
          tag: "Esrar / İlaç",
          trTitle: "Esrar (Marijuana) ve İlaç Etkisi Altında Sürüş",
          trBody: "21 yaş üstü yetişkinlerin 2.5 ons'a kadar esrar taşıması yasal olsa da, herhangi bir miktarda esrar veya sürüşü etkileyen ilaçların etkisi altında araç kullanmak kesinlikle YASAKTIR. Alkolü soğuk algınlığı ilaçlarıyla karıştırmak uyku halini ve tepki süresini artırır.",
          enText: "Operating a vehicle under the influence of any amount of marijuana is illegal. Mixing alcohol with medication increases drowsiness and slows reactions."
        },
        {
          id: "imp-4",
          tag: "Hands-Free",
          trTitle: "Michigan Hands-Free (Eller Serbest) Telefon Yasası",
          trBody: "Kırmızı ışıkta beklerken bile araç içinde ELDE telefon tutmak, mesaj yazmak, sosyal medyada gezinmek veya video izlemek YASAKTIR. Telefon mutlaka araca sabitlenmiş (mounted) olmalı ve yalnızca sesli komut veya tek dokunuşla (single tap/swipe) kullanılmalıdır. Ceza: İlk ihlalde $100 ve/veya 16 saat kamu hizmeti; sonraki ihlallerde $250 ve/veya 24 saat kamu hizmeti. Tek istisna 911 acil aramasıdır.",
          enText: "Drivers are not allowed to hold a phone even at a stoplight. Phone must be mounted and used via voice or single tap/swipe. Fine: $100 and/or 16 hrs community service (first offense), $250 and/or 24 hrs (repeat). Only exception is calling 911 for an emergency."
        },
        {
          id: "imp-5",
          tag: "Dikkat Dağınıklığı",
          trTitle: "Telefon Riski, Arkadan Çarpma ve Kelsey Yasası",
          trBody: "Araçta telefon kullanmak kaza riskini 4 kat artırır (0.08% alkol sınırıyla aynı risk!) ve en sık arkadan çarpma (rear-end) kazalarına yol açar. Kelsey Yasası (Kelsey's Law) ise Level 1 veya Level 2 ehliyetli gençlerin acil durumlar hariç hands-free bile olsa telefon kullanmasını tamamen yasaklar.",
          enText: "Cell phone use makes drivers four times more likely to crash (same risk as 0.08% BAC) and most often causes rear-end crashes. Kelsey's Law bans Level 1 and Level 2 teen drivers from using a phone at all (even hands-free) except emergencies."
        },
        {
          id: "imp-6",
          tag: "Yol Öfkesi",
          trTitle: "Saldırgan Sürücüler ve Yol Öfkesi (Road Rage)",
          trBody: "Saldırgan bir sürücüyle karşılaşırsanız asla karşılık vermeyin, göz teması kurmayın ve el kol hareketlerine tepki göstermeyin. Yavaşlayıp mesafe açın, gerekirse şerit değiştirin veya kenara çekip geçmesine izin verin. Kendinizi tehdit altında hissederseniz doğrudan bir polis karakoluna veya kalabalık kamusal bir alana sürün.",
          enText: "If you encounter an aggressive driver, do not engage, make eye contact, or respond to gestures. Slow down, create space, or let them pass. If threatened, drive to a police station or public place."
        }
      ]
    },
    {
      id: "signals-lines",
      icon: "🚦",
      titleTr: "3. Trafik Işıkları, Çizgiler ve Demiryolu Geçitleri",
      titleEn: "Traffic Signals, Pavement Markings & Railroad Crossings",
      descTr: "Tüm trafik ışığı kuralları, sarı/beyaz şerit çizgileri ve demiryolu kuralları.",
      items: [
        {
          id: "sig-1",
          tag: "Yeşil & Sarı",
          trTitle: "Sabit Yeşil ve Sabit Sarı Işık",
          trBody: "Sabit yeşil ışıkta geçebilirsiniz; ancak kavşağın boş olduğundan emin olun ve yayalara yol verin. Yol vermek gerekmedikçe yeşil ışıkta durmayın! Sabit sarı ışık kırmızıya dönmek üzeredir; güvenli şekilde durabiliyorsanız kavşağa girmeden durun, zaten içerideyseniz geçip kavşağı boşaltın.",
          enText: "Steady green light: Go if clear and yield to pedestrians; don't stop unnecessarily. Steady yellow light: Stop before the intersection if safe; if already inside, continue through.",
          images: [{"src": "assets/diagrams/signals-lights.png", "captionTr": "Resmi Rehber (Sayfa 23): Sabit yeşil, sarı ve kırmızı trafik ışıkları"}]
        },
        {
          id: "sig-2",
          tag: "Kırmızı Işık",
          trTitle: "Kırmızı Işıkta Sağ ve Sol Dönüş (Tek Yön İstisnası!)",
          trBody: "Sabit kırmızı ışıkta ve sabit kırmızı okta durma çizgisinin gerisinde TAM DURUN. 'No Turn on Red' tabelası yoksa, tam durup gelen trafiğe ve yayalara yol verdikten sonra SAĞA dönebilirsiniz. Kırmızı ışıkta SOLA ise YALNIZCA tek yönlü bir yola (one-way street) dönüyorsanız tam durup yol vererek dönebilirsiniz.",
          enText: "On steady red light or solid red arrow, come to a complete stop. Unless a sign prohibits it, you may turn right after stopping and yielding, or turn left onto a one-way street.",
          images: [{"src": "assets/diagrams/signals-lights.png", "captionTr": "Resmi Rehber (Sayfa 23): Sabit kırmızı ışık ve sağ/tek yön sola dönüş istisnası"}]
        },
        {
          id: "sig-3",
          tag: "Ok & Flaş Işıklar",
          trTitle: "Yeşil Ok, Yanıp Sönen Sarı/Kırmızı ve Bozuk Işıklar",
          trBody: "Yeşil ok: Korumalı dönüş (karşıya kırmızı yanar), yayalara yol vererek dönün. Yanıp sönen sarı ok: Karşıdan gelen trafiğe ve yayalara yol vererek dönebilirsiniz. Yanıp sönen kırmızı ışık = STOP tabelası (tam dur, kontrol et, geç). Yanıp sönen sarı ışık = Yavaşla, dikkatli geç. Trafik ışığı tamamen BOZUK/SÖNÜK ise: 4 yönlü STOP (four-way stop) gibi davranın!",
          enText: "Green arrow: Protected turn, yield to pedestrians. Flashing yellow arrow: Turn after yielding to oncoming traffic and pedestrians. Flashing red: Treat as stop sign. Flashing yellow: Slow down, proceed carefully. Broken/non-working signal: Come to a complete stop and yield (vehicle on right goes first).",
          images: [{"src": "assets/diagrams/signals-arrows.png", "captionTr": "Resmi Rehber (Sayfa 24): Yeşil ok, yanıp sönen sarı ok, kırmızı ok ve flaş ışıklar"}]
        },
        {
          id: "sig-4",
          tag: "Sarı Çizgiler",
          trTitle: "Sarı Çizgiler ve Orta Sol Dönüş Şeridi (Center Lane)",
          trBody: "SARI çizgiler ters yönlerde giden trafiği ayırır. Kesikli sarı çizgi güvenliyse sollamaya izin verir. Kendi tarafınızda düz sarı çizgi varsa sollamak için geçmeyin. Çift düz sarı çizgi her iki yönde de sollama yasağıdır. Dışları düz, içleri kesikli sarı 'Sol Dönüş Şeridi' (Center Lane Left Turn Only) YALNIZCA her iki yönden sola dönüş yapmak için kullanılır, sollama için kullanılmaz!",
          enText: "Yellow lines separate traffic moving in opposite directions. Double solid yellow means no passing either way. A center lane with solid outer and broken inner yellow lines is for left turns only from either direction, never for passing.",
          images: [{"src": "assets/diagrams/markings-yellow-white.png", "captionTr": "Resmi Rehber (Sayfa 29–30): Sarı/beyaz şerit çizgileri, sol dönüş orta şeridi ve Sharrow"}]
        },
        {
          id: "sig-5",
          tag: "Beyaz Çizgiler",
          trTitle: "Beyaz Çizgiler, Stop/Yield Çizgileri, Yaya Geçitleri & Sharrow",
          trBody: "BEYAZ çizgiler aynı yönde giden şeritleri ayırır. Kesikli beyaz çizgi şerit değiştirmeye izin verir. Düz beyaz çizgi yolun sağ kenarını gösterir (kenar çizgisini geçmek yasaktır) veya kavşak/rampa girişlerinde şerit değişiminin önerilmediğini belirtir. Geniş beyaz 'Stop Line' gerisinde durun; işaretli veya işaretsiz tüm yaya geçitlerinde yayalara yol verin. Üstünde iki ok olan bisiklet simgesi ('Sharrow') şeridin bisikletlilerle paylaşıldığını gösterir.",
          enText: "White lines separate same-direction lanes. Solid white marks road edges (illegal to cross) or discourages lane changes at ramps. Stop behind stop lines and crosswalks. Sharrow (bike with two arrows) means motorists and bicyclists share the lane.",
          images: [{"src": "assets/diagrams/markings-yellow-white.png", "captionTr": "Resmi Rehber (Sayfa 29–30): Kesikli/düz beyaz çizgiler ve bisiklet ortak kullanım (Sharrow)"}]
        },
        {
          id: "sig-6",
          tag: "Demiryolu",
          trTitle: "Demiryolu Geçitleri (Aktif ve Pasif Geçitler)",
          trBody: "Yuvarlak sarı 'RR' işareti ileride geçit olduğunu uyarır. Bariyer ve ışık olmayan pasif geçitlerde mutlaka yavaşlayın ve iki yöne bakın. Işık/bariyerli aktif geçitlerde ışıklar tamamen sönene, bariyerler tamamen kalkana ve her iki yönden tren gelmediğini görene kadar geçmeyin. Rayların üzerinde ASLA durmayın ve vites değiştirmeyin!",
          enText: "At passive crossings, slow down and look both ways. At active crossings, stop and wait until flashing lights stop, gates are fully raised, and no train is coming. Never stop or shift gears on railroad tracks."
        }
      ]
    },
    {
      id: "signs-shapes",
      icon: "🛑",
      titleTr: "4. Trafik İşaretleri: 9 Şekil, 9 Renk ve Yol Numaraları",
      titleEn: "Traffic Sign Shapes, Colors & Route Markers",
      descTr: "Tabelayı okumadan şekil ve renginden kuralı bilme ve Michigan yol tabelaları.",
      items: [
        {
          id: "sh-1",
          tag: "9 Şekil",
          trTitle: "Trafik İşareti Şekillerinin Anlamları",
          trBody: "Sekizgen (Octagon) = STOP (Dur). Ters Üçgen (Triangle) = YIELD (Yol Ver). Eşkenar Dörtgen (Diamond) = Tehlike/Uyarı. Beşgen (Pentagon) = Okul Bölgesi. Flama (Pennant, yan üçgen) = Sollama Yasak Bölgesi (yolun solunda olur). Dikey Dikdörtgen = Yasa/Kural (Hız limiti vb.). Yatay Dikdörtgen = Yön/Mesafe. Yuvarlak (Circle) = İleride Demiryolu Geçidi. X Şekli (Crossbuck) = Demiryolu Geçidi.",
          enText: "Octagon: Stop. Triangle: Yield. Diamond: Warning. Pentagon: School. Pennant: No passing. Vertical Rectangle: Law/regulation. Horizontal Rectangle: Directions. Round: Railroad crossing ahead. X-shaped: Railroad crossing.",
          images: [{"src": "assets/diagrams/shapes-colors.png", "captionTr": "Resmi Rehber (Sayfa 25–26): 9 resmi trafik işareti şekli ve 9 renk anlamı"}]
        },
        {
          id: "sh-2",
          tag: "9 Renk",
          trTitle: "Trafik İşareti Renklerinin Anlamları (Pembe & Fosforlu Sarı-Yeşil Dahil!)",
          trBody: "KIRMIZI: Dur veya yasak. SARI: Genel uyarı. TURUNCU: İnşaat/yol bakım bölgesi. YEŞİL: Yön ve mesafe bilgisi. MAVİ: Hizmetler (benzin, yemek, hastane, dinlenme alanı). SİYAH/BEYAZ: Trafik kuralları. KAHVERENGİ: Park, kültür ve rekreasyon alanları. FOSFORLU SARI-YEŞİL: Okul, yaya ve bisiklet uyarısı. FOSFORLU PEMBE: Acil veya plansız yol olayı (kaza/olay nedeniyle şerit kapanması).",
          enText: "Red: Stop/prohibited. Yellow: General warning. Orange: Construction/maintenance. Green: Directions. Blue: Services/hospitality. Black/White: Regulatory rules. Brown: Recreational/cultural. Fluorescent yellow-green: School, pedestrian, bicycle. Fluorescent pink: Emergency or unplanned incident.",
          images: [{"src": "assets/diagrams/shapes-colors.png", "captionTr": "Resmi Rehber (Sayfa 25–26): İşaret renk kodları (Fosforlu Sarı-Yeşil ve Pembe dahil)"}]
        },
        {
          id: "sh-3",
          tag: "Yol Tabelaları",
          trTitle: "4 Tür Michigan Yol Numara Tabelası (Route Markers)",
          trBody: "1) Interstate Otoyol: Kırmızı-beyaz-mavi kalkan (shield) şekli. 2) U.S. Highway: Beyaz zemin üstüne siyah yazılı rozet (badge) şekli. 3) Eyalet Yolu (State Highway — ör. M-14): Beyaz zemin üstüne siyah yazılı eşkenar dörtgen (diamond). 4) İlçe Yolu (County Route): Mavi zemin üstüne sarı yazılı beşgen (pentagon).",
          enText: "Interstate: red, white, blue shield. U.S. highway: black text on white badge. State highway: black text on white diamond. County route: yellow text on blue pentagon.",
          images: [{"src": "assets/diagrams/route-markers.png", "captionTr": "Resmi Rehber (Sayfa 27): 4 Michigan yol numarası tabelası (Interstate, U.S., State, County)"}]
        }
      ]
    },
    {
      id: "intersections",
      icon: "🔄",
      titleTr: "5. Kavşaklar, Dönüşler, Michigan Left, Roundabout ve DDI",
      titleEn: "Intersections, Turns, Michigan Lefts, Roundabouts & DDI",
      descTr: "Geçiş hakkı, tekerlek yönü, döner kavşak, Michigan Left ve ayrılan elmas kavşak.",
      items: [
        {
          id: "int-1",
          tag: "Geçiş Hakkı",
          trTitle: "4 Yönlü Dur (4-Way Stop) ve Kontrolsüz Kavşaklar",
          trBody: "Hem 4 yönlü stop hem de ışığı/tabelası olmayan kontrolsüz kavşaklarda: İlk gelen araç ilk geçer. İki araç AYNI ANDA gelirse SAĞDAKİ araç ilk geçer (diğer araç sizin solunuzdaysa ilk siz geçersiniz). Ara sokağı/garaj yolunu (driveway/alley) terk ederken önce kaldırımdan önce durun, sonra yola çıkarken tekrar durun.",
          enText: "At a four-way stop or uncontrolled intersection, the first vehicle to arrive goes first. If two arrive at the same time, the vehicle on the right goes first. From a driveway/alley, stop before the sidewalk, then stop again before entering the street.",
          images: [{"src": "assets/diagrams/four-way-stop.png", "captionTr": "Resmi Rehber (Sayfa 33): 4 yönlü STOP kavşağında geçiş üstünlüğü"}]
        },
        {
          id: "int-2",
          tag: "Sola & Sağa Dönüş",
          trTitle: "Sinyal Mesafesi (100 Feet), Tekerlek Yönü ve Kırmızıya Yakalanma",
          trBody: "Dönmeden en az 100 feet (3-4 saniye) önce sinyal verin. Sola dönüşte karşıdan gelenlere ve yayalara yol verin; beklerken ön tekerleklerinizi DÜZ tutun (arkadan çarpılırsanız karşı şeride fırlamamak için!). Yeşil ışıkta kavşak içine girdiniz ve ışık kırmızıya dönerse: Durmayın, dönüşünüzü tamamlayıp kavşağı boşaltın! Sağa dönüşte kaldırım kıvrımını takip edin, geniş açılmayın ve dönerken şerit değiştirmeyin.",
          enText: "Signal at least 100 feet ahead. While waiting to turn left, keep front wheels straight. If the light turns red while you are waiting inside the intersection, complete your turn and clear the intersection. On right turns, follow the curb and don't swing wide or change lanes.",
          images: [{"src": "assets/diagrams/turns-right-left.png", "captionTr": "Resmi Rehber (Sayfa 35–36): Sağa dönüş şeridi ve sola dönüşte tekerlekleri düz tutma"}]
        },
        {
          id: "int-3",
          tag: "Michigan Left",
          trTitle: "Michigan Left (Dolaylı Sol Dönüş) Nasıl Yapılır?",
          trBody: "Ana yoldan sola dönecekseniz: Kavşaktan DÜZ geçin, hemen ilerideki orta refüj dönüş cebinden (median crossover) U-dönüşü yapın, sonra en yakın şeride SAĞA dönün. Yan yoldan ana yola sola dönecekseniz: Önce ana yola SAĞA dönün, orta refüj cebine girip U-dönüşü yaparak istediğiniz yöne devam edin.",
          enText: "From main road: Drive straight past the intersection, make a U-turn at the median crossover, then turn right. From side street: Turn right onto the main road first, drive to the median crossover, and make a U-turn.",
          images: [{"src": "assets/diagrams/michigan-left.png", "captionTr": "Resmi Rehber (Sayfa 38): Michigan Left (dolaylı sol dönüş) manevrası"}]
        },
        {
          id: "int-4",
          tag: "Döner Kavşak",
          trTitle: "Döner Kavşak (Roundabout) ve Acil Araç Kuralı",
          trBody: "Trafik saat yönünün tersine akar. Girerken yavaşlayın, soldan/kavşak içinden gelen trafiğe ve yayalara yol verin. Çok şeritli döner kavşakta şeridinizi GİRMEDEN seçin: Sağa dönüş = sağ şerit; Sola veya U dönüş = sol şerit; Düz gidiş = her iki şerit. Kavşak içinde ASLA durmayın ve şerit değiştirmeyin, çıkarken sağ sinyal verin. İçerideyken acil durum aracı yaklaşırsa durmayın; en yakın çıkıştan kavşağı terk edip sonra sağa çekin!",
          enText: "Yield to traffic inside the roundabout. Choose your lane before entering (right for right, left for left/U-turn). Do not stop or change lanes inside; signal right to exit. If an emergency vehicle approaches while you are inside, exit the roundabout completely first, then pull over.",
          images: [{"src": "assets/diagrams/roundabout.png", "captionTr": "Resmi Rehber (Sayfa 39): Döner kavşakta şerit seçimi ve yol verme"}]
        },
        {
          id: "int-5",
          tag: "DDI Kavşak",
          trTitle: "Ayrılan Elmas Kavşak (Diverging Diamond Interchange - DDI)",
          trBody: "Michigan'daki bazı otoyol bağlantılarında yol geçici olarak sol şeride çapraz geçiş yapar. Bu sayede otoyola sola dönüşlerde karşıdan gelen trafikle kesişme ortadan kalkar. Tabela ve yer çizgilerini dikkatle takip edin.",
          enText: "At a Diverging Diamond Interchange (DDI), traffic shifts temporarily to the left side across an overpass/underpass to eliminate left-turn conflicts with oncoming traffic. Follow signs and pavement markings.",
          images: [{"src": "assets/diagrams/ddi.png", "captionTr": "Resmi Rehber (Sayfa 40): Ayrılan Elmas Kavşak (DDI) şerit geçişi"}]
        }
      ]
    },
    {
      id: "sharing-1",
      icon: "🚌",
      titleTr: "6. Yolu Paylaşma: Yaya, Bisiklet, Motosiklet ve Okul Otobüsü",
      titleEn: "Sharing the Road: Pedestrians, Bikes, Motorcycles & School Buses",
      descTr: "Görme engelli yayalar, 3 feet bisiklet mesafesi, motosikletler ve okul otobüsü.",
      items: [
        {
          id: "sh1-1",
          tag: "Yayalar",
          trTitle: "Yayalar, Görme Engelliler ve Hybrid Beacon Işıkları",
          trBody: "İşaretli veya işaretsiz tüm yaya geçitlerinde yayalara yol verin. Beyaz baston veya rehber köpek kullanan görme engelli bir yaya yaya geçidinde olmasa bile mutlaka DURUN ve geçene kadar bekleyin. Yaya butonuyla çalışan 'Pedestrian Hybrid Beacon' ışığında: Yanıp sönen sarı = yavaşla; Sabit sarı = dur; Sabit kırmızı = dur; Yanıp sönen kırmızı = dur, geçit boşsa geç.",
          enText: "Yield to pedestrians in marked or unmarked crosswalks. Stop and wait for blind pedestrians using a white cane or guide dog, even outside a crosswalk. At a Pedestrian Hybrid Beacon: flashing yellow=slow, steady yellow=stop if safe, red=stop, flashing red=stop then go when clear.",
          images: [{"src": "assets/diagrams/pedestrian-beacon.png", "captionTr": "Resmi Rehber (Sayfa 42): Yaya Geçidi Uyarı Işığı (Pedestrian Hybrid Beacon)"}]
        },
        {
          id: "sh1-2",
          tag: "Bisikletliler",
          trTitle: "Bisiklet Geçiş Mesafesi (3 Feet) ve Bisiklet Şeridi (200 Feet)",
          trBody: "Michigan yasasına göre bir bisikletliyi geçerken aranızda en az 3 FEET (yaklaşık 1 metre) boşluk bırakmalısınız. Bisiklet şeridinde (bike lane) sürüş yapmak, sollama yapmak ve park etmek YASAKTIR; yalnızca sağa dönüş yapacağınız köşeye veya garaj girişine 200 FEET mesafe kaldığında yol verip bisiklet şeridine girebilirsiniz.",
          enText: "Allow at least 3 feet when passing a bicyclist. It is illegal to drive, pass, or park in a bike lane, except when within 200 feet of a corner or driveway to make a right turn (yield to bicyclists first).",
          images: [{"src": "assets/diagrams/bike-passing.png", "captionTr": "Resmi Rehber (Sayfa 43–44): Bisikletliye en az 3 feet mesafe ve sağa dönüşte şerit kontrolü"}]
        },
        {
          id: "sh1-3",
          tag: "Motosiklet",
          trTitle: "Motosikletlilerin Şerit Hakkı",
          trBody: "Motosikletliler şeritlerinin tamamını kullanma hakkına sahiptir; aynı şerit içinde motosikletlinin yanından geçmek veya yanında sürmek YASAKTIR. Motosikletler otomobillerden daha hızlı durabildiği için takip mesafenizi artırın ve kavşaklarda iki kez kontrol edin.",
          enText: "Motorcyclists are entitled to the full width of their lane; it is illegal to pass them within the same lane. Increase your following distance because motorcycles can stop more quickly than cars."
        },
        {
          id: "sh1-4",
          tag: "Okul Otobüsü",
          trTitle: "Okul Otobüsü Kuralları (20 Feet ve Bölünmüş Yol İstisnası)",
          trBody: "Sarı dörtlüler = dikkatli geçin. Sarı tepe lambaları = durmaya hazırlanın. KIRMIZI tepe lambaları yanıp sönüyorsa veya STOP kolu açıksa otobüsten en az 20 FEET geride durun! İki şeritli yolda VE ortada fiziksel bariyeri olmayan çok şeritli yolda HER İKİ YÖNDEKİ araçlar durmak zorundadır. Sadece ortada beton bariyer veya çim refüj gibi fiziksel engel olan bölünmüş yollarda karşı şeritteki araçlar durmadan devam edebilir.",
          enText: "Stop at least 20 feet from a school bus with red overhead lights flashing on 2-lane roads and multi-lane roads without a physical barrier. Only traffic in the same direction stops if separated by a physical barrier or unpaved median.",
          images: [{"src": "assets/diagrams/school-bus.png", "captionTr": "Resmi Rehber (Sayfa 45–46): Okul otobüsü sinyalleri ve 3 farklı yol durumu"}]
        }
      ]
    },
    {
      id: "sharing-2",
      icon: "🚒",
      titleTr: "7. Kamyonlar, Acil Araçlar, Cenaze Alayı ve Yol Çalışması",
      titleEn: "Trucks, Emergency Vehicles, Move Over & Work Zones",
      descTr: "Move Over yasası, kamyon kör noktaları, cenaze alayı ve inşaat bölgesi cezaları.",
      items: [
        {
          id: "sh2-1",
          tag: "Kamyonlar",
          trTitle: "Büyük Kamyonlar: Kör Nokta ve 4 Saniye Kuralı",
          trBody: "Kamyonun arkasından giderken şoförün yüzünü yan aynasında göremiyorsanız, şoför de SİZİ GÖREMİYOR demektir. Kamyonun arkasında en az 4 saniye takip mesafesi bırakın. Kamyonu solladıktan sonra dikiz aynanızda kamyonun ön kabininin tamamını görmeden önüne geçmeyin; çıkışınıza 1 milden az kalmışsa sollamayın. Sağa dönüşte kamyon geniş alır, sağından araya girmeyin.",
          enText: "If you cannot see the truck driver's face in their mirror, they cannot see you. Keep at least a 4-second following distance. After passing, wait until you see the entire cab in your rearview mirror before merging back. Don't squeeze between a right-turning truck and the curb.",
          images: [{"src": "assets/diagrams/truck-blindspots.png", "captionTr": "Resmi Rehber (Sayfa 47): Kamyonların 4 kör noktası (No-Zones)"}]
        },
        {
          id: "sh2-2",
          tag: "Acil Durum",
          trTitle: "Acil Durum Araçları ve 500 Feet Kuralı",
          trBody: "Siren ve ışıkları açık polis, ambulans veya itfaiye görünce yolun sağ kenarına çekip (kavşakları kapatmadan) DURUN. Hareket halindeki acil durum aracını 500 FEET'ten daha yakından takip etmeyin ve itfaiye hortumlarının üzerinden izin olmadan geçmeyin.",
          enText: "Pull over to the right edge and stop for emergency vehicles with lights/sirens. Do not follow within 500 feet of a moving emergency vehicle, and do not drive over fire hoses."
        },
        {
          id: "sh2-3",
          tag: "Move Over",
          trTitle: "Michigan 'Move Over' Yasası (10 mph Düşür + Şerit Değiştir)",
          trBody: "Yol kenarında ışıkları yanıp sönen duran bir polis, itfaiye, ambulans, çekici, çöp kamyonu, elektrik/altyapı veya yol bakım aracına yaklaşırken hızınızı HIZ LİMİTİNİN EN AZ 10 MPH ALTINA DÜŞÜRÜN ve koşullar elveriyorsa bir şerit yana (uzağa) geçin!",
          enText: "Under Michigan's Move Over Law, when approaching a stationary emergency, utility, waste, or maintenance vehicle with flashing lights, slow down at least 10 mph below the speed limit and move over a lane if safe."
        },
        {
          id: "sh2-4",
          tag: "Özel Araçlar",
          trTitle: "Yavaş Araçlar (25 mph) ve Cenaze Alayı (Funeral Procession)",
          trBody: "Arkasında kırmızı kenarlı turuncu üçgen bulunan yavaş araçlar (traktör, at arabası vb.) en fazla 25 mph hızla gidebilir; takip mesafenizi artırın. Turuncu bayraklı cenaze alayları acil durum araçları hariç TÜM araçlara göre geçiş üstünlüğüne sahiptir; cenaze alayının arasına girmek (kesmek) yasaktır.",
          enText: "Slow-moving vehicles (orange triangle) cannot exceed 25 mph. Funeral processions marked with orange flags have the right-of-way over all vehicles except emergency vehicles; cutting through one is a civil infraction."
        },
        {
          id: "sh2-5",
          tag: "Yol Çalışması",
          trTitle: "İnşaat / Yol Çalışma Bölgeleri (45 mph ve Çift Ceza!)",
          trBody: "Otoyol çalışma bölgelerinde başka hız tabelası yoksa hız sınırı en fazla 45 MPH'dir. Çalışma bölgelerinde trafik görevlisinin (flagger) talimatları tüm tabela ve ışıklardan üstündür. Çalışma bölgesinde tüm cezalar İKİ KATINA çıkar; bir işçiyi yaralamanın veya öldürmenin cezası $7,500 para cezası ve 15 yıla kadar hapistir!",
          enText: "Default speed limit in highway construction zones (unless posted otherwise) is 45 mph. Fines are doubled for moving violations; injuring or killing someone in a work zone carries up to $7,500 fine and 15 years in prison. Workers' directions override signs/signals."
        }
      ]
    },
    {
      id: "highway",
      icon: "🛣️",
      titleTr: "8. Otoyol, Hız Limitleri, Takip Mesafesi ve Sollama",
      titleEn: "Highways, Speed Limits, Following Distance & Passing",
      descTr: "Varsayılan hız sınırları, otoyola giriş/çıkış, sollama yasakları ve yorgunluk.",
      items: [
        {
          id: "hwy-1",
          tag: "Hız Limitleri",
          trTitle: "Michigan Temel Hız Yasası ve Varsayılan Limitler",
          trBody: "Aksi belirtilmedikçe: Şehir içi ve kasabalar = 25 mph; Şehir dışı iki şeritli yollar = 55 mph; Otoyollar (Freeways) = 70 mph. Temel Hız Yasasına (Basic Speed Law) göre kötü hava veya yoğun trafikte hız sınırının altında, koşullara uygun dikkatli bir hızda sürmelisiniz; ancak trafiği tehlikeye sokacak kadar aşırı yavaş da gitmemelisiniz.",
          enText: "Default speed limits unless posted: Cities/towns 25 mph; Two-lane highways outside cities 55 mph; Freeways 70 mph. Basic Speed Law requires driving at a careful, prudent speed for conditions."
        },
        {
          id: "hwy-2",
          tag: "Otoyol Yasakları",
          trTitle: "Otoyollara (Freeways) Girmesi Yasak Olanlar",
          trBody: "Yayalar, bisikletler, mopedler, 125cc altı scooter'lar, ATV'ler ve yavaş araçlar otoyollara (freeway) giremez. Ayrıca acil durum dışında otoyolda yürümek de yasaktır.",
          enText: "Pedestrians, bicycles, mopeds, scooters under 125cc, ATVs, and slow-moving vehicles are not allowed on freeways."
        },
        {
          id: "hwy-3",
          tag: "Giriş & Çıkış",
          trTitle: "Otoyola Katılım (Merging) ve Çıkış (Exiting)",
          trBody: "GİRİŞ: Hızlanma şeridinde (acceleration lane) otoyol trafiğinin hızına ulaşın, kör noktanızı omuz üzerinden kontrol edin ve durmadan akıcı şekilde katılın (otoyoldaki trafiğe yol vermelisiniz). Otoyol sağ şeridindeyseniz ve biri katılmaya çalışıyorsa, güvenli ise sol şeride geçerek yer açın. ÇIKIŞ: Çıkışa yaklaşırken hızınızı otoyol şeridinde DEĞİL, sağdaki yavaşlama (deceleration) şeridine girdikten sonra düşürün! Virajlı çıkış rampalarında sarı tavsiye hızına (advisory speed) uyun.",
          enText: "Entering: Match freeway speed in the acceleration lane, check blind spot over shoulder, merge smoothly, yield to freeway traffic. If already in right lane, move left if possible for merging cars. Exiting: Move into the deceleration lane BEFORE slowing down—not in the freeway lane.",
          images: [{"src": "assets/diagrams/freeway-merge.png", "captionTr": "Resmi Rehber (Sayfa 51): Otoyol giriş rampası ve hızlanma şeridi"}, {"src": "assets/diagrams/freeway-exit.png", "captionTr": "Resmi Rehber (Sayfa 58): Otoyoldan çıkışta yavaşlama (deceleration) şeridi"}]
        },
        {
          id: "hwy-4",
          tag: "Takip & Tarama",
          trTitle: "3-4 Saniye Kuralı, İleri Tarama ve Uzun Yol Molası",
          trBody: "Normal hızda öndeki araçla aranızda en az 3–4 saniye mesafe bırakın. Şehir içi sokaklarda en az 12 saniye, otoyolda ise 20–30 saniye ileriyi tarayın. Uzun yolculuklarda yorgunluğu önlemek için en az 2 saatte bir 10 dakikalık mola verin ve araç içini biraz serin tutun. Hız sabitleyiciyi (cruise control) yoğun trafikte, uykuluyken veya ıslak/buzlu/virajlı yollarda ASLA kullanmayın.",
          enText: "Maintain at least 3-4 seconds following distance. Scan 12 seconds ahead on city streets and 20-30 seconds ahead on freeways. Take a 10-min break every 2 hours on long trips. Never use cruise control in heavy traffic, when drowsy, or on wet/icy/winding roads.",
          images: [{"src": "assets/diagrams/following-distance.png", "captionTr": "Resmi Rehber (Sayfa 53): 3–4 saniye takip mesafesi sayımı"}]
        },
        {
          id: "hwy-5",
          tag: "Sollama",
          trTitle: "Sollama Kuralları (200 Feet & 100 Feet Yasakları) ve Sağdan Geçiş",
          trBody: "Sollarken bile hız sınırını aşmak yasaktır! İki şeritli yolda sollarken karşıdan gelen araç 200 FEET mesafeye gelmeden şeridinize dönmüş olmalısınız. Kavşak veya demiryolu geçidine 100 FEET içinde, görüşün kapalı olduğu köprü/viyadük/tünele 100 FEET içinde, yaya geçidinde durmuş aracın yanında, tepe/virajda ve banketten (shoulder) sollama YASAKTIR. Sağdan geçmeye YALNIZCA: öndeki araç sola dönüyorsa (yol kenarı beyaz çizgisini geçmeden), çok şeritli tek yön yolda veya aynı yönde 2+ şeritli yolda izin verilir.",
          enText: "Exceeding speed limit while passing is illegal. On 2-lane roads, return before any oncoming vehicle is within 200 feet. Never pass within 100 feet of an intersection, railroad crossing, or view-blocked bridge/tunnel, or on the shoulder. Passing on right is only allowed if vehicle ahead is turning left or on multi-lane same-direction/one-way roads.",
          images: [{"src": "assets/diagrams/passing-two-lane.png", "captionTr": "Resmi Rehber (Sayfa 55–56): Şerit değişimi kör nokta kontrolü ve 2 şeritli yolda sollama"}]
        }
      ]
    },
    {
      id: "weather-emergency",
      icon: "🌧️",
      titleTr: "9. Kötü Hava, Gece Sürüşü, Acil Durumlar ve Kazalar",
      titleEn: "Weather, Night Driving, Emergencies & Crashes",
      descTr: "Yağmur, sis, buz, kızaklama, ABS fren, geyik çıkması, polis durdurması ve kaza prosedürü.",
      items: [
        {
          id: "wea-1",
          tag: "Yağmur & Sis",
          trTitle: "Yağmurda İlk Yarım Saat, Sis ve Kısa Farlar (500 Feet)",
          trBody: "Yollar yağmurun İLK YARIM SAATİNDE en kaygandır (yağlar henüz yıkanmamıştır). Yağmurda takip mesafesini iki katına (6–8 saniye) çıkarın. Görüş 500 feet'in altına düştüğünde farları yakmak zorunludur. Yağmurda ve siste daima KISA farları (low beams) kullanın — uzun farlar sisten yansıyarak görüşü azaltır!",
          enText: "Roads are slickest during the first half hour of rain. Allow 6-8 seconds following distance. Headlights are required when visibility is under 500 feet. Use low beams—never high beams—in rain and fog."
        },
        {
          id: "wea-2",
          tag: "Kar & Buz",
          trTitle: "Kar, Siyah Buz (Black Ice) ve Durma Mesafesi (3–10 Kat!)",
          trBody: "Islak yolda durma mesafesi 2 kat (340 ft), karlı ve buzlu yolda 3 ila 10 KAT (1,400 ft'e kadar) uzar! En az 6 saniye takip mesafesi bırakın. Köprüler, üst geçitler ve gölgeli alanlar yoldan önce donar (siyah buz). Ani hızlanma, ani fren ve sert dönüşlerden kaçının.",
          enText: "Stopping distance is 2x longer on wet roads and 3 to 10x longer on ice/snow. Keep at least 6 seconds following distance. Watch for black ice on bridges, overpasses, and shaded areas.",
          images: [{"src": "assets/diagrams/stopping-distance.png", "captionTr": "Resmi Rehber (Sayfa 61): Kuru (194 ft), Islak (340 ft) ve Buzlu (1.400 ft) yolda durma mesafesi"}]
        },
        {
          id: "wea-3",
          tag: "Kayma & Fren",
          trTitle: "Savrulma (Skidding), Su Kızaklaması ve ABS vs Normal Fren",
          trBody: "Su Kızaklaması (Hydroplaning): Yavaşlayın ve lastik diş/havasını iyi tutun; kızaklarsanız ayağınızı gazdan çekin, sert fren veya ani direksiyon YAPMAYIN. Savrulma (Skidding): Frene basmayın, gazdan çekin ve direksiyonu gitmek istediğiniz yöne hafifçe çevirin. ABS Fren varsa: Fren pedalına sert ve SABİT basın, pompalamayın (titreme normaldir). ABS yoksa: Tekerleklerin kilitlenmemesi için pedalı nazikçe pompalayın.",
          enText: "Hydroplaning: Foot off gas, don't brake hard or turn suddenly. Skidding: Foot off gas, steer gently in the direction you want to go. With ABS: Press brake firmly and steadily—do not pump. Without ABS: Pump brakes gently."
        },
        {
          id: "wea-4",
          tag: "Gece Sürüşü",
          trTitle: "Gece Far Kuralları (30 Dk Kuralı ve 500 Feet)",
          trBody: "Farlar gün batımından 30 dakika sonrasından gün doğumundan 30 dakika öncesine kadar açık olmalıdır. Karşıdan gelen araçla aranızda 500 FEET kaldığında uzun farları (high beams) kısaya indirin; yaya/bisikletli geçerken de kısa far kullanın. Karşı farlar gözünüzü alırsa doğrudan ışığa değil, yolun sağ kenar çizgisine bakın. Farlarınızın aydınlattığı mesafe içinde duramayacağınız kadar hızlı gitmeyin ('overdriving your headlights').",
          enText: "Headlights must be on from 30 min after sunset to 30 min before sunrise. Dim high beams within 500 feet of an oncoming vehicle and near pedestrians/cyclists. Look at the right road edge to avoid glare."
        },
        {
          id: "wea-5",
          tag: "Acil Durumlar",
          trTitle: "Fren Boşalması, Gaz Takılması, Karşı Araç ve Geyik!",
          trBody: "Fren tutmazsa: Pedalı hızla pompalayın, işe yaramazsa vites küçültüp el frenini yavaşça çekin. Gaz pedalı takılırsa: Vitesi BOŞA (Neutral) alın, yumuşakça kenara kırıp sert fren yapın. Karşıdan araç şeridinize girerse: Korna çalın ve SAĞA kırın; çarpmak zorundaysanız çalı gibi yumuşak bir şeye yandan sıyırın. Önünüze GEYİK çıkarsa: Direksiyonu ASLA kırmayın (don't swerve)! Şeridinizde kalın, sert fren yapın ve durduktan sonra kenara çekin (Michigan'da yılda ~60.000 geyik kazası olur).",
          enText: "Brakes fail: Pump pedal, ease parking brake while downshifting. Gas sticks: Shift to Neutral, steer to escape path, brake firmly. Oncoming car in lane: Steer right, side-swipe soft object if needed. Deer in lane: Do NOT swerve—brake firmly, then steer off after stopping."
        },
        {
          id: "wea-6",
          tag: "Polis & Kaza",
          trTitle: "Polis Durdurduğunda ve Kaza Anında Yapılacaklar",
          trBody: "POLİS DURDURURSA: Hemen sağa çekip durun, kemeriniz takılı araçta kalın, hava karanlıksa iç ışığı (interior light) yakın, ellerinizi direksiyonun üstünde görünür tutun ve torpidoya/cebinize uzanmadan önce memura izin isteyerek nerede olduğunu söyleyin. KAZA OLURSA: Olay yerini ASLA terk etmeyin! Yaralı yoksa ve araçlar hareket edebiliyorsa yoldan çekin; edemiyorsa dörtlüleri yakın, 911'i arayın ve bilgi paylaşın.",
          enText: "Pulled over: Pull right, stay inside buckled, turn interior light on at night, keep hands on wheel, ask before reaching for documents. Crashes: Never leave the scene, help injured, move cars out of traffic if safe, call 911, exchange info."
        }
      ]
    },
    {
      id: "parking-points",
      icon: "🅿️",
      titleTr: "10. Park Kuralları, Yasak Mesafeler, Puanlar ve Deneme Süresi",
      titleEn: "Parking Rules, Violations, Point System & Probation",
      descTr: "Tüm park mesafeleri (15/20/30/50/75/500 ft), yokuş tekerlek yönü ve ehliyet puanları.",
      items: [
        {
          id: "prk-1",
          tag: "Park Teknikleri",
          trTitle: "Kaldırım Mesafesi (12 İnç), Paralel Park ve Çıkış",
          trBody: "Sokakta park ederken aracınız kaldırımdan en fazla 12 İNÇ (30 cm) uzakta olmalıdır. Açılı (angled) park yerlerine yalnızca gidiş yönünden girilir. Paralel parkta öndeki aracın yanına 2–5 feet boşlukla hizalanıp 45° açıyla geri girin. Park yerinden çıkarken aynaları kontrol edip omuz üzerinden kör noktaya bakın; kapıyı açmadan önce bisikletlileri kontrol edin.",
          enText: "When parking on a street, be within 12 inches of the curb. Before pulling out of a parallel spot, check side mirrors and look over your shoulder for traffic, bikes, and pedestrians. Watch for cyclists before opening your door.",
          images: [{"src": "assets/diagrams/parking-parallel.png", "captionTr": "Resmi Rehber (Sayfa 68): S-manevrası ile 4 adımda paralel park"}, {"src": "assets/diagrams/parking-backup.png", "captionTr": "Resmi Rehber (Sayfa 67): Park yerine geri geri (back-up) park etme"}]
        },
        {
          id: "prk-2",
          tag: "Yokuşta Park",
          trTitle: "Yokuşta Tekerlek Yönü (Hill Parking)",
          trBody: "Araç kayarsa trafiğe değil kaldırıma doğru kaysın diye: Kaldırım varsa YOKUŞ YUKARI (uphill) tekerlekleri kaldırımdan DIŞARI (sola) çevirin. YOKUŞ AŞAĞI (downhill) tekerlekleri kaldırıma DOĞRU (sağa) çevirin. Kaldırım taşı YOKSA hem yokuş yukarı hem yokuş aşağıda tekerlekleri SAĞA (yol dışına) çevirin. Daima el frenini (parking brake) çekin!",
          enText: "Parking downhill: Turn wheels toward the curb. Parking uphill with curb: Turn wheels away from the curb. No curb: Turn wheels to the right (off the road). Always set your parking brake.",
          svgDiagram: "hill-parking"
        },
        {
          id: "prk-3",
          tag: "Park Yasakları",
          trTitle: "Kritik Park Yasak Mesafeleri (Sınavda Çok Sorulur!)",
          trBody: "ASLA park edilmez: Yangın musluğuna (fire hydrant) 15 FEET içinde; işaretsiz kavşağa 15 FEET içinde; yaya geçitli kavşağa 20 FEET içinde; itfaiye istasyonu çıkışına aynı tarafta 20 FEET, karşı tarafta 75 FEET içinde; trafik ışığı, stop veya uyarı tabelasına 30 FEET içinde; demiryolu geçidine 50 FEET içinde; yangın/kaza yerine 500 FEET içinde. Ayrıca garaj girişi (driveway) önü, kaldırım, köprü/tünel, bisiklet şeridi ve izinsiz engelli yerine park yasaktır.",
          enText: "Never park: within 15 ft of fire hydrant or unmarked intersection; 20 ft of intersection crosswalk; 30 ft of traffic signal/stop/warning sign; 50 ft of railroad crossing; 20 ft same side / 75 ft opposite side of fire station driveway; 500 ft of fire/crash scene; or in front of a driveway.",
          images: [{"src": "assets/diagrams/parking-disability.png", "captionTr": "Resmi Rehber (Sayfa 69): Engelli park alanı ve tabela örnekleri"}]
        },
        {
          id: "prk-4",
          tag: "Puan & Deneme",
          trTitle: "Michigan Ceza Puanları (2 Yıl / 12 Puan) ve 3 Yıl Deneme Süresi",
          trBody: "Trafik cezası puanları sicilde 2 YIL kalır; 2 yıl içinde 12+ puan birikirse yeniden sınava (reexamination) çağrılırsınız. 6 puan: Alkollü/dikkatsiz tehlikeli sürüş, kaza yerinden kaçma, polisten kaçma. 4 puan: 16+ mph hız aşımı, yarış, 21 yaş altı alkol. 3 puan: Kırmızı ışık/Stop geçme, 11–15 mph hız aşımı, okul otobüsünde durmama. 2 puan: 6–10 mph hız aşımı, açık alkol kabı. 1 puan: 1–5 mph hız aşımı. Yeni sürücüler en az 3 YIL deneme süresindedir (probation); bitmesi için son 10 ayı kesintisiz ceza, kusurlu kaza veya askıya alma olmadan geçirmelisiniz.",
          enText: "Points stay for 2 years; 12+ points in 2 years triggers reexamination. 6 pts: OWI/reckless/leaving crash/fleeing. 4 pts: 16+ mph over, drag racing, any alcohol under 21. 3 pts: red light/stop sign, 11-15 mph over, school bus. 2 pts: 6-10 mph over, open alcohol. 1 pt: 1-5 mph over. Probation lasts at least 3 years (last 10 months must be violation/crash-free)."
        }
      ]
    }
  ],

  signs: [
    { id: "stop", category: "regulatory", shape: "octagon", label: "STOP", en: "Stop Sign", tr: "Tam Dur! Durma çizgisinden veya yaya geçidinden önce aracı tamamen durdurun.", tip: "Sekizgen (Octagon) şekil her zaman STOP demektir." },
    { id: "yield", category: "regulatory", shape: "triangle", label: "YIELD", en: "Yield", tr: "Yol Ver! Yavaşlayın, gerekirse durun ve diğer araçlara/yayalara öncelik verin.", tip: "Ters üçgen şekil her zaman YIELD demektir." },
    { id: "do-not-enter", category: "regulatory", shape: "circle-red", label: "DO NOT ENTER", en: "Do Not Enter", tr: "Giriş Yasak! Bu yönden yola veya çıkış rampasına girmeyin.", tip: "Ters yön veya otoyol çıkış rampası başında görülür." },
    { id: "wrong-way", category: "regulatory", shape: "rect-red", label: "WRONG WAY", en: "Wrong Way", tr: "Ters Yön! Yanlış yönde gidiyorsunuz, hemen güvenli şekilde durup dönün.", tip: "Do Not Enter işaretini geçtiyseniz görürsünüz." },
    { id: "one-way", category: "regulatory", shape: "rect-black", label: "ONE WAY →", en: "One Way", tr: "Tek Yön! Trafik yalnızca ok yönünde akar.", tip: "Michigan'da yasak tabelası yoksa kırmızı ışıkta tam durup yol verdikten sonra tek yönlü bir yola sola dönüş yapılabilir." },
    { id: "speed-limit", category: "regulatory", shape: "rect-white", label: "SPEED LIMIT 55", en: "Speed Limit", tr: "Azami Hız Sınırı! Bu hızın üzerine çıkmayın.", tip: "Dikey siyah-beyaz dikdörtgenler yasal zorunluluk (regulatory) bildirir." },
    { id: "no-turn-red", category: "regulatory", shape: "rect-white", label: "NO TURN ON RED", en: "No Turn on Red", tr: "Kırmızı Işıkta Dönüş Yasak! Yeşil yanana kadar bekleyin.", tip: "Bu tabela yoksa kırmızıda tam durduktan sonra sağa dönebilirsiniz." },
    { id: "no-u-turn", category: "regulatory", shape: "rect-prohibit", label: "U", en: "No U-Turn", tr: "U Dönüşü Yasak!", tip: "Kırmızı daire ve çapraz çizgi yasaklama anlamına gelir." },
    { id: "school", category: "school", shape: "pentagon", label: "SCHOOL", en: "School Zone / Crossing", tr: "Okul Bölgesi / Geçidi! Yavaşlayın ve öğrencilere dikkat edin.", tip: "Beşgen (pentagon) ve fosforlu sarı-yeşil renk okul bölgesi işaretidir." },
    { id: "railroad-ahead", category: "railroad", shape: "circle-yellow", label: "R R", en: "Railroad Crossing Ahead", tr: "İleride Demiryolu Geçidi! Yavaşlayın, iki yöne bakın, rayda durmayın.", tip: "Yuvarlak sarı tabela 'ileride demiryolu var' uyarısıdır." },
    { id: "railroad-crossbuck", category: "railroad", shape: "crossbuck", label: "RAILROAD CROSSING", en: "Railroad Crossing (Crossbuck)", tr: "Demiryolu Geçidi! Rayların hemen öncesinde bulunur; tren geliyorsa durun.", tip: "X şeklindeki (Crossbuck) beyaz tabela tam geçit noktasını gösterir." },
    { id: "no-passing", category: "warning", shape: "pennant", label: "NO PASSING ZONE", en: "No Passing Zone", tr: "Sollama Yasak Bölgesi! Önünüzdeki aracı geçmeyin.", tip: "Yolun SOL tarafında yer alan yatay üçgen (flama/pennant) şekilli tek işarettir." },
    { id: "merge", category: "warning", shape: "diamond", label: "MERGE ↱", en: "Merging Traffic", tr: "Katılan Trafik! Sağdan veya soldan ana yola katılan araçlar var.", tip: "Sarı eşkenar dörtgen (diamond) genel uyarı/tehlike bildirir." },
    { id: "slippery", category: "warning", shape: "diamond", label: "SLIPPERY WHEN WET", en: "Slippery When Wet", tr: "Islakken Kaygan Yol! Yağmurda hızınızı azaltın.", tip: "Sarı uyarı işareti." },
    { id: "two-way", category: "warning", shape: "diamond", label: "⇅ TWO-WAY TRAFFIC", en: "Two-Way Traffic", tr: "İki Yönlü Trafik! Karşıdan araç geliyor, sağ şeritte kalın.", tip: "Tek yönlü yoldan iki yönlü yola geçişte görülür." },
    { id: "divided-ends", category: "warning", shape: "diamond", label: "DIVIDED HWY ENDS", en: "Divided Highway Ends", tr: "Bölünmüş Yol Bitiyor! İleride iki yönlü trafik başlıyor.", tip: "Orta refüj sona eriyor, karşıdan gelen trafiğe dikkat edin." },
    { id: "pedestrian", category: "school", shape: "diamond-fluo", label: "YAYA GEÇİDİ", en: "Pedestrian Warning", tr: "Yaya Geçidi Uyarısı! Yayalara yol verin.", tip: "Fosforlu sarı-yeşil renk okul, yaya ve bisiklet uyarılarında kullanılır." },
    { id: "road-work", category: "construction", shape: "diamond-orange", label: "ROAD WORK AHEAD", en: "Road Work Ahead", tr: "İleride Yol Çalışması! Yavaşlayın (varsayılan 45 mph, cezalar iki katıdır).", tip: "Turuncu renk her zaman inşaat/yol bakım bölgesi demektir." },
    { id: "incident-pink", category: "construction", shape: "diamond-pink", label: "LANE ENDS INCIDENT", en: "Lane Ends Due to Incident", tr: "Acil Durum / Kaza Nedeniyle Şerit Kapanması!", tip: "Fosforlu pembe (Fluorescent pink) acil veya plansız yol olaylarını bildirir." },
    { id: "slow-moving", category: "warning", shape: "smv", label: "SMV", en: "Slow-Moving Vehicle", tr: "Yavaş Giden Araç (25 mph altı: traktör, at arabası, iş makinesi).", tip: "Kırmızı kenarlı turuncu üçgen." },
    { id: "interstate", category: "routes", shape: "shield", label: "I-75", en: "Interstate Route Marker", tr: "Eyaletler Arası Otoyol (Interstate Freeway) Tabelası.", tip: "Kırmızı-beyaz-mavi kalkan (shield) şeklindedir." },
    { id: "us-route", category: "routes", shape: "badge", label: "US 23", en: "U.S. Highway Route Marker", tr: "ABD Ulusal Karayolu (U.S. Highway) Tabelası.", tip: "Beyaz zemin üstüne siyah yazılı rozet şeklindedir." },
    { id: "state-route", category: "routes", shape: "state-diamond", label: "M 14", en: "Michigan State Highway Marker", tr: "Michigan Eyalet Yolu (State Highway) Tabelası.", tip: "Beyaz eşkenar dörtgen (diamond) içinde siyah yazı." },
    { id: "county-route", category: "routes", shape: "county-pentagon", label: "CR 42", en: "County Route Marker", tr: "İlçe Yolu (County Route) Tabelası.", tip: "Mavi beşgen içinde sarı yazı." }
  ],

  signChallenge54: [
    { num: 1, en: "Lane ends due to incident", tr: "Olay/kaza nedeniyle şerit bitiyor (Pembe)" },
    { num: 2, en: "Gas", tr: "Benzin istasyonu (Mavi hizmet tabelası)" },
    { num: 3, en: "Exit", tr: "Otoyol çıkışı (Yeşil yön tabelası)" },
    { num: 4, en: "Bridge ices before road", tr: "Köprü yoldan önce buzlanır" },
    { num: 5, en: "One way", tr: "Tek yön" },
    { num: 6, en: "Speed limit", tr: "Hız sınırı" },
    { num: 7, en: "Cultural or recreational place of interest", tr: "Kültürel veya dinlenme/park alanı (Kahverengi)" },
    { num: 8, en: "School", tr: "Okul bölgesi (Beşgen)" },
    { num: 9, en: "Directional information", tr: "Yön ve mesafe bilgisi (Yeşil)" },
    { num: 10, en: "Reserved parking for people with disabilities", tr: "Engelli sürücüler için ayrılmış park yeri" },
    { num: 11, en: "State route marker", tr: "Eyalet yolu tabelası" },
    { num: 12, en: "Parking permitted", tr: "Park izni (Yeşil yazılı beyaz tabela)" },
    { num: 13, en: "Stop sign", tr: "Dur (Stop) tabelası" },
    { num: 14, en: "Yield", tr: "Yol ver (Yield) tabelası" },
    { num: 15, en: "No turn on red", tr: "Kırmızı ışıkta dönüş yasak" },
    { num: 16, en: "No right turn", tr: "Sağa dönüş yasak" },
    { num: 17, en: "No U turn", tr: "U dönüşü yasak" },
    { num: 18, en: "Intersection lane control", tr: "Kavşak şerit yönü kontrolü" },
    { num: 19, en: "Center lane left turn only", tr: "Orta şerit sadece sola dönüş içindir" },
    { num: 20, en: "Do not pass", tr: "Sollama yapmayın" },
    { num: 21, en: "Pass with care", tr: "Dikkatli sollayın" },
    { num: 22, en: "Keep left", tr: "Soldan gidin / solda kalın" },
    { num: 23, en: "Do not enter", tr: "Giriş yasak" },
    { num: 24, en: "Authorized vehicles only", tr: "Sadece yetkili araçlar" },
    { num: 25, en: "Wrong way", tr: "Ters yön" },
    { num: 26, en: "No trucks allowed", tr: "Kamyon giremez" },
    { num: 27, en: "Railroad crossing", tr: "Demiryolu geçidi (Crossbuck)" },
    { num: 28, en: "Rest area", tr: "Dinlenme alanı (Mavi)" },
    { num: 29, en: "School crossing", tr: "Okul geçidi" },
    { num: 30, en: "Slow-moving vehicle", tr: "Yavaş giden araç (25 mph altı)" },
    { num: 31, en: "Road turns left ahead", tr: "İleride yol sola dönüyor" },
    { num: 32, en: "Successive turns ahead", tr: "İleride art arda virajlar" },
    { num: 33, en: "Winding curve ahead, limit speed", tr: "İleride kıvrımlı yol, hızı azaltın" },
    { num: 34, en: "Railroad crossing ahead", tr: "İleride demiryolu geçidi (Yuvarlak RR)" },
    { num: 35, en: "Bicyclist warning", tr: "Bisikletli çıkabilir uyarısı" },
    { num: 36, en: "Pedestrian warning", tr: "Yaya geçidi uyarısı" },
    { num: 37, en: "Pass obstruction on either side", tr: "Engelin her iki yanından da geçebilirsiniz" },
    { num: 38, en: "Low overhead clearance", tr: "Alçak üst geçit / yükseklik sınırı" },
    { num: 39, en: "Exit with advisory speed", tr: "Tavsiye hız limitli otoyol çıkışı" },
    { num: 40, en: "No passing zone", tr: "Sollama yasak bölgesi (Flama)" },
    { num: 41, en: "Intersection ahead", tr: "İleride kavşak" },
    { num: 42, en: "Side road ahead", tr: "İleride yan yol bağlantısı" },
    { num: 43, en: "Roundabout ahead", tr: "İleride döner kavşak" },
    { num: 44, en: "Road work ahead", tr: "İleride yol çalışması (Turuncu)" },
    { num: 45, en: "Stop ahead", tr: "İleride DUR (Stop) tabelası var" },
    { num: 46, en: "Yield ahead", tr: "İleride YOL VER (Yield) tabelası var" },
    { num: 47, en: "Merging traffic", tr: "Yola katılan trafik" },
    { num: 48, en: "Lane ends merge left", tr: "Şerit bitiyor, sola katılın" },
    { num: 49, en: "Divided highway ends", tr: "Bölünmüş yol sona eriyor" },
    { num: 50, en: "Two-way traffic", tr: "İki yönlü trafik" },
    { num: 51, en: "Hill", tr: "Dik yokuş / eğim uyarısı" },
    { num: 52, en: "Slippery when wet", tr: "Islakken kaygan yol" },
    { num: 53, en: "Right lane ends", tr: "Sağ şerit sona eriyor" },
    { num: 54, en: "Bicyclist and pedestrian warning", tr: "Bisikletli ve yaya geçidi uyarısı" }
  ],

  dashboardLights: [
    { icon: "🛠️", en: "Check engine", tr: "Motor arıza ışığı — Motor veya emisyon sisteminde sorun var, servise gösterin." },
    { icon: "🔋", en: "Check battery", tr: "Akü / Şarj uyarısı — Şarj sistemi veya alternatör arızalı olabilir." },
    { icon: "🛢️", en: "Check oil", tr: "Yağ basıncı uyarısı — Motor yağı kritik seviyede düşük; güvenli yerde hemen durun." },
    { icon: "🛑", en: "Anti-lock braking system (ABS)", tr: "ABS fren sistemi uyarısı — Normal frenler çalışsa da acil kayma önleme devrede olmayabilir." },
    { icon: "⏱️", en: "Cruise control", tr: "Hız sabitleyici açık — Araç belirlenen hızda sabit ilerliyor." },
    { icon: "⚠️", en: "Brake system alert", tr: "Fren sistemi uyarısı — El freni çekili olabilir veya fren hidroliği/sistemi arızalıdır." },
    { icon: "🎈", en: "Air bag warning", tr: "Hava yastığı uyarısı — Kaza anında hava yastığı açılmayabilir, kontrol ettirin." },
    { icon: "🛞", en: "Low tire pressure", tr: "Düşük lastik basıncı (TPMS) — Lastiklerden birinin havası inik." },
    { icon: "↔️", en: "Left and right turn signals", tr: "Sol ve sağ sinyal göstergesi — Dönüş veya dörtlü ikaz ışığının yandığını gösterir." },
    { icon: "💡", en: "High beams", tr: "Uzun farlar açık — Karşıdan araç gelirken 500 feet içinde kısaya indirmeyi unutmayın." }
  ],

  glossary: [
    { en: "Yield", tr: "Yol vermek (öncelik tanımak)", exEn: "Yield to oncoming traffic before turning left.", exTr: "Sola dönmeden önce karşıdan gelen trafiğe yol verin." },
    { en: "Right-of-way", tr: "Geçiş üstünlüğü / Geçiş hakkı", exEn: "The vehicle on the right has the right-of-way.", exTr: "Sağdaki aracın geçiş üstünlüğü vardır." },
    { en: "Merge", tr: "Trafiğe katılmak / Şerit birleşmesi", exEn: "Match freeway speed before you merge.", exTr: "Trafiğe katılmadan önce otoyol hızına ulaşın." },
    { en: "Blind spot", tr: "Kör nokta (aynalardan görünmeyen alan)", exEn: "Always check your blind spot over your shoulder.", exTr: "Her zaman omuz üzerinden kör noktanızı kontrol edin." },
    { en: "Crosswalk", tr: "Yaya geçidi", exEn: "Stop before the crosswalk for pedestrians.", exTr: "Yayalar için yaya geçidinden önce durun." },
    { en: "Pedestrian", tr: "Yaya", exEn: "Yield to pedestrians in marked or unmarked crosswalks.", exTr: "İşaretli veya işaretsiz geçitlerdeki yayalara yol verin." },
    { en: "Intersection", tr: "Kavşak / Yol kesişimi", exEn: "Never change lanes inside an intersection.", exTr: "Kavşak içinde asla şerit değiştirmeyin." },
    { en: "Uncontrolled intersection", tr: "Işıksız ve tabelasız kavşak", exEn: "Slow down at an uncontrolled intersection and yield to the right.", exTr: "Kontrolsüz kavşakta yavaşlayın ve sağdakine yol verin." },
    { en: "Oncoming traffic", tr: "Karşıdan gelen trafik", exEn: "Wait for oncoming traffic to clear before turning.", exTr: "Dönmeden önce karşıdan gelen trafiğin geçmesini bekleyin." },
    { en: "Curb", tr: "Kaldırım kenarı / Bordür taşı", exEn: "Park within 12 inches of the curb.", exTr: "Kaldırımdan en fazla 12 inç uzağa park edin." },
    { en: "Median", tr: "Orta refüj (iki yönü ayıran bölme)", exEn: "Use the median crossover for a Michigan Left.", exTr: "Michigan Left için orta refüjdeki geçişi kullanın." },
    { en: "Physical barrier", tr: "Fiziksel bariyer (beton/çim orta refüj)", exEn: "Opposite traffic need not stop for a school bus across a physical barrier.", exTr: "Fiziksel bariyerin karşı tarafındaki trafik okul otobüsü için durmak zorunda değildir." },
    { en: "Divided highway", tr: "Bölünmüş yol / otoyol", exEn: "Be alert when a divided highway ends.", exTr: "Bölünmüş yol sona ererken dikkatli olun." },
    { en: "Shoulder", tr: "Yol banketi (emniyet şeridi)", exEn: "Never drive on the shoulder to pass.", exTr: "Sollama yapmak için asla banketi kullanmayın." },
    { en: "Acceleration lane", tr: "Otoyola giriş hızlanma şeridi", exEn: "Use the acceleration lane to match freeway speed.", exTr: "Otoyol hızına ulaşmak için hızlanma şeridini kullanın." },
    { en: "Deceleration lane", tr: "Otoyoldan çıkış yavaşlama şeridi", exEn: "Slow down in the deceleration lane, not the freeway lane.", exTr: "Otoyol şeridinde değil, yavaşlama şeridinde yavaşlayın." },
    { en: "Advisory speed", tr: "Tavsiye edilen viraj/rampa hızı (sarı tabela)", exEn: "Follow the yellow advisory speed sign on exit ramps.", exTr: "Çıkış rampalarındaki sarı tavsiye hız tabelasına uyun." },
    { en: "Hydroplaning", tr: "Su kızaklaması (lastiğin su üstünde kayması)", exEn: "Slow down in rain to reduce hydroplaning risk.", exTr: "Su kızaklaması riskini azaltmak için yağmurda yavaşlayın." },
    { en: "Black ice", tr: "Siyah buz (görünmez ince buz tabakası)", exEn: "Watch for black ice on bridges and overpasses.", exTr: "Köprü ve üst geçitlerde siyah buza dikkat edin." },
    { en: "Skidding", tr: "Aracın kayması / savrulması", exEn: "If skidding, take your foot off the gas and steer where you want to go.", exTr: "Savrulursanız gazdan çekip gitmek istediğiniz yöne çevirin." },
    { en: "Swerve", tr: "Ani direksiyon kırmak", exEn: "Do not swerve if a deer steps into your lane.", exTr: "Şeridinize geyik çıkarsa direksiyonu ani kırmayın." },
    { en: "Tailgating", tr: "Öndeki aracı çok yakından takip etmek", exEn: "Avoid tailgating; keep a 3-to-4 second gap.", exTr: "Yakın takipten kaçının; 3-4 saniye mesafe bırakın." },
    { en: "Following distance", tr: "Takip mesafesi", exEn: "Increase following distance to 6-8 seconds in rain.", exTr: "Yağmurda takip mesafesini 6-8 saniyeye çıkarın." },
    { en: "Rear-end crash", tr: "Arkadan çarpma kazası", exEn: "Distracted driving most often causes rear-end crashes.", exTr: "Dikkat dağınıklığı en sık arkadan çarpma kazalarına yol açar." },
    { en: "Fire hydrant", tr: "Yangın musluğu", exEn: "Never park within 15 feet of a fire hydrant.", exTr: "Yangın musluğuna 15 feet'ten yakın park etmeyin." },
    { en: "Driveway", tr: "Özel garaj/ev girişi", exEn: "Never park in front of a driveway, even for a minute.", exTr: "Bir dakikalığına bile garaj girişi önüne park etmeyin." },
    { en: "Pull over", tr: "Sağa çekip durmak", exEn: "Pull over to the right for emergency vehicles.", exTr: "Acil durum araçları için sağa çekip durun." },
    { en: "Move Over Law", tr: "Yol kenarı acil/bakım aracından şerit açma yasası", exEn: "Slow down 10 mph and move over for flashing utility/police vehicles.", exTr: "Işıklı bakım/polis araçları için 10 mph yavaşlayıp şerit değiştirin." },
    { en: "Passing", tr: "Sollama (önündeki aracı geçme)", exEn: "Solid double yellow lines mean no passing.", exTr: "Çift düz sarı çizgi sollama yasağı demektir." },
    { en: "Construction zone", tr: "Yol çalışması / İnşaat bölgesi", exEn: "Fines are doubled in construction zones.", exTr: "Yol çalışması bölgelerinde cezalar iki katına çıkar." },
    { en: "BAC (Blood Alcohol Content)", tr: "Kandaki alkol oranı", exEn: "Only time lowers your BAC; legal limit is 0.08%.", exTr: "BAC'yi sadece zaman düşürür; yasal sınır %0.08'dir." },
    { en: "OWI", tr: "Alkollü veya uyuşturucu etkisinde araç kullanma suçu", exEn: "You can be charged with OWI for visible impairment.", exTr: "Görünür etkilenme varsa OWI ile suçlanabilirsiniz." },
    { en: "Hands-free", tr: "Eller serbest (telefonu elde tutmadan)", exEn: "Michigan's Hands-Free Law bans holding a phone at a stoplight.", exTr: "Michigan yasası ışıkta bile elde telefon tutmayı yasaklar." },
    { en: "Low beams / High beams", tr: "Kısa farlar / Uzun farlar", exEn: "Dim high beams within 500 feet of oncoming traffic.", exTr: "Karşıdaki araca 500 feet kala uzun farları kısaya indirin." },
    { en: "Overdriving headlights", tr: "Far menzilinden hızlı sürerek duramama", exEn: "Slow down at night to avoid overdriving your headlights.", exTr: "Far mesafenizi aşmamak için gece hızınızı azaltın." },
    { en: "Uphill / Downhill", tr: "Yokuş yukarı / Yokuş aşağı", exEn: "Turn wheels away from the curb when parked uphill.", exTr: "Yokuş yukarı parkta tekerlekleri kaldırımdan dışarı çevirin." },
    { en: "Parallel parking", tr: "Paralel park (iki araç arasına yanaşma)", exEn: "Parallel parking is tested in the Basic Control Skills test.", exTr: "Paralel park temel kontrol becerileri sınavında ölçülür." },
    { en: "Roundabout", tr: "Döner kavşak", exEn: "Yield to traffic already in the roundabout.", exTr: "Döner kavşağın içindeki trafiğe yol verin." },
    { en: "Crossbuck", tr: "Demiryolu geçidindeki X şeklindeki tabela", exEn: "Look both ways at a railroad crossbuck.", exTr: "Demiryolu X tabelasında her iki yöne bakın." },
    { en: "Sharrow", tr: "Bisiklet ve araç ortak kullanım işareti", exEn: "A sharrow means cars and bicyclists share the lane.", exTr: "Sharrow şeridin bisikletlilerle paylaşıldığını gösterir." },
    { en: "Neutral", tr: "Boş vites (N)", exEn: "If your gas pedal sticks, shift into neutral.", exTr: "Gaz pedalı takılırsa vitesi boşa (Neutral) alın." },
    { en: "ABS (Anti-lock Braking System)", tr: "Kilitlenme önleyici fren sistemi", exEn: "With ABS, keep steady firm pressure on the brake pedal.", exTr: "ABS varsa fren pedalına sabit ve sıkı basın, pompalamayın." },
    { en: "Speedometer / Odometer", tr: "Hız göstergesi / Kilometre (mil) sayacı", exEn: "Check your speedometer when exiting the freeway.", exTr: "Otoyoldan çıkarken hız göstergenizi kontrol edin." },
    { en: "Lug nuts", tr: "Tekerlek bijon somunları", exEn: "At most one lug nut may be missing per wheel on the road test.", exTr: "Sınavda tekerlek başına en fazla bir bijon somunu eksik olabilir." },
    { en: "Temporary Instruction Permit (TIP)", tr: "Geçici sürücü eğitim izni", exEn: "Hold a TIP for 30 days before the road test (unless waived).", exTr: "Muaf tutulmadıkça yol testi öncesi TIP'yi 30 gün taşıyın." },
    { en: "Probation", tr: "Yeni sürücü deneme süresi (en az 3 yıl)", exEn: "The last 10 months of probation must be ticket- and crash-free.", exTr: "Deneme süresinin son 10 ayı cezasız ve kazasız geçmelidir." },
    { en: "Reexamination", tr: "Yeniden sürücü değerlendirme sınavı", exEn: "12 or more points in two years requires a reexamination.", exTr: "2 yılda 12+ puan yeniden sınava çağrılma sebebidir." },
    { en: "Funeral procession", tr: "Cenaze alayı", exEn: "Do not cut through a funeral procession marked with orange flags.", exTr: "Turuncu bayraklı cenaze alayının arasına girmeyin." },
    { en: "Rearview / Sideview mirror", tr: "İç dikiz aynası / Yan ayna", exEn: "The rearview mirror shows the center of the road behind you.", exTr: "İç dikiz aynası arkanızdaki yolun ortasını gösterir." },
    { en: "Car seat / Booster seat", tr: "Çocuk oto koltuğu / Yükseltici koltuk", exEn: "Children age 5 to 8 use a belt-positioning booster seat.", exTr: "5-8 yaş arası çocuklar kemerli yükseltici koltuk kullanır." }
  ]
};
