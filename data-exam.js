window.MI_EXAM_GUIDE = {
  writtenTest: {
    titleTr: "Yazılı Bilgi Sınavı Kuralları (Knowledge Test)",
    titleEn: "Written Knowledge Test Rules",
    summaryCards: [
      { label: "Toplam Soru", value: "50 Soru", sub: "25 Trafik Kuralı + 25 Trafik İşareti (Çoktan seçmeli)" },
      { label: "Geçme Barajı", value: "%80 Her Bölüm", sub: "Kurallardan en az 20/25 VE İşaretlerden en az 20/25 (Toplam 40/50)" },
      { label: "Giriş Seçenekleri", value: "Ofis veya Online", sub: "18+ yaş için SOS şubesinde veya web kameralı online sınav" },
      { label: "TIP Ücreti", value: "$25", sub: "Online sınavda ayrıca ~$6.50 platform işlem ücreti alınır" }
    ],
    details: [
      {
        id: "wt-format",
        titleTr: "Sınav Yapısı ve Puanlama",
        trBody: "Yetişkin (18 yaş ve üzeri) sürücü adayları için Michigan Secretary of State (SOS) yazılı bilgi sınavı toplam 50 çoktan seçmeli sorudan oluşur: 25 Trafik Kuralı (Operator) ve 25 Trafik İşareti (Road Signs). Geçmek için HER İKİ BÖLÜMDEN AYRI AYRI en az %80 (en az 20/25 kural VE en az 20/25 işaret = toplam en az 40/50 doğru) yapmanız gerekir. Bir bölümden 25/25 yapıp diğerinden 18/25 yaparsanız sınavdan kalırsınız.",
        enText: "The adult knowledge test has 50 multiple-choice questions: 25 Traffic Rules (Operator) and 25 Road Signs. You must score at least 80% on EACH section separately (at least 20/25 rules AND at least 20/25 signs, 40/50 total)."
      },
      {
        id: "wt-where",
        titleTr: "Sınava Nerede Girilir? (SOS Ofisi vs. Online)",
        trBody: "18 yaş ve üzeri yetişkinler yazılı sınava iki şekilde girebilir: (1) mi.gov/sosapply üzerinden randevu alıp doğrudan SOS şubesindeki bilgisayarda (kiosk) sınava girmek; (2) Resmi uzaktan sınav portalı (mi.gov/driversover18 / KnowTo Drive Online) üzerinden evden web kameralı gözetimli sınava girmek. Online sınavda yaklaşık $6.50 ek hizmet ücreti ödenir, sonuç anında çıkar ve günde en fazla 2 deneme yapılabilir.",
        enText: "Adults 18+ can take the written knowledge test in person at a Secretary of State office (mi.gov/sosapply) or online with a webcam through Michigan's proctored portal (mi.gov/driversover18, ~$6.50 vendor fee, up to 2 attempts per calendar day)."
      },
      {
        id: "wt-turkish",
        titleTr: "Türkçe Dil Durumu ve Yazılı Sınavda Tercüman Kuralı",
        trBody: "ÖNEMLİ: Michigan SOS bilgisayarlı sınav sisteminde 15'ten fazla yerleşik dil (İspanyolca, Arapça, Arnavutça, Rusça vb.) vardır ancak TÜRKÇE standart sistem dilleri arasında yer almamaktadır. Yazılı sınavda tercüman kullanmak isterseniz, önceden Michigan Department of State (MDOS) tarafından onaylanmış 'One-Time Volunteer Interpreter' (Tek Seferlik Gönüllü Tercüman) başvurusu yapılmalıdır. Onaysız arkadaş veya aile üyesi randevu günü gelip yazılı sınavı çeviremez! Tercüman için 'Application to Provide Volunteer Interpreter Services' formu ve tercümanın geçerli kimlik fotokopisi sınavdan önce MDOS'a gönderilmelidir. Bilgi için: MDOS-Access@Michigan.gov veya (888) SOS-MICH (767-6424).",
        enText: "Turkish is not natively built into the standard SOS testing kiosks or online portal. To use a translator for the written test, an Application to Provide Volunteer Interpreter Services and valid photo ID copy must be submitted and approved by MDOS in advance (MDOS-Access@Michigan.gov or 888-767-6424). Unapproved friends or family cannot translate the written test."
      }
    ]
  },

  processSteps: {
    titleTr: "Adım Adım Michigan Ehliyet Süreci (18 Yaş ve Üzeri)",
    titleEn: "Step-by-Step Licensing Process (Ages 18+)",
    paths: [
      {
        id: "path2",
        badge: "Path 2 — İlk Kez Ehliyet Alacaklar (18+)",
        steps: [
          { step: 1, title: "Çalışma (Sürücü Kursu Zorunlu Değil)", desc: "18 yaş ve üzeri için sürücü kursu (Driver's Ed) zorunlu değildir. 'What Every Driver Must Know' (Bölüm 2) üzerinden kendi başınıza hazırlanabilirsiniz." },
          { step: 2, title: "Yazılı Bilgi Sınavını Geçme", desc: "Online (mi.gov/driversover18) veya SOS şubesinde 50 soruluk yazılı sınavdan en az 40 doğru (%80) yaparak geçin." },
          { step: 3, title: "SOS Randevusu ve TIP (Geçici İzin) Alma", desc: "mi.gov/sosapply üzerinden randevu alın. Orijinal belgelerinizi götürün, göz muayenesinden (vision screening) geçin, sağlık sorularını yanıtlayın, fotoğraf çektirin ve $25 ödeyip Temporary Instruction Permit (TIP) alın. TIP 180 gün geçerlidir, resmi kimlik yerine geçmez ve SADECE ehliyetli bir yetişkin gözetiminde araç sürmenize izin verir." },
          { step: 4, title: "En Az 30 Gün Pratik Yapma", desc: "Direksiyon sınavına girmeden önce TIP ile ehliyetli bir yetişkin eşliğinde en az 30 gün pratik sürüş yapmanız gerekir." },
          { step: 5, title: "Direksiyon Becerileri Sınavı (Driving Skills Test)", desc: "Yetkili özel sınav merkezlerinden (mi.gov/drivertestlocations) randevu alıp 3 aşamalı direksiyon sınavını geçin." },
          { step: 6, title: "Geçici Belge ve Kalıcı Ehliyet", desc: "Sınav görevlisinin verdiği kağıt belge (receipt) tek başına ehliyet değildir! mi.gov/sosonline hesabınıza giriş yapıp geçici sürücü belgenizi (temporary operator license) yazdırın. Kalıcı kartınız 60 gün içinde postayla adresinize gönderilir." }
        ]
      },
      {
        id: "path3",
        badge: "Path 3 — Türkiye Ehliyeti Olanlar İçin Kritik Avantaj!",
        highlight: true,
        steps: [
          { step: 1, title: "Sınav Muafiyeti Sadece 4 Yer İçin Geçerli", desc: "Sınavsız doğrudan ehliyet değişimi yalnızca diğer ABD eyaletleri, Kanada, Almanya ve Güney Kore ehliyetleri için geçerlidir. Türkiye ehliyetiniz varsa yazılı sınav, göz testi ve direksiyon sınavına girmeniz gerekir." },
          { step: 2, title: "30 Gün Bekleme Süresi Muafiyeti (ÇOK ÖNEMLİ İPUCU)", desc: "SOS ofisine giderken geçerli Türkiye ehliyetinizi VE resmi İngilizce tercümesini (English translation) yanınızda götürün! 2026 resmi rehberine (Sayfa 14 ve 77) göre daha önce ehliyet sahibi olanlar için SOS personeli 30 günlük zorunlu TIP pratik süresini KALDIRABİLİR (waive). Böylece 30 gün beklemeden direksiyon sınavına girebilirsiniz." },
          { step: 3, title: "Tek Geçerli Ehliyet Kuralı", desc: "Michigan sürücü belgenizi aldığınızda yalnızca tek bir geçerli ehliyet taşımanıza izin verilir; mevcut eski ehliyetiniz iptal edilip size iade edilir." }
        ]
      }
    ]
  },

  sosDocuments: {
    titleTr: "SOS Ofisine Götürülecek Orijinal Belgeler (Form SOS-428)",
    noteTr: "UYARI: Tüm belgeler ORİJİNAL olmak zorundadır; fotokopi veya faks kabul edilmez. İsim değişikliği varsa (evlilik/boşanma) resmi belgeyi de götürün.",
    groups: [
      {
        id: "doc-ssn",
        title: "1. Sosyal Güvenlik Numarası (SSN) Kanıtı (1 belge)",
        items: [
          { id: "ssn-card", label: "Social Security Card (Sosyal Güvenlik Kartı)", en: "Social Security card" },
          { id: "ssn-w2", label: "W-2 formu veya son 4 hanesi görünen maaş bordrosu (Pay stub)", en: "W-2 or pay stub with last 4 digits of SSN" },
          { id: "ssn-inelig", label: "SSN'ye uygun değilseniz SSA'dan alınan resmi uygunsuzluk yazısı (SOS-428 kurallarına göre)", en: "SSA ineligibility letter (if applicable per SOS-428)" }
        ]
      },
      {
        id: "doc-legal",
        title: "2. ABD'de Yasal Bulunma (Legal Presence) Kanıtı (1 belge)",
        items: [
          { id: "leg-pass", label: "Geçerli ABD Pasaportu veya Green Card (Permanent Resident Card)", en: "Valid U.S. passport or Permanent Resident Card" },
          { id: "leg-birth", label: "Mühürlü ABD Doğum Belgesi (Certified birth certificate)", en: "Certified birth certificate with raised seal" },
          { id: "leg-visa", label: "Diğer geçerli göçmenlik/vize belgeleri (I-94, I-20, DS-2019, EAD vb. — tam liste: mi.gov/sos428)", en: "Valid immigration/visa documents per Form SOS-428" }
        ]
      },
      {
        id: "doc-id",
        title: "3. Kimlik Kanıtı (Proof of Identity) (1 belge)",
        items: [
          { id: "id-pass", label: "Geçerli yabancı pasaport (vize/I-94 ile) veya ABD/Kanada ehliyeti/kimliği (<4 yıl süreli)", en: "Valid passport or qualifying ID card" },
          { id: "id-mar", label: "Soyadı değişikliği varsa Evlilik Cüzdanı veya Mahkeme Kararı", en: "Marriage license, divorce decree, or court order (for name change)" }
        ]
      },
      {
        id: "doc-res",
        title: "4. Michigan İkamet Kanıtı — Son 90 Gün Tarihli (EN AZ 2 BELGE)",
        items: [
          { id: "res-util", label: "Elektrik, su, doğalgaz veya internet faturası (Utility bill — son 90 gün)", en: "Utility bill dated within last 90 days" },
          { id: "res-bank", label: "Banka veya kredi kartı ekstresi (Bank/credit card statement — son 90 gün)", en: "Credit card or bank statement dated within last 90 days" },
          { id: "res-lease", label: "Kira sözleşmesi (Lease agreement) veya tapu/mortgage belgesi", en: "Lease agreement" }
        ]
      },
      {
        id: "doc-tr",
        title: "5. Türkiye Ehliyeti Olanlar İçin (Path 3)",
        items: [
          { id: "tr-lic", label: "Geçerli Türkiye Sürücü Belgesi (orijinal) + İngilizce Tercümesi", en: "Valid foreign driver's license with English translation" }
        ]
      }
    ]
  },

  roadTest: {
    titleTr: "Direksiyon Becerileri Sınavı Rehberi (Driving Skills Test — Bölüm 3)",
    titleEn: "Part 3: Driving Skills Test Guide",
    overviewCards: [
      { label: "Nerede Yapılır?", value: "Özel Test Merkezleri", sub: "SOS ofisinde DEĞİL! MDOS onaylı merkezlerden randevu alın (mi.gov/drivertestlocations). Aracı komisyonculara (facilitator) para ödemeyin." },
      { label: "Sıra ve Süre", value: "3 Aşamalı (~45-75 dk)", sub: "A: Araç Kontrolü (5 dk) → B: Park Alanı (10 dk) → C: Yol Testi (30-60 dk). Bir aşamadan kalırsanız sınav hemen biter!" },
      { label: "Direksiyonda Tercüman", value: "İZİN VAR! (18+ Yaş)", sub: "Resmi Rehber Sayfa 78: İngilizcede rahat değilseniz, sadece görevlinin komutlarını çevirmek için yanınızda 18+ yaş geçerli kimlikli bir tercüman getirebilirsiniz!" },
      { label: "Tekrar Sınav Hakkı", value: "24 Saatte 1 Kez", sub: "Kalırsanız 24 saat sonra yeniden randevu alabilirsiniz (belge/araç arızasında 24 saat bekleme yoktur). Tekrar girerken Bölüm A'dan baştan başlarsınız." }
    ],
    interpreterRuleTr: "ÇOK ÖNEMLİ KOLAYLIK (Rehber Sayfa 78): Yazılı sınavın aksine, DİREKSİYON SINAVINDA (Driving Skills Test) İngilizceniz zayıfsa yanınızda bir tercüman (örneğin eşiniz) getirebilirsiniz! Şartlar: Tercüman en az 18 yaşında olmalı ve sınav görevlisine geçerli ehliyet veya fotoğraflı kimlik göstermelidir. Tercüman yalnızca sınav görevlisinin talimatlarını çevirebilir; acil durum dışında ekstra yönlendirme veya ipucu vermesi yasaktır.",
    bringList: [
      "Güvenli ve sorunsuz çalışan bir araç (kendi aracınız, sigortalı/ruhsatlı ödünç araç veya sınav merkezinden kiralık araç)",
      "Geçerli araç sigortası belgesi (Proof of valid insurance)",
      "Güncel araç ruhsatı (Current vehicle registration) ve geçerli plaka (Valid license plate)",
      "En az 30 gün taşınmış (veya SOS tarafından muaf tutulmuş) geçerli TIP belgesi",
      "UYARI: Belgelerden biri eksikse sınava alınmazsınız ve sınav ücreti yanabilir."
    ],
    techRules: {
      allowed: [
        "Motor çalışınca otomatik devrede olan özellikler İZİNLİDİR:",
        "Geri görüş kamerası (Backup camera)",
        "Kör nokta uyarı ışıkları (Blind-spot indicator lights)",
        "Şerit takip uyarı alarmı (Lane-departure alarm)"
      ],
      notAllowed: [
        "Sürücünün manuel açtığı/kontrol ettiği sistemler YASAKTIR:",
        "Otomatik park yardımcısı (Parking-assist systems)",
        "360° dört yönlü kamera sistemleri (Four-way camera systems)",
        "Otonom sürüş özellikleri (Automated self-driving features)",
        "Sınav sırasında cep telefonu ve elektronik cihaz kullanımı kesinlikle yasaktır!"
      ]
    },
    sectionA: {
      title: "Bölüm A: Araç Güvenlik Kontrolü (~5 dakika)",
      desc: "Araç bu muayeneden geçemezse sınava başlanmaz! Sınav öncesi mutlaka tüm maddeleri kontrol edin:",
      checklist: [
        { id: "va-head", label: "Kısa ve uzun ön farlar (Headlights)", en: "Headlights" },
        { id: "va-tail", label: "Arka park lambaları (Taillights)", en: "Taillights" },
        { id: "va-sig", label: "Ön ve arka sağ/sol sinyaller (Turn signals front & rear)", en: "Turn signals (front & rear)" },
        { id: "va-brake", label: "Fren lambaları (1986+ araçlarda arka orta 3. fren lambası dahil)", en: "Brake lights (incl. center-mounted)" },
        { id: "va-muff", label: "Egzoz susturucusu (Muffler) ve süspansiyon", en: "Muffler and suspension" },
        { id: "va-wiper", label: "Ön camda görüşü engelleyen çatlak olmaması, silecek ve cam suyu", en: "Windshield, wipers and washers" },
        { id: "va-tire", label: "Lastikler sağlam, doğru basınçta ve diş derinliği 2/32 inçten fazla", en: "Tires inflated, tread > 2/32 inch" },
        { id: "va-lug", label: "Bijon somunları (Lug nuts — tekerlek başına en fazla 1 eksik olabilir)", en: "Lug nuts (max 1 missing per wheel)" },
        { id: "va-horn", label: "Frenler, korna (Horn) ve hız göstergesi (Speedometer)", en: "Brakes, horn, speedometer" },
        { id: "va-mir", label: "İç dikiz aynası ve sol yan ayna (Rearview & left sideview mirror)", en: "Rearview and left sideview mirror" },
        { id: "va-heat", label: "Kalorifer ve cam buğu çözücü (Heater / defroster)", en: "Heater/defroster" },
        { id: "va-door", label: "Tüm kapıların içeriden ve dışarıdan açılması, tüm emniyet kemerleri ve koltuklar", en: "Doors open inside/outside, safety belts & seats" }
      ]
    },
    sectionB: {
      title: "Bölüm B: Temel Kontrol Becerileri / Park Alanı (~10 dakika)",
      image: { src: "assets/diagrams/skills-test-b.png", captionTr: "Resmi Rehber (Sayfa 81–82): Bölüm B Geri Geri Park ve Paralel Park Egzersizleri" },
      passingRule: "GEÇME KURALI: Bu bölümde en fazla 6 hata puanı (error points) ile geçebilirsiniz. 7 veya daha fazla hata puanı alırsanız, dubalara sert vurursanız veya kontrolü kaybederseniz sınav burada biter ve yol testine çıkamazsınız.",
      exercises: [
        { num: 1, title: "Düz ve Kontrollü Durma (Stopping smoothly and accurately)", desc: "Aracı durma çizgisinin tam gerisinde sarsıntısız, mesafeyi doğru ayarlayarak ve çizgiyi taşmadan durdurun." },
        { num: 2, title: "Geri Geri Park Yerine Girme (Backing into a parking space)", desc: "Dubalarla/çizgilerle işaretlenmiş park alanına geri viteste, aynaları ve omuz kontrolünü kullanarak düzgünce yerleşin." },
        { num: 3, title: "Paralel Park (Parallel parking)", desc: "Belirlenen paralel park alanına kenarlara/dubalara çarpmadan, tek veya az düzeltme hamlesiyle paralel olarak park edin." }
      ]
    },
    sectionC: {
      title: "Bölüm C: Trafikte Yol Testi (Road Test — 30 ila 60 dakika)",
      desc: "Gerçek trafikte kurallara uyum, şerit takibi, dönüşler, otoyol katılımı/çıkışı ve çevre taraması ölçülür (genellikle 25 hata puanı sınırı vardır).",
      examinerTips: [
        "Kavşaklarda ve şerit değiştirirken kafanızı belirgin şekilde çevirip (head checks) omuz üzerinden kör nokta kontrolü yapın; sadece aynaya bakmak yetmez!",
        "Yeşil ışıkta önünüz boşken gereksiz yere durmayın.",
        "Sola dönüş için kavşak içinde beklerken ön tekerleklerinizi DÜZ tutun.",
        "Dönüş şeridine işaretli açılıştan girin (ne çok erken ne çok geç), şerit çizgilerinin üzerine basmayın.",
        "Döner kavşağa (roundabout) girerken yol verin, şerit değiştirmeyin, içeride durmayın, çıkarken sağ sinyal verin.",
        "Otoyola girerken hızlanma şeridinde trafik hızına ulaşın, kör nokta kontrolü yapıp girin; başkasına fren yaptırmayın.",
        "Otoyoldan çıkarken önce sağ sinyal verip çıkış (deceleration) şeridine girin, otoyol şeridinde değil çıkış şeridinde yavaşlayın.",
        "Okul otobüsünün kırmızı ışıkları yanıyorsa mutlaka durun; duran acil durum/bakım aracına karşı Move Over kuralını uygulayın.",
        "Demiryolu geçitlerinde iki yöne bakın, yavaşlayın, rayların üstünde ASLA vites değiştirmeyin ve durmayın."
      ],
      autoFailTriggers: [
        "Kendiniz, sınav görevlisi veya diğer sürücüler için tehlikeli bir durum yaratmak",
        "Güvenlik riski oluşturan bir trafik kuralını ihlal etmek (kırmızı ışık, stop ihlali, hız vb.)",
        "Kazayı önlemek için sınav görevlisinin direksiyona/frene müdahale etmek zorunda kalması",
        "İnsanları veya malları tehlikeye atacak şekilde araç kullanmak"
      ]
    }
  },

  resources: [
    { name: "Michigan Secretary of State Ana Sayfa", url: "https://mi.gov/sos", desc: "Tüm resmi ehliyet ve randevu hizmetleri" },
    { name: "Randevu ve Ön Başvuru (Pre-apply & Schedule)", url: "https://mi.gov/sosapply", desc: "SOS ofis ziyareti randevusu" },
    { name: "18+ Yaş Online Yazılı Sınav ve Rehber", url: "https://mi.gov/driversover18", desc: "Yetişkin başvuru adımları ve online yazılı sınav" },
    { name: "Online Hesap (Geçici Ehliyet Yazdırma)", url: "https://mi.gov/sosonline", desc: "Sınav sonrası geçici ehliyeti yazdırma ve durum takibi" },
    { name: "Yetkili Direksiyon Sınav Merkezleri", url: "https://mi.gov/drivertestlocations", desc: "Onaylı özel sınav işletmeleri listesi" },
    { name: "Kabul Edilen Belgeler Listesi (Form SOS-428)", url: "https://mi.gov/sos428", desc: "SSN, yasal statü, kimlik ve ikamet belgeleri tam listesi" },
    { name: "Erişilebilirlik ve Tercüman Desteği", url: "https://mi.gov/sosaccess", desc: "Tercüman / özel düzenleme talepleri — Tel: (888) SOS-MICH (767-6424)" }
  ]
};
