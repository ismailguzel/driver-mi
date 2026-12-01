window.MI_QUIZ_DATA = {
  questions: [
    // === 18 OFFICIAL "CHECK YOUR KNOWLEDGE" QUESTIONS (Manual Page 72) ===
    {
      id: "q01",
      section: "rules",
      official: true,
      qEn: "You've had a few drinks. Will coffee or food help lower your blood alcohol content (BAC)?",
      qTr: "Birkaç içki içtiniz. Kahve içmek veya yemek yemek kandaki alkol oranınızı (BAC) düşürmeye yardımcı olur mu?",
      options: [
        { en: "Yes, black coffee lowers BAC quickly", tr: "Evet, sade kahve BAC'yi hızla düşürür" },
        { en: "No, only time lowers BAC", tr: "Hayır, kandaki alkol oranını sadece zaman düşürür" },
        { en: "Yes, eating a heavy meal absorbs the alcohol", tr: "Evet, ağır yemek alkolü emer" },
        { en: "Yes, drinking water lowers BAC immediately", tr: "Evet, su içmek BAC'yi hemen düşürür" }
      ],
      correct: 1,
      expTr: "Resmi Cevap (Sayfa 72): Hayır, kandaki alkol oranını (BAC) yalnızca zaman düşürür. Kahve, yemek veya su alkolü vücuttan atmaz."
    },
    {
      id: "q02",
      section: "rules",
      official: true,
      qEn: "Using a cell phone while driving is dangerous because it is a:",
      qTr: "Araç kullanırken cep telefonu kullanmak tehlikelidir çünkü bu bir _______ sebebidir:",
      options: [
        { en: "Distraction", tr: "Dikkat dağınıklığı (Distraction)" },
        { en: "Helpful navigation tool", tr: "Faydalı navigasyon aracı" },
        { en: "Mechanical failure", tr: "Mekanik arıza" },
        { en: "Required communication", tr: "Zorunlu iletişim" }
      ],
      correct: 0,
      expTr: "Resmi Cevap (Sayfa 72): Araç kullanırken telefon kullanmak dikkat dağınıklığıdır (distraction) ve kaza riskini 4 kat artırır."
    },
    {
      id: "q03",
      section: "rules",
      official: true,
      qEn: "Which mirror helps you see the middle of the road behind you?",
      qTr: "Arkanızdaki yolun ortasını görmenize hangi ayna yardımcı olur?",
      options: [
        { en: "Only the left side mirror", tr: "Sadece sol yan ayna" },
        { en: "Only the right side mirror", tr: "Sadece sağ yan ayna" },
        { en: "Your rearview mirror", tr: "İç dikiz aynanız (Rearview mirror)" },
        { en: "Both side mirrors together", tr: "Her iki yan ayna birlikte" }
      ],
      correct: 2,
      expTr: "Resmi Cevap (Sayfa 72): İç dikiz aynanız (rearview mirror) arkanızdaki yolun ortasını gösterecek şekilde ayarlanmalıdır."
    },
    {
      id: "q04",
      section: "rules",
      official: true,
      qEn: "Two cars reach a four-way stop at the same time. The other car is to your left. Who goes first?",
      qTr: "İki araç dört yönlü dur (4-way stop) kavşağına aynı anda ulaştı. Diğer araç sizin solunuzda. İlk kim geçer?",
      options: [
        { en: "The car on your left goes first", tr: "Solunuzdaki araç ilk geçer" },
        { en: "The larger vehicle goes first", tr: "Büyük araç ilk geçer" },
        { en: "Whoever flashes headlights first", tr: "Farını ilk yakan ilk geçer" },
        { en: "You go first (the vehicle on the right goes first)", tr: "Siz ilk geçersiniz (sağdaki araç ilk geçer)" }
      ],
      correct: 3,
      expTr: "Resmi Cevap (Sayfa 72): Aynı anda kavşağa ulaşıldığında sağdaki araç ilk geçer. Diğer araç solunuzda olduğuna göre sağda olan sizsiniz, yani ilk siz geçersiniz."
    },
    {
      id: "q05",
      section: "rules",
      official: true,
      qEn: "You're turning left at a green light with no arrow. The light turns red while you're still in the intersection. Should you stop or finish your turn?",
      qTr: "Oku olmayan yeşil ışıkta sola dönüyorsunuz. Siz hala kavşağın içindeyken ışık kırmızıya döndü. Durmalı mısınız yoksa dönüşünüzü tamamlamalı mısınız?",
      options: [
        { en: "Stop immediately in the middle of the intersection", tr: "Kavşağın ortasında hemen durun" },
        { en: "Reverse back behind the stop line", tr: "Durma çizgisinin gerisine geri gidin" },
        { en: "Finish your turn and clear the intersection", tr: "Dönüşünüzü tamamlayın ve kavşağı boşaltın" },
        { en: "Wait until the next green light inside the intersection", tr: "Kavşak içinde bir sonraki yeşil ışığı bekleyin" }
      ],
      correct: 2,
      expTr: "Resmi Cevap (Sayfa 72): Işık kırmızıya döndüğünde zaten kavşağın içindeyseniz güvenli şekilde dönüşünüzü tamamlayın ve kavşağı boşaltın."
    },
    {
      id: "q06",
      section: "rules",
      official: true,
      qEn: "You're approaching an intersection with a stop sign and see pedestrians waiting to cross on the street corner. What should you do?",
      qTr: "Dur (Stop) tabelası olan bir kavşağa yaklaşıyorsunuz ve köşede karşıya geçmek için bekleyen yayalar görüyorsunuz. Ne yapmalısınız?",
      options: [
        { en: "Stop before the crosswalk and let pedestrians cross before continuing", tr: "Yaya geçidinden önce durun ve devam etmeden önce yayaların geçmesine izin verin" },
        { en: "Roll slowly through the crosswalk if they haven't stepped off the curb", tr: "Kaldırımdan inmedilerse yaya geçidinden yavaşça geçin" },
        { en: "Honk to warn them and turn quickly", tr: "Uyarmak için korna çalıp hızlıca dönün" },
        { en: "Stop on top of the crosswalk to block traffic", tr: "Trafiği kesmek için yaya geçidinin tam üzerinde durun" }
      ],
      correct: 0,
      expTr: "Resmi Cevap (Sayfa 72): Yaya geçidinden (crosswalk) ÖNCE durun ve devam etmeden önce yayaların karşıya geçmesini bekleyin."
    },
    {
      id: "q07",
      section: "rules",
      official: true,
      qEn: "A school bus in front of you stops with its red overhead lights flashing. How far behind the bus should you stop?",
      qTr: "Önünüzdeki bir okul otobüsü kırmızı tepe lambalarını yakıp söndürerek durdu. Otobüsün ne kadar gerisinde durmalısınız?",
      options: [
        { en: "At least 10 feet", tr: "En az 10 feet" },
        { en: "At least 20 feet", tr: "En az 20 feet" },
        { en: "At least 5 feet", tr: "En az 5 feet" },
        { en: "At least 50 feet", tr: "En az 50 feet" }
      ],
      correct: 1,
      expTr: "Resmi Cevap (Sayfa 72): Kırmızı ışıkları yanıp sönen bir okul otobüsünden en az 20 feet (yaklaşık 6 metre) geride durmalısınız."
    },
    {
      id: "q08",
      section: "rules",
      official: true,
      qEn: "You're driving behind a large truck and can't see the truck's mirrors. What does that mean?",
      qTr: "Büyük bir kamyonun arkasında sürüyorsunuz ve kamyonun aynalarını göremiyorsunuz. Bu ne anlama gelir?",
      options: [
        { en: "You are at a safe following distance", tr: "Güvenli takip mesafesindesiniz" },
        { en: "It is safe to pass on the right shoulder", tr: "Sağ banketten sollamak güvenlidir" },
        { en: "You're in the blind spot; increase your following distance", tr: "Kör noktadasınız; takip mesafenizi artırın" },
        { en: "The truck is speeding up", tr: "Kamyon hızlanıyor" }
      ],
      correct: 2,
      expTr: "Resmi Cevap (Sayfa 72): Kamyonun aynalarını göremiyorsanız kör noktasındasınız (driver can't see you). Takip mesafenizi artırın (en az 4 saniye)."
    },
    {
      id: "q09",
      section: "rules",
      official: true,
      qEn: "You're driving through a construction zone on a highway and there is no posted speed limit. How fast should you be driving?",
      qTr: "Otoyoldaki bir yol çalışması (inşaat) bölgesinden geçiyorsunuz ve hız limiti tabelası yok. En fazla ne kadar hızlı gitmelisiniz?",
      options: [
        { en: "No faster than 45 mph", tr: "45 mph'den hızlı olmamalı (en fazla 45 mph)" },
        { en: "70 mph", tr: "70 mph" },
        { en: "55 mph", tr: "55 mph" },
        { en: "65 mph", tr: "65 mph" }
      ],
      correct: 0,
      expTr: "Resmi Cevap (Sayfa 72): Başka bir hız limiti belirtilmedikçe yol çalışması bölgelerinde hız sınırı en fazla 45 mph'dir ve cezalar iki katıdır."
    },
    {
      id: "q10",
      section: "rules",
      official: true,
      qEn: "You're driving in the right lane of a freeway and notice a car trying to merge from an on-ramp. How can you help make this safer?",
      qTr: "Otoyolun sağ şeridinde gidiyorsunuz ve giriş rampasından bir aracın katılmaya çalıştığını görüyorsunuz. Bunu daha güvenli hale getirmek için ne yapabilirsiniz?",
      options: [
        { en: "Stop completely in the right lane to let them in", tr: "Girmesi için sağ şeritte tamamen durun" },
        { en: "Speed up so they cannot enter ahead of you", tr: "Önünüze girememesi için hızlanın" },
        { en: "Honk continuously to warn them", tr: "Uyarmak için sürekli korna çalın" },
        { en: "When possible, move one lane to the left to create a larger gap", tr: "Mümkün olduğunda katılan araç için boşluk açmak üzere bir şerit sola geçin" }
      ],
      correct: 3,
      expTr: "Resmi Cevap (Sayfa 72): Mümkünse ve güvenliyse bir şerit sola geçerek katılan araç için daha büyük bir boşluk oluşturun."
    },
    {
      id: "q11",
      section: "rules",
      official: true,
      qEn: "You're driving on the freeway and see a sharp curve up ahead. When and how much should you slow down?",
      qTr: "Otoyolda ilerliyorsunuz ve ileride keskin bir viraj görüyorsunuz. Ne zaman ve ne kadar yavaşlamalısınız?",
      options: [
        { en: "Slow down in the middle of the curve by braking hard", tr: "Virajın ortasında sert fren yaparak yavaşlayın" },
        { en: "Slow down before entering the curve; follow the yellow advisory speed sign if posted", tr: "Viraja girmeden önce yavaşlayın; varsa sarı tavsiye hız tabelasına uyun" },
        { en: "Maintain 70 mph through the curve", tr: "Viraj boyunca 70 mph hızı koruyun" },
        { en: "Speed up after entering the curve", tr: "Viraja girdikten sonra hızlanın" }
      ],
      correct: 1,
      expTr: "Resmi Cevap (Sayfa 72): Viraja girmeden ÖNCE yavaşlayın; ne kadar yavaşlayacağınız virajın keskinliğine bağlıdır ve varsa sarı tavsiye hız tabelasına uyulmalıdır."
    },
    {
      id: "q12",
      section: "rules",
      official: true,
      qEn: "You're exiting the freeway. When should you start slowing down: in the freeway lane or the deceleration lane?",
      qTr: "Otoyoldan çıkış yapıyorsunuz. Hızınızı ne zaman düşürmeye başlamalısınız: otoyol şeridinde mi yoksa yavaşlama (deceleration) şeridinde mi?",
      options: [
        { en: "In the freeway lane half a mile before the exit", tr: "Çıkıştan yarım mil önce otoyol şeridinde" },
        { en: "In the deceleration lane, not the freeway lane", tr: "Otoyol şeridinde değil, yavaşlama (deceleration) şeridinde" },
        { en: "Only after reaching the stop sign at the end of the ramp", tr: "Yalnızca rampanın sonundaki dur tabelasına ulaşınca" },
        { en: "While changing from the left lane to the right lane", tr: "Sol şeritten sağ şeride geçerken" }
      ],
      correct: 1,
      expTr: "Resmi Cevap (Sayfa 72): Önce sinyal verip çıkış (deceleration) şeridine geçin ve hızınızı otoyol şeridinde değil yavaşlama şeridinde düşürün."
    },
    {
      id: "q13",
      section: "rules",
      official: true,
      qEn: "How can you reduce your risk of hydroplaning?",
      qTr: "Su kızaklaması (hydroplaning) riskinizi nasıl azaltabilirsiniz?",
      options: [
        { en: "Use cruise control when it rains heavily", tr: "Şiddetli yağmurda hız sabitleyici kullanın" },
        { en: "Drive faster to push water away from the tires", tr: "Suyu itmek için daha hızlı sürün" },
        { en: "Slow down when roads are slippery and make sure tires are inflated with enough tread", tr: "Yollar kayganken yavaşlayın ve lastiklerin havasının ile diş derinliğinin yeterli olduğundan emin olun" },
        { en: "Pump the brake pedal constantly in rain", tr: "Yağmurda fren pedalını sürekli pompalayın" }
      ],
      correct: 2,
      expTr: "Resmi Cevap (Sayfa 72): Islak yollarda yavaşlayın ve lastiklerin doğru şişirilmiş ile yeterli diş derinliğine sahip olduğundan emin olun."
    },
    {
      id: "q14",
      section: "rules",
      official: true,
      qEn: "You see a vehicle coming from the opposite direction into your lane. What should you do?",
      qTr: "Karşı yönden gelen bir aracın sizin şeridinize girdiğini görüyorsunuz. Ne yapmalısınız?",
      options: [
        { en: "Steer to the right; if you must hit something, pick something soft like a bush and side-swipe it", tr: "Sağa kırın; bir şeye çarpmak zorundaysanız çalı gibi yumuşak bir şey seçip yandan sıyırın" },
        { en: "Steer to the left into the oncoming lane", tr: "Karşı şeride doğru sola kırın" },
        { en: "Stop directly in front of the oncoming vehicle", tr: "Gelen aracın tam önünde durun" },
        { en: "Turn off your headlights and speed up", tr: "Farları kapatıp hızlanın" }
      ],
      correct: 0,
      expTr: "Resmi Cevap (Sayfa 72): Sağa kırın (karşı şeride geçmeyin!). Yol kenarında bir şeye çarpmanız gerekiyorsa çalı gibi yumuşak bir nesne seçin ve kafa kafaya yerine yandan sıyırın."
    },
    {
      id: "q15",
      section: "rules",
      official: true,
      qEn: "A deer steps into your lane. What should you do?",
      qTr: "Şeridinize bir geyik girdi. Ne yapmalısınız?",
      options: [
        { en: "Swerve sharply into the next lane to avoid it", tr: "Kaçmak için yan şeride ani direksiyon kırın" },
        { en: "Accelerate past the deer quickly", tr: "Geyiğin yanından hızla geçin" },
        { en: "Flash high beams and swerve onto the shoulder", tr: "Uzun farları yakıp bankete doğru ani kırın" },
        { en: "Don't swerve. Brake firmly, then steer off the road after you've stopped", tr: "Ani direksiyon kırmayın. Sertçe fren yapın ve durduktan sonra yol kenarına çekin" }
      ],
      correct: 3,
      expTr: "Resmi Cevap (Sayfa 72): Asla ani manevra (swerve) yapmayın! Direksiyonu iki elle tutup sertçe fren yapın ve durduktan sonra yol dışına çekin."
    },
    {
      id: "q16",
      section: "rules",
      official: true,
      qEn: "You're exiting a parallel parking spot off a side street. What should you do before you pull out?",
      qTr: "Ara sokaktaki bir paralel park yerinden çıkıyorsunuz. Yola çıkmadan önce ne yapmalısınız?",
      options: [
        { en: "Just honk and pull out quickly", tr: "Sadece korna çalıp hızlıca çıkın" },
        { en: "Check your side mirrors and look briefly over your shoulder for traffic, bicycles, and pedestrians", tr: "Yan aynaları kontrol edin ve trafik, bisiklet ve yayalar için omuz üzerinden kısa süre bakın" },
        { en: "Only check your rearview mirror", tr: "Sadece iç dikiz aynasına bakın" },
        { en: "Turn on high beams and reverse", tr: "Uzun farları yakıp geri gidin" }
      ],
      correct: 1,
      expTr: "Resmi Cevap (Sayfa 72): Yan aynalarınızı kontrol edin ve şeridin araç, bisiklet ve yayalardan boş olduğundan emin olmak için omuz üzerinden kör noktaya bakın."
    },
    {
      id: "q17",
      section: "rules",
      official: true,
      qEn: "How far from a fire hydrant can you park?",
      qTr: "Bir yangın musluğundan (fire hydrant) en az ne kadar uzağa park edebilirsiniz?",
      options: [
        { en: "At least 5 feet", tr: "En az 5 feet" },
        { en: "At least 10 feet", tr: "En az 10 feet" },
        { en: "At least 15 feet", tr: "En az 15 feet" },
        { en: "At least 30 feet", tr: "En az 30 feet" }
      ],
      correct: 2,
      expTr: "Resmi Cevap (Sayfa 72): Yangın musluğuna en az 15 feet uzağa park etmelisiniz (15 feet içinde park yasaktır)."
    },
    {
      id: "q18",
      section: "rules",
      official: true,
      qEn: "You're running a quick errand. Can you park in front of a driveway if you'll only be a few minutes?",
      qTr: "Kısa bir işiniz var. Sadece birkaç dakikalığına bir garaj girişinin (driveway) önüne park edebilir misiniz?",
      options: [
        { en: "No. Never park in front of a driveway, regardless of how long you'll be there", tr: "Hayır. Ne kadar kısa kalırsanız kalın asla garaj girişi önüne park etmeyin" },
        { en: "Yes, if you turn on your hazard flashers", tr: "Evet, dörtlüleri yakarsanız" },
        { en: "Yes, for up to 5 minutes", tr: "Evet, 5 dakikaya kadar" },
        { en: "Yes, if you stay inside the vehicle", tr: "Evet, aracın içinde beklerseniz" }
      ],
      correct: 0,
      expTr: "Resmi Cevap (Sayfa 72): Hayır. Ne kadar kısa süre kalacağınız fark etmeksizin asla garaj/ev girişi önüne park edilemez."
    },

    // === ADDITIONAL HIGH-FREQUENCY MICHIGAN RULES QUESTIONS (17 more -> 35 total rules) ===
    {
      id: "q19",
      section: "rules",
      official: false,
      qEn: "In Michigan, when is a left turn on a steady red light permitted?",
      qTr: "Michigan'da sabit kırmızı ışıkta sola dönüşe ne zaman izin verilir?",
      options: [
        { en: "Whenever there is no oncoming traffic", tr: "Karşıdan trafik gelmediği her zaman" },
        { en: "Only when turning from any street onto a one-way street after a full stop (unless prohibited by a sign)", tr: "Yalnızca tam duruş yaptıktan sonra tek yönlü bir yola (one-way street) dönerken (yasak tabelası yoksa)" },
        { en: "Never under any circumstances", tr: "Hiçbir koşulda asla" },
        { en: "Only between midnight and 6 a.m.", tr: "Yalnızca gece yarısı ile sabah 6 arasında" }
      ],
      correct: 1,
      expTr: "Michigan'da (Sayfa 23 ve 37) sabit kırmızı ışıkta sola dönüş yalnızca TEK YÖNLÜ bir sokağa (one-way street) girerken, tam durup trafiğe ve yayalara yol verdikten sonra yasaktır işareti yoksa yapılabilir."
    },
    {
      id: "q20",
      section: "rules",
      official: false,
      qEn: "Under Michigan's Move Over Law, when approaching a stationary emergency or maintenance vehicle with flashing lights on the roadside, you must:",
      qTr: "Michigan 'Move Over' Yasasına göre yol kenarında ışıkları yanıp sönen duran bir acil durum veya bakım aracına yaklaşırken ne yapmalısınız?",
      options: [
        { en: "Maintain the speed limit and honk", tr: "Hız sınırını koruyup korna çalın" },
        { en: "Speed up to pass the scene quickly", tr: "Olay yerini hızlıca geçmek için hızlanın" },
        { en: "Slow down at least 10 mph below the speed limit and move over a lane if traffic allows", tr: "Hız sınırının en az 10 mph altına düşün ve trafik uygunsa bir şerit uzağa geçin" },
        { en: "Stop directly behind the vehicle", tr: "Aracın hemen arkasında durun" }
      ],
      correct: 2,
      expTr: "Michigan Move Over Yasası (Sayfa 48): Hızınızı limitin en az 10 mph altına düşürün ve koşullar uygunsa bir şerit yana (uzağa) geçin."
    },
    {
      id: "q21",
      section: "rules",
      official: false,
      qEn: "When passing a bicyclist on a Michigan road, what is the minimum distance required by law?",
      qTr: "Michigan yollarında bir bisikletliyi geçerken yasanın zorunlu kıldığı en az yan boşluk mesafesi nedir?",
      options: [
        { en: "1 foot", tr: "1 foot" },
        { en: "2 feet", tr: "2 feet" },
        { en: "6 feet", tr: "6 feet" },
        { en: "3 feet", tr: "3 feet" }
      ],
      correct: 3,
      expTr: "Michigan yasasına göre (Sayfa 43) bisikletlileri geçerken aranızda en az 3 feet boşluk bırakmalısınız."
    },
    {
      id: "q22",
      section: "rules",
      official: false,
      qEn: "When is it legal to enter a marked bike lane in your car?",
      qTr: "Aracınızla işaretli bir bisiklet şeridine (bike lane) girmeniz ne zaman yasaldır?",
      options: [
        { en: "Only when within 200 feet of a corner or driveway to make a right turn (after yielding)", tr: "Yalnızca sağa dönmek için köşeye veya garaj girişine 200 feet mesafedeyken (yol verdikten sonra)" },
        { en: "Whenever you want to pass a slow car on the right", tr: "Yavaş bir aracı sağdan sollamak istediğinizde" },
        { en: "When parking for less than 10 minutes", tr: "10 dakikadan kısa park ederken" },
        { en: "During rush hour traffic", tr: "Yoğun trafik saatlerinde" }
      ],
      correct: 0,
      expTr: "Bisiklet şeridinde sürmek ve park etmek yasaktır; yalnızca sağa dönüş için köşeye/girişe 200 feet kaldığında bisikletlilere yol vererek girebilirsiniz (Sayfa 44)."
    },
    {
      id: "q23",
      section: "rules",
      official: false,
      qEn: "On a divided highway separated by a concrete or grass physical barrier, must oncoming traffic stop for a school bus with red flashing lights?",
      qTr: "Beton veya çim gibi fiziksel bir bariyerle ayrılmış bölünmüş bir yolda, karşı yönden gelen araçlar kırmızı ışıklı okul otobüsü için durmalı mıdır?",
      options: [
        { en: "Yes, all vehicles on both sides must always stop", tr: "Evet, her iki taraftaki tüm araçlar daima durmalıdır" },
        { en: "No, only traffic traveling in the same direction as the bus must stop", tr: "Hayır, yalnızca otobüsle aynı yönde giden trafik durmalıdır" },
        { en: "Yes, unless the speed limit is 55 mph", tr: "Evet, hız sınırı 55 mph değilse" },
        { en: "Only trucks must stop on the other side", tr: "Diğer tarafta yalnızca kamyonlar durmalıdır" }
      ],
      correct: 1,
      expTr: "İstisna (Sayfa 46): Yalnızca arada fiziksel bariyer veya asfaltlanmamış orta refüj varsa karşı yöndeki trafik devam edebilir. Bariyersiz çok şeritli yollarda her iki yön de durur!"
    },
    {
      id: "q24",
      section: "rules",
      official: false,
      qEn: "When parking uphill on a street WITH a curb, which way should you turn your front wheels?",
      qTr: "Kaldırım taşı OLAN bir sokakta yokuş yukarı (uphill) park ederken ön tekerlekleri ne tarafa çevirmelisiniz?",
      options: [
        { en: "Toward the curb", tr: "Kaldırıma doğru" },
        { en: "Straight ahead", tr: "Düz ileri" },
        { en: "Away from the curb", tr: "Kaldırımdan dışarı (uzağa)" },
        { en: "It depends on whether your car has ABS", tr: "ABS olup olmamasına bağlıdır" }
      ],
      correct: 2,
      expTr: "Kaldırım varsa yokuş yukarıda tekerlekler kaldırımdan DIŞARI (away from the curb) çevrilir; böylece araç geriye kayarsa tekerlek kaldırıma dayanır."
    },
    {
      id: "q25",
      section: "rules",
      official: false,
      qEn: "When parking uphill or downhill on a street with NO curb, which way should you turn your wheels?",
      qTr: "Kaldırım taşı OLMAYAN bir yolda yokuş yukarı veya aşağı park ederken tekerlekleri ne tarafa çevirmelisiniz?",
      options: [
        { en: "To the left (into the road)", tr: "Sola (yola doğru)" },
        { en: "Keep them straight", tr: "Düz bırakın" },
        { en: "To the right (so the car would roll off the road)", tr: "Sağa (araç kayarsa yoldan dışarı çıksın diye)" },
        { en: "Alternating left and right", tr: "Sırayla sağa ve sola" }
      ],
      correct: 2,
      expTr: "Kaldırım yoksa (Sayfa 69) tekerlekleri SAĞA çevirin ki fren boşalırsa araç trafiğin içine değil yolun dışına doğru kaysın."
    },
    {
      id: "q26",
      section: "rules",
      official: false,
      qEn: "In an emergency stop on snow or ice with Anti-Lock Brakes (ABS), how should you apply the brake pedal?",
      qTr: "Karlı veya buzlu zeminde acil duruşta ABS fren sisteminiz (Anti-Lock Brakes) varsa fren pedalına nasıl basmalısınız?",
      options: [
        { en: "Press firmly and keep steady pressure—do not pump the pedal", tr: "Sertçe basın ve sabit baskıyı koruyun — pedalı pompalamayın" },
        { en: "Pump the brake pedal rapidly up and down", tr: "Fren pedalını hızla pompalayın" },
        { en: "Pull the parking brake immediately instead of using the foot brake", tr: "Ayak freni yerine hemen el frenini çekin" },
        { en: "Tap lightly once every two seconds", tr: "İki saniyede bir hafifçe dokunun" }
      ],
      correct: 0,
      expTr: "ABS varsa (Sayfa 62) pedala sert ve sabit basın, asla pompalamayın (ayağınızın altındaki titreşim normaldir). Pompalama yalnızca ABS olmayan eski araçlarda yapılır."
    },
    {
      id: "q27",
      section: "rules",
      official: false,
      qEn: "What should you do first if your gas pedal sticks while driving?",
      qTr: "Araç sürerken gaz pedalı takılı kalırsa ilk ne yapmalısınız?",
      options: [
        { en: "Turn off the ignition key immediately while moving fast", tr: "Hızlı giderken hemen kontağı kapatın" },
        { en: "Shift into neutral, steer smoothly toward an escape path, and brake firmly", tr: "Vitesi boşa (Neutral) alın, kaçış yönüne düzgünce direksiyon kırın ve sert fren yapın" },
        { en: "Pull the emergency brake without shifting gears", tr: "Vites değiştirmeden el frenini çekin" },
        { en: "Open the driver door to slow down", tr: "Yavaşlamak için kapıyı açın" }
      ],
      correct: 1,
      expTr: "Gaz takılırsa (Sayfa 64): Vitesi BOŞA (Neutral) alın, güvenli bir kaçış alanına doğru yönelin ve sertçe fren yapın."
    },
    {
      id: "q28",
      section: "rules",
      official: false,
      qEn: "At night, you must dim your high-beam headlights within how many feet of an oncoming vehicle?",
      qTr: "Gece sürüşünde karşıdan gelen bir araca kaç feet yaklaştığınızda uzun farlarınızı kısaya indirmelisiniz?",
      options: [
        { en: "100 feet", tr: "100 feet" },
        { en: "250 feet", tr: "250 feet" },
        { en: "500 feet", tr: "500 feet" },
        { en: "1,000 feet", tr: "1,000 feet" }
      ],
      correct: 2,
      expTr: "Karşıdan gelen bir araca 500 feet kala uzun farları kısaya indirmek zorunludur; daha yakında uzun far yakmak/selektör yapmak yasaktır (Sayfa 63)."
    },
    {
      id: "q29",
      section: "rules",
      official: false,
      qEn: "Unless posted otherwise, what are the default speed limits in Michigan cities/towns, two-lane rural highways, and freeways?",
      qTr: "Aksi belirtilmedikçe Michigan'da şehir içi, şehir dışı iki şeritli yol ve otoyol (freeway) hız sınırları sırasıyla nedir?",
      options: [
        { en: "30 mph, 50 mph, 65 mph", tr: "30 mph, 50 mph, 65 mph" },
        { en: "25 mph, 55 mph, 70 mph", tr: "25 mph, 55 mph, 70 mph" },
        { en: "20 mph, 45 mph, 75 mph", tr: "20 mph, 45 mph, 75 mph" },
        { en: "35 mph, 60 mph, 70 mph", tr: "35 mph, 60 mph, 70 mph" }
      ],
      correct: 1,
      expTr: "Varsayılan Michigan hız limitleri (Sayfa 52): Şehir/kasaba içi 25 mph, şehir dışı iki şeritli yollar 55 mph, otoyollar (Freeways) 70 mph."
    },
    {
      id: "q30",
      section: "rules",
      official: false,
      qEn: "At least how far ahead must you signal before turning or changing lanes?",
      qTr: "Dönüş yapmadan veya şerit değiştirmeden en az ne kadar önce sinyal vermelisiniz?",
      options: [
        { en: "50 feet", tr: "50 feet" },
        { en: "200 feet", tr: "200 feet" },
        { en: "25 feet", tr: "25 feet" },
        { en: "100 feet", tr: "100 feet" }
      ],
      correct: 3,
      expTr: "Dönüşten veya şerit değiştirmeden en az 100 feet (yaklaşık 3-4 saniye) önce sinyal vermelisiniz (Sayfa 35, 36, 55)."
    },
    {
      id: "q31",
      section: "rules",
      official: false,
      qEn: "Under Michigan's Hands-Free Law, when are you allowed to hold a cell phone while driving?",
      qTr: "Michigan Eller Serbest (Hands-Free) Yasasına göre sürüş sırasında telefonu elinizde tutmanıza ne zaman izin verilir?",
      options: [
        { en: "When stopped at a red stoplight", tr: "Kırmızı ışıkta dururken" },
        { en: "Only in an emergency to contact 911 or emergency services", tr: "Yalnızca acil bir durumda 911 veya acil servisi ararken" },
        { en: "When driving slower than 25 mph", tr: "25 mph altında sürerken" },
        { en: "When checking GPS directions", tr: "GPS yol tarifine bakarken" }
      ],
      correct: 1,
      expTr: "Kırmızı ışıkta beklerken bile telefonu elde tutmak yasaktır! Tek istisna tıbbi kriz, kaza veya suç bildirimi için 911'i aramaktır (Sayfa 21)."
    },
    {
      id: "q32",
      section: "rules",
      official: false,
      qEn: "Under normal conditions, what minimum following distance should you keep behind the car ahead?",
      qTr: "Normal sürüş koşullarında öndeki araçla aranızda en az kaç saniyelik takip mesafesi bırakmalısınız?",
      options: [
        { en: "1 to 2 seconds", tr: "1-2 saniye" },
        { en: "3 to 4 seconds", tr: "3-4 saniye" },
        { en: "8 to 10 seconds", tr: "8-10 saniye" },
        { en: "Half a second", tr: "Yarım saniye" }
      ],
      correct: 1,
      expTr: "Normal şartlarda en az 3–4 saniye takip mesafesi bırakılmalıdır. Yağmurda 6–8 saniye, kar/buzda en az 6 saniye (ve durma mesafesi 3–10 kat uzar) gerekir."
    },
    {
      id: "q33",
      section: "rules",
      official: false,
      qEn: "How close to a railroad crossing is parking prohibited?",
      qTr: "Bir demiryolu geçidine en fazla kaç feet mesafe içinde park etmek yasaktır?",
      options: [
        { en: "Within 15 feet", tr: "15 feet içinde" },
        { en: "Within 20 feet", tr: "20 feet içinde" },
        { en: "Within 50 feet", tr: "50 feet içinde" },
        { en: "Within 30 feet", tr: "30 feet içinde" }
      ],
      correct: 2,
      expTr: "Demiryolu geçidine 50 feet içinde park yasaktır (Yangın musluğu 15 ft, trafik işareti/stop 30 ft, demiryolu 50 ft — Sayfa 70)."
    },
    {
      id: "q34",
      section: "rules",
      official: false,
      qEn: "You are already inside a roundabout when an emergency vehicle approaches with lights and sirens. What should you do?",
      qTr: "Döner kavşağın (roundabout) içindeyken ışıkları ve sireni açık bir acil durum aracı yaklaşıyor. Ne yapmalısınız?",
      options: [
        { en: "Stop immediately inside the roundabout", tr: "Hemen döner kavşağın içinde durun" },
        { en: "Do not stop; continue to the nearest exit, exit completely, then pull over", tr: "Durmayın; en yakın çıkışa ilerleyip kavşaktan tamamen çıkın, ardından sağa çekip durun" },
        { en: "Reverse back to the entrance", tr: "Girişe doğru geri gidin" },
        { en: "Pull onto the center island", tr: "Orta adanın üzerine çıkın" }
      ],
      correct: 1,
      expTr: "Döner kavşak kuralı (Sayfa 40): Kavşak içinde durmayın! En yakın çıkıştan kavşağı tamamen terk ettikten sonra kenara çekin."
    },
    {
      id: "q35",
      section: "rules",
      official: false,
      qEn: "When a law enforcement officer pulls you over, what should you do?",
      qTr: "Bir polis memuru sizi kenara çekip durdurduğunda ne yapmalısınız?",
      options: [
        { en: "Get out of the car immediately and walk toward the police car", tr: "Hemen araçtan inip polis aracına yürüyün" },
        { en: "Quickly reach into the glove box before the officer arrives", tr: "Memur gelmeden hızlıca torpido gözüne uzanın" },
        { en: "Pull right, stay inside with seatbelt on, keep hands visible on the wheel, and ask before reaching for documents", tr: "Sağa çekin, kemer takılı araçta kalın, ellerinizi direksiyonda görünür tutun ve belgelere uzanmadan önce izin isteyin" },
        { en: "Turn off all interior and hazard lights", tr: "Tüm iç ışıkları ve dörtlüleri kapatın" }
      ],
      correct: 2,
      expTr: "Polis durdurduğunda (Sayfa 64): Sağa çekin, araçtan inmeyin, karanlıksa iç ışığı yakın, ellerinizi direksiyonda tutun ve belgeleri almadan önce memura söyleyip izin isteyin."
    },

    // === 25 SIGNS, SIGNALS & MARKINGS QUESTIONS ===
    {
      id: "q36",
      section: "signs",
      official: false,
      signId: "stop",
      qEn: "What does an octagon (8-sided) road sign always mean?",
      qTr: "Sekizgen (8 kenarlı) bir trafik işareti her zaman ne anlama gelir?",
      options: [
        { en: "Stop", tr: "Dur (Stop)" },
        { en: "Yield", tr: "Yol ver (Yield)" },
        { en: "School zone", tr: "Okul bölgesi" },
        { en: "Railroad crossing", tr: "Demiryolu geçidi" }
      ],
      correct: 0,
      expTr: "Sekizgen (Octagon) şekil her zaman STOP (Dur) anlamına gelir. Kırmızı renklidir."
    },
    {
      id: "q37",
      section: "signs",
      official: false,
      signId: "yield",
      qEn: "What does an inverted (downward-pointing) red-and-white triangle sign mean?",
      qTr: "Ucu aşağı bakan ters üçgen şeklindeki kırmızı-beyaz tabela ne anlama gelir?",
      options: [
        { en: "No passing zone", tr: "Sollama yasak bölgesi" },
        { en: "Slow-moving vehicle", tr: "Yavaş giden araç" },
        { en: "Yield", tr: "Yol Ver (Yield)" },
        { en: "Stop ahead", tr: "İleride dur tabelası" }
      ],
      correct: 2,
      expTr: "Ters üçgen şekil her zaman YIELD (Yol Ver) anlamına gelir. Yavaşlayıp diğer araçlara ve yayalara öncelik verin."
    },
    {
      id: "q38",
      section: "signs",
      official: false,
      signId: "school",
      qEn: "What type of warning does a five-sided (pentagon) sign indicate?",
      qTr: "Beşgen (pentagon) şeklindeki bir trafik işareti ne tür bir uyarı verir?",
      options: [
        { en: "County route marker", tr: "İlçe yolu numarası" },
        { en: "School zone or school crossing", tr: "Okul bölgesi veya okul geçidi" },
        { en: "Hospital ahead", tr: "İleride hastane" },
        { en: "No trucks allowed", tr: "Kamyon giremez" }
      ],
      correct: 1,
      expTr: "Beşgen (Pentagon) şekil ve fosforlu sarı-yeşil renk okul bölgesi/okul geçidi işaretidir (mavi beşgen ise ilçe yolu numarasıdır)."
    },
    {
      id: "q39",
      section: "signs",
      official: false,
      signId: "no-passing",
      qEn: "What does a yellow pennant (horizontal triangle) sign placed on the LEFT side of a two-lane road mean?",
      qTr: "İki şeritli bir yolun SOL tarafında bulunan sarı flama (yatay üçgen) şeklindeki tabela ne anlama gelir?",
      options: [
        { en: "Yield ahead", tr: "İleride yol ver" },
        { en: "Merge right", tr: "Sağa katıl" },
        { en: "Divided highway starts", tr: "Bölünmüş yol başlıyor" },
        { en: "No passing zone", tr: "Sollama yasak bölgesi" }
      ],
      correct: 3,
      expTr: "Flama (Pennant) şekli yalnızca yolun soluna konulan 'No Passing Zone' (Sollama Yasak Bölgesi) işaretinde kullanılır."
    },
    {
      id: "q40",
      section: "signs",
      official: false,
      signId: "railroad-ahead",
      qEn: "What does a round (circular) yellow sign with a black X and 'RR' mean?",
      qTr: "Üzerinde siyah X ve 'RR' harfleri bulunan yuvarlak sarı tabela ne anlama gelir?",
      options: [
        { en: "Railroad crossing ahead", tr: "İleride demiryolu geçidi var" },
        { en: "Intersection ahead", tr: "İleride dört yol kavşağı var" },
        { en: "Rest area ahead", tr: "İleride dinlenme alanı var" },
        { en: "Road closed", tr: "Yol kapalı" }
      ],
      correct: 0,
      expTr: "Yuvarlak sarı RR tabelası ileride demiryolu geçidi olduğunu uyarır; yavaşlayın ve geçide hazırlanın."
    },
    {
      id: "q41",
      section: "signs",
      official: false,
      signId: "railroad-crossbuck",
      qEn: "Where is this white X-shaped 'Railroad Crossing' (crossbuck) sign located?",
      qTr: "Bu beyaz X şeklindeki 'Railroad Crossing' (crossbuck) tabelası tam olarak nerede bulunur?",
      options: [
        { en: "Two miles before the tracks", tr: "Raylardan iki mil önce" },
        { en: "At the actual railroad crossing right before the tracks", tr: "Tam demiryolu geçidinde, rayların hemen öncesinde" },
        { en: "Only at freeway exits", tr: "Yalnızca otoyol çıkışlarında" },
        { en: "Only in school zones", tr: "Yalnızca okul bölgelerinde" }
      ],
      correct: 1,
      expTr: "X şeklindeki beyaz Crossbuck tabelası doğrudan rayların bulunduğu geçit noktasında yer alır."
    },
    {
      id: "q42",
      section: "signs",
      official: false,
      signId: "road-work",
      qEn: "What does an orange diamond-shaped traffic sign indicate?",
      qTr: "Turuncu renkli eşkenar dörtgen (diamond) şeklindeki bir trafik işareti neyi gösterir?",
      options: [
        { en: "Parks and recreational areas", tr: "Park ve dinlenme alanları" },
        { en: "Motorist services like gas and food", tr: "Benzin ve yemek gibi hizmetler" },
        { en: "Construction or maintenance work zone", tr: "İnşaat veya yol bakım çalışma bölgesi" },
        { en: "School crossing", tr: "Okul geçidi" }
      ],
      correct: 2,
      expTr: "Turuncu renk her zaman yol çalışması veya bakım bölgesini (construction/maintenance zone) gösterir."
    },
    {
      id: "q43",
      section: "signs",
      official: false,
      signId: "incident-pink",
      qEn: "According to the 2026 Michigan manual, what does a fluorescent pink traffic sign mean?",
      qTr: "2026 Michigan rehberine göre fosforlu pembe (fluorescent pink) renkli trafik işareti ne anlama gelir?",
      options: [
        { en: "Emergency or unplanned incident (e.g., crash or lane closure)", tr: "Acil durum veya plansız yol olayı (kaza nedeniyle şerit kapanması vb.)" },
        { en: "Scenic overlook", tr: "Manzara seyir noktası" },
        { en: "Hospital entrance", tr: "Hastane girişi" },
        { en: "Permanent speed limit", tr: "Kalıcı hız sınırı" }
      ],
      correct: 0,
      expTr: "Rehber Sayfa 25–26 & 73: Fosforlu pembe (Fluorescent pink) renk acil veya plansız yol olaylarını (ör. Lane ends due to incident) bildirir."
    },
    {
      id: "q44",
      section: "signs",
      official: false,
      signId: "pedestrian",
      qEn: "What do fluorescent yellow-green signs indicate?",
      qTr: "Fosforlu sarı-yeşil (fluorescent yellow-green) renkli işaretler neyi bildirir?",
      options: [
        { en: "Freeway exit directions", tr: "Otoyol çıkış yönleri" },
        { en: "School, pedestrian, and bicycle warnings", tr: "Okul, yaya ve bisiklet uyarıları" },
        { en: "Interstate route numbers", tr: "Interstate otoyol numaraları" },
        { en: "Construction detours", tr: "İnşaat servis yolları" }
      ],
      correct: 1,
      expTr: "Fosforlu sarı-yeşil renk okul, yaya ve bisikletli uyarıları için kullanılır (Sayfa 26)."
    },
    {
      id: "q45",
      section: "signs",
      official: false,
      qEn: "What do brown traffic signs indicate?",
      qTr: "Kahverengi trafik tabelaları neyi gösterir?",
      options: [
        { en: "Construction zones", tr: "Yol çalışması bölgeleri" },
        { en: "Regulatory laws", tr: "Zorunlu trafik kuralları" },
        { en: "Gas, food, and lodging", tr: "Benzin, yemek ve konaklama" },
        { en: "Recreational and cultural places of interest", tr: "Park, doğa ve kültürel/rekreasyon alanları" }
      ],
      correct: 3,
      expTr: "Kahverengi tabelalar park, tarihi ve kültürel/rekreasyon alanlarını; mavi tabelalar benzin/yemek/hastane hizmetlerini; yeşil tabelalar yön bilgisini gösterir."
    },
    {
      id: "q46",
      section: "signs",
      official: false,
      signId: "do-not-enter",
      qEn: "What does this red circle sign with a horizontal white bar mean?",
      qTr: "Ortası beyaz şeritli bu kırmızı daire şeklindeki tabela ne anlama gelir?",
      options: [
        { en: "Do Not Enter", tr: "Giriş Yasak (Do Not Enter)" },
        { en: "Yield to oncoming traffic", tr: "Karşıdan gelen trafiğe yol ver" },
        { en: "One way street ahead", tr: "İleride tek yönlü yol" },
        { en: "Road work ahead", tr: "İleride yol çalışması" }
      ],
      correct: 0,
      expTr: "Bu işaret 'Do Not Enter' (Giriş Yasak) tabelasıdır; ters yönlere veya otoyol çıkış rampalarına yanlışlıkla girilmesini önlemek için konur."
    },
    {
      id: "q47",
      section: "signs",
      official: false,
      signId: "wrong-way",
      qEn: "If you see this red rectangular 'WRONG WAY' sign, what does it mean?",
      qTr: "Bu kırmızı dikdörtgen 'WRONG WAY' tabelasını görürseniz ne anlama gelir?",
      options: [
        { en: "You are approaching a roundabout", tr: "Döner kavşağa yaklaşıyorsunuz" },
        { en: "You are driving against traffic in the wrong direction—stop and turn around safely", tr: "Trafiğe ters yönde gidiyorsunuz — hemen güvenli şekilde durup dönün" },
        { en: "Left lane ends ahead", tr: "İleride sol şerit bitiyor" },
        { en: "No turn on red", tr: "Kırmızıda dönüş yasak" }
      ],
      correct: 1,
      expTr: "WRONG WAY (Ters Yön) işareti trafiğin akışına ters yöne girdiğinizi gösterir; hemen durup güvenli şekilde geri dönmelisiniz."
    },
    {
      id: "q48",
      section: "signs",
      official: false,
      signId: "slow-moving",
      qEn: "An orange triangle with a red border mounted on the back of a vehicle (such as a tractor or carriage) means it cannot travel faster than:",
      qTr: "Bir aracın (ör. traktör veya at arabası) arkasındaki kırmızı kenarlı turuncu üçgen işareti, o aracın en fazla kaç mph hızla gidebileceğini gösterir?",
      options: [
        { en: "15 mph", tr: "15 mph" },
        { en: "35 mph", tr: "35 mph" },
        { en: "25 mph", tr: "25 mph" },
        { en: "45 mph", tr: "45 mph" }
      ],
      correct: 2,
      expTr: "Yavaş hareket eden araç (Slow-Moving Vehicle) işareti 25 mph'den hızlı gidemeyen araçlara takılır (Sayfa 48). Bu araçlar otoyollara (freeway) giremez."
    },
    {
      id: "q49",
      section: "signs",
      official: false,
      signId: "divided-ends",
      qEn: "What does the 'Divided Highway Ends' warning sign tell you?",
      qTr: "'Divided Highway Ends' uyarı tabelası size neyi bildirir?",
      options: [
        { en: "The highway is closing ahead", tr: "İleride otoyol kapanıyor" },
        { en: "The center divider ends and two-way traffic lies ahead", tr: "Orta refüj sona eriyor ve ileride karşıdan gelenli iki yönlü trafik başlıyor" },
        { en: "A one-way street begins", tr: "Tek yönlü yol başlıyor" },
        { en: "A toll booth is ahead", tr: "İleride gişe var" }
      ],
      correct: 1,
      expTr: "Bölünmüş yolun (orta refüjün) sona erdiğini ve artık aynı yolda karşıdan gelen trafiğin olacağını bildirir."
    },
    {
      id: "q50",
      section: "signs",
      official: false,
      signId: "two-way",
      qEn: "What does this yellow diamond sign with two opposite-pointing arrows mean?",
      qTr: "İçinde ters yönlere bakan iki ok bulunan bu sarı eşkenar dörtgen tabela ne anlama gelir?",
      options: [
        { en: "Two-way traffic ahead", tr: "İleride iki yönlü trafik" },
        { en: "Divided highway begins", tr: "Bölünmüş yol başlıyor" },
        { en: "Pass on either side", tr: "İki yandan da geçebilirsiniz" },
        { en: "Center lane left turn only", tr: "Orta şerit sadece sola dönüş" }
      ],
      correct: 0,
      expTr: "İki yönlü trafik (Two-Way Traffic) işareti tek yönlü veya bölünmüş bir yoldan karşıdan trafiğin aktığı iki yönlü yola geçildiğini uyarır."
    },
    {
      id: "q51",
      section: "signs",
      official: false,
      signId: "merge",
      qEn: "What does this yellow diamond 'Merging Traffic' sign warn you about?",
      qTr: "Bu sarı 'Merging Traffic' uyarı tabelası size neyi bildirir?",
      options: [
        { en: "A sharp left turn ahead", tr: "İleride keskin sola dönüş" },
        { en: "Traffic is entering your road from another lane or ramp; be ready to adjust speed or space", tr: "Başka bir şerit veya rampadan yolunuza trafik katılıyor; hızınızı ayarlamaya hazır olun" },
        { en: "Railroad crossing ahead", tr: "İleride demiryolu geçidi" },
        { en: "Bridge ices before road", tr: "Köprü yoldan önce buzlanır" }
      ],
      correct: 1,
      expTr: "Ana yola başka bir şeritten veya rampadan araçların katılacağını uyarır."
    },
    {
      id: "q52",
      section: "signs",
      official: false,
      signId: "slippery",
      qEn: "What does the 'Slippery When Wet' sign mean?",
      qTr: "'Slippery When Wet' işareti ne anlama gelir?",
      options: [
        { en: "The road surface becomes especially slippery in wet weather; slow down", tr: "Yağışlı/ıslak havada yol yüzeyi ekstra kayganlaşır; yavaşlayın" },
        { en: "Road construction ahead", tr: "İleride yol çalışması" },
        { en: "Winding curves for the next 5 miles", tr: "5 mil boyunca virajlı yol" },
        { en: "Low overhead clearance", tr: "Alçak üst geçit" }
      ],
      correct: 0,
      expTr: "Islakken yolun çok kayganlaştığını uyarır; hızı azaltın, ani fren ve sert direksiyon hareketlerinden kaçının."
    },
    {
      id: "q53",
      section: "signs",
      official: false,
      signId: "no-u-turn",
      qEn: "What does a white square sign with a U-turn arrow inside a red circle with a diagonal slash mean?",
      qTr: "Kırmızı daire ve çapraz çizgi içinde U dönüşü oku bulunan bu tabela ne anlama gelir?",
      options: [
        { en: "Michigan Left ahead", tr: "İleride Michigan Left" },
        { en: "Roundabout ahead", tr: "İleride döner kavşak" },
        { en: "U-turns are prohibited (No U-Turn)", tr: "U dönüşü yasaktır (No U-Turn)" },
        { en: "Right turns prohibited", tr: "Sağa dönüş yasaktır" }
      ],
      correct: 2,
      expTr: "Kırmızı daire ve çapraz çizgi yasaklama işaretidir; burada U dönüşü yapmanız yasaktır."
    },
    {
      id: "q54",
      section: "signs",
      official: false,
      signId: "interstate",
      qEn: "What kind of road does a red, white, and blue shield-shaped route marker identify?",
      qTr: "Kırmızı, beyaz ve mavi renkli kalkan (shield) şeklindeki yol numarası tabelası hangi yolu gösterir?",
      options: [
        { en: "County route", tr: "İlçe yolu" },
        { en: "Michigan state highway", tr: "Michigan eyalet yolu" },
        { en: "U.S. highway", tr: "ABD ulusal karayolu" },
        { en: "Interstate freeway", tr: "Eyaletler arası otoyol (Interstate freeway)" }
      ],
      correct: 3,
      expTr: "Kırmızı-beyaz-mavi kalkan Interstate otoyollarını; beyaz rozet U.S. Highway; beyaz eşkenar dörtgen State Highway (M-); mavi beşgen County Route'u gösterir."
    },
    {
      id: "q55",
      section: "signs",
      official: false,
      qEn: "What does a flashing red traffic light mean?",
      qTr: "Yanıp sönen kırmızı trafik ışığı ne anlama gelir?",
      options: [
        { en: "Slow down and proceed without stopping", tr: "Durmadan yavaşlayıp geçin" },
        { en: "Treat it like a stop sign: come to a full stop and go when safe", tr: "Dur (Stop) tabelası gibi davranın: tam durun ve güvenli olunca geçin" },
        { en: "Wait for it to turn green", tr: "Yeşil yanmasını bekleyin" },
        { en: "You have the right-of-way", tr: "Geçiş hakkı sizdedir" }
      ],
      correct: 1,
      expTr: "Yanıp sönen kırmızı ışık STOP tabelası ile aynıdır; tam duruş yapıp her yönü kontrol ettikten sonra geçin."
    },
    {
      id: "q56",
      section: "signs",
      official: false,
      qEn: "What does a flashing yellow arrow signal mean?",
      qTr: "Yanıp sönen sarı ok (flashing yellow arrow) ışığı ne anlama gelir?",
      options: [
        { en: "Stop, no turns allowed", tr: "Durun, dönüş yasak" },
        { en: "You have a protected turn and oncoming traffic has a red light", tr: "Korumalı dönüşünüz var, karşıdan gelene kırmızı yanıyor" },
        { en: "You may turn in the direction of the arrow, but must yield to oncoming traffic and pedestrians first", tr: "Ok yönünde dönebilirsiniz, ancak önce karşıdan gelen trafiğe ve yayalara yol vermelisiniz" },
        { en: "The signal is out of order", tr: "Trafik ışığı bozuk" }
      ],
      correct: 2,
      expTr: "Yanıp sönen sarı okta dönüş yapabilirsiniz ama önce karşıdan gelen araçlara ve yayalara yol vermeniz şarttır (Sayfa 24)."
    },
    {
      id: "q57",
      section: "signs",
      official: false,
      qEn: "If a traffic signal is completely dark / not working at an intersection, what must you do?",
      qTr: "Bir kavşaktaki trafik ışığı tamamen sönük / çalışmıyorsa ne yapmalısınız?",
      options: [
        { en: "Drive straight through without stopping", tr: "Durmadan düz geçin" },
        { en: "Slow down slightly and yield only to trucks", tr: "Hafifçe yavaşlayıp sadece kamyonlara yol verin" },
        { en: "Come to a complete stop and treat it like a four-way stop (vehicle on the right goes first if arriving together)", tr: "Tam duruş yapın ve 4 yönlü STOP gibi davranın (aynı anda gelenlerden sağdaki ilk geçer)" },
        { en: "Honk and proceed first", tr: "Korna çalıp ilk siz geçin" }
      ],
      correct: 2,
      expTr: "Çalışmayan trafik ışığında tam durun, kavşaktaki araçlara yol verin ve aynı anda ulaşıldıysa sağdaki ilk geçer (Sayfa 24)."
    },
    {
      id: "q58",
      section: "signs",
      official: false,
      qEn: "What do double solid yellow lines down the center of a roadway mean?",
      qTr: "Yolun ortasındaki çift düz (kesiksiz) sarı çizgi ne anlama gelir?",
      options: [
        { en: "No passing allowed for traffic in either direction", tr: "Her iki yöndeki trafik için de sollama yasaktır" },
        { en: "Passing is allowed when clear", tr: "Yol boşsa sollama yapılabilir" },
        { en: "Same-direction multi-lane traffic", tr: "Aynı yöne giden çoklu şeritler" },
        { en: "Bike lane ahead", tr: "İleride bisiklet şeridi" }
      ],
      correct: 0,
      expTr: "Sarı çizgiler ters yönleri ayırır; çift düz sarı çizgi her iki yönde de sollama yasağı demektir (Sayfa 29)."
    },
    {
      id: "q59",
      section: "signs",
      official: false,
      qEn: "What is the center lane marked with solid yellow lines on the outside and broken yellow lines on the inside used for?",
      qTr: "Dış kenarları düz sarı, iç kenarları kesikli sarı çizgili orta şerit ne için kullanılır?",
      options: [
        { en: "Passing slower vehicles", tr: "Yavaş araçları sollamak için" },
        { en: "Emergency parking only", tr: "Sadece acil park için" },
        { en: "Left turns only from either direction (never for passing)", tr: "Her iki yönden de yalnızca sola dönüş için (asla sollama için değil)" },
        { en: "Driving straight through congested intersections", tr: "Yoğun kavşaklardan düz geçmek için" }
      ],
      correct: 2,
      expTr: "Orta sol dönüş şeridi (Center lane left turn only) her iki yönden sola dönüş içindir; sollama veya düz sürüş için kullanılmaz (Sayfa 30)."
    },
    {
      id: "q60",
      section: "signs",
      official: false,
      qEn: "What does a white bicycle symbol with two arrows painted above it (sharrow) mean?",
      qTr: "Yola çizilmiş üstünde iki ok bulunan beyaz bisiklet sembolü (sharrow) ne anlama gelir?",
      options: [
        { en: "Bicycles are prohibited in this lane", tr: "Bu şeride bisiklet girmesi yasaktır" },
        { en: "Bicyclists and motorists share the lane", tr: "Bisikletliler ve motorlu araçlar bu şeridi paylaşır" },
        { en: "One-way bike-only path", tr: "Sadece bisikletlere özel tek yönlü yol" },
        { en: "Freeway entrance ahead", tr: "İleride otoyol girişi" }
      ],
      correct: 1,
      expTr: "Sharrow işareti (Sayfa 30) şeridin bisikletliler ve sürücüler tarafından ortak kullanıldığını gösterir; bisikletlilere yer ve mesafe bırakın."
    },
    {
      id: "q61",
      section: "rules",
      official: false,
      qEn: "Under Michigan's seat belt law, who must be buckled in a moving passenger vehicle?",
      qTr: "Michigan emniyet kemeri yasasına göre hareket halindeki bir araçta kimlerin kemer takması zorunludur?",
      options: [
        { en: "Only the driver", tr: "Yalnızca sürücü" },
        { en: "Only front-seat occupants", tr: "Yalnızca ön koltukta oturanlar" },
        { en: "Only children under age 8", tr: "Yalnızca 8 yaş altı çocuklar" },
        { en: "The driver, front-seat passengers, and all passengers under 16 in all seating positions", tr: "Sürücü, ön koltuk yolcuları ve tüm koltuklardaki 16 yaş altı bütün yolcular" }
      ],
      correct: 3,
      expTr: "Michigan yasasına göre (Sayfa 19) sürücü, ön koltuktakiler ve arka koltuk dahil tüm koltuklardaki 16 yaşından küçük bütün yolcular kemer takmak zorundadır."
    },
    {
      id: "q62",
      section: "rules",
      official: false,
      qEn: "Children under what age must ride in the rear seat whenever one is available?",
      qTr: "Mümkün olduğunda kaç yaşından küçük çocukların arka koltukta oturması zorunludur?",
      options: [
        { en: "Under age 13", tr: "13 yaşından küçükler" },
        { en: "Under age 5", tr: "5 yaşından küçükler" },
        { en: "Under age 8", tr: "8 yaşından küçükler" },
        { en: "Under age 10", tr: "10 yaşından küçükler" }
      ],
      correct: 0,
      expTr: "13 yaşından küçük tüm çocuklar araçta arka koltuk varsa mutlaka arka koltukta yolculuk etmelidir (Sayfa 19)."
    },
    {
      id: "q63",
      section: "rules",
      official: false,
      qEn: "Children ages 5 to 8 must use a belt-positioning booster seat until they turn 8 or reach what height?",
      qTr: "5–8 yaş arası çocuklar 8 yaşını doldurana veya hangi boya ulaşana kadar yükseltici koltuk (booster seat) kullanmalıdır?",
      options: [
        { en: "4 feet", tr: "4 feet" },
        { en: "4 feet 5 inches", tr: "4 feet 5 inç" },
        { en: "4 feet 9 inches", tr: "4 feet 9 inç (~145 cm)" },
        { en: "5 feet 2 inches", tr: "5 feet 2 inç" }
      ],
      correct: 2,
      expTr: "Çocuklar 4 feet 9 inç boya ulaşana veya 8 yaşını doldurana kadar kemerli yükseltici koltuk (booster seat) kullanmalıdır (Sayfa 19)."
    },
    {
      id: "q64",
      section: "rules",
      official: false,
      qEn: "In Michigan, it is illegal to leave a child under what age unattended in a vehicle if there is any risk of harm?",
      qTr: "Michigan'da zarar görme riski olan bir araçta kaç yaşından küçük bir çocuğu yalnız bırakmak yasaktır?",
      options: [
        { en: "Under age 3", tr: "3 yaşından küçükler" },
        { en: "Under age 6", tr: "6 yaşından küçükler" },
        { en: "Under age 10", tr: "10 yaşından küçükler" },
        { en: "Under age 12", tr: "12 yaşından küçükler" }
      ],
      correct: 1,
      expTr: "6 yaşından küçük bir çocuğu araçta yalnız bırakmak yasaktır (ancak en az 13 yaşında ve bakım sağlayabilecek biri varsa gözetimsiz sayılmaz — Sayfa 19)."
    },
    {
      id: "q65",
      section: "rules",
      official: false,
      qEn: "What does Michigan's Zero Tolerance Law prohibit?",
      qTr: "Michigan'ın Sıfır Tolerans (Zero Tolerance) Yasası neyi yasaklar?",
      options: [
        { en: "Driving with a BAC above 0.08% for adults 21+", tr: "21 yaş üstü için %0.08 üzerinde araç kullanmayı" },
        { en: "Honking near hospitals", tr: "Hastane yakınında korna çalmayı" },
        { en: "Parking on bridges", tr: "Köprü üzerine park etmeyi" },
        { en: "Anyone under age 21 from driving after consuming alcohol", tr: "21 yaşından küçüklerin alkol tükettikten sonra araç kullanmasını" }
      ],
      correct: 3,
      expTr: "Sıfır Tolerans Yasası (Sayfa 20) 21 yaşından küçük sürücülerin herhangi bir miktar alkol aldıktan sonra araç kullanmasını yasaklar."
    },
    {
      id: "q66",
      section: "rules",
      official: false,
      qEn: "Adults 21 and older may legally transport up to 2.5 ounces of marijuana in Michigan. May they drive under the influence of a small amount?",
      qTr: "21 yaş üstü yetişkinler 2.5 ons'a kadar esrar taşıyabilir; peki az miktarda esrar etkisi altında araç kullanmaları yasal mıdır?",
      options: [
        { en: "No, operating a vehicle under the influence of any amount of marijuana is illegal", tr: "Hayır, herhangi bir miktarda esrar etkisi altında araç kullanmak yasaktır" },
        { en: "Yes, if driving under 25 mph", tr: "Evet, 25 mph altında sürülüyorsa" },
        { en: "Yes, on local streets only", tr: "Evet, sadece yerel sokaklarda" },
        { en: "Yes, if accompanied by another adult", tr: "Evet, yanında başka bir yetişkin varsa" }
      ],
      correct: 0,
      expTr: "Esrar taşıma limiti yasal olsa da herhangi bir miktarda esrar etkisi altında araç kullanmak tamamen yasaktır (Sayfa 20)."
    },
    {
      id: "q67",
      section: "rules",
      official: false,
      qEn: "What does Michigan's Kelsey's Law prohibit for teen drivers holding a Level 1 or Level 2 license?",
      qTr: "Kelsey Yasası (Kelsey's Law) Level 1 veya Level 2 ehliyetli genç sürücülere neyi yasaklar?",
      options: [
        { en: "Driving on freeways", tr: "Otoyollarda sürmeyi" },
        { en: "Using a cell phone at all while driving (even hands-free), except to report an emergency", tr: "Acil durum bildirmek dışında araç kullanırken hands-free dahil her türlü telefon kullanımını" },
        { en: "Driving in the rain", tr: "Yağmurda araç kullanmayı" },
        { en: "Parallel parking at night", tr: "Gece paralel park yapmayı" }
      ],
      correct: 1,
      expTr: "Kelsey Yasası (Sayfa 22) Level 1 ve Level 2 ehliyetli genç sürücülerin acil durumlar dışında hands-free bile olsa telefon kullanmasını tamamen yasaklar."
    },
    {
      id: "q68",
      section: "rules",
      official: false,
      qEn: "Distracted driving crashes—including those involving cell phones—are most likely to be what type of crash?",
      qTr: "Cep telefonu dahil dikkat dağınıklığından kaynaklanan kazalar en sık hangi tür kaza olarak gerçekleşir?",
      options: [
        { en: "Head-on collisions", tr: "Kafa kafaya çarpışma" },
        { en: "Side-swipe crashes while parking", tr: "Park ederken yandan sürtme" },
        { en: "Rollover crashes", tr: "Takla atma kazası" },
        { en: "Rear-end crashes", tr: "Arkadan çarpma kazaları (Rear-end crashes)" }
      ],
      correct: 3,
      expTr: "Gözün yoldan ayrılması nedeniyle dikkat dağınıklığı kazaları en sık öndeki araca arkadan çarpma (rear-end) şeklinde olur (Sayfa 20)."
    },
    {
      id: "q69",
      section: "rules",
      official: false,
      qEn: "If you encounter an aggressive driver on the road, what should you do?",
      qTr: "Yolda saldırgan bir sürücüyle karşılaşırsanız ne yapmalısınız?",
      options: [
        { en: "Don't engage, avoid eye contact, slow down and create space, or drive to a police station if threatened", tr: "Karşılık vermeyin, göz teması kurmayın, yavaşlayıp mesafe açın; tehdit edilirseniz polis karakoluna gidin" },
        { en: "Flash your high beams and speed up beside them", tr: "Uzun far yakıp yanından hızla geçin" },
        { en: "Stop in the middle of the lane and confront them", tr: "Şeridin ortasında durup tartışın" },
        { en: "Follow them closely to record their license plate", tr: "Plakasını almak için yakından takip edin" }
      ],
      correct: 0,
      expTr: "Saldırgan sürücülerle asla muhatap olmayın, göz teması kurmayın ve mesafe açarak geçmesine izin verin; tehdit varsa polis karakoluna/kalabalık yere sürün (Sayfa 21)."
    },
    {
      id: "q70",
      section: "rules",
      official: false,
      qEn: "Accumulating how many points on your Michigan driving record within a two-year period triggers a driver assessment reexamination?",
      qTr: "Michigan sürücü sicilinizde 2 yıllık bir dönem içinde kaç ceza puanı birikirse yeniden sürücü değerlendirme sınavına (reexamination) çağrılırsınız?",
      options: [
        { en: "4 points", tr: "4 puan" },
        { en: "6 points", tr: "6 puan" },
        { en: "12 or more points", tr: "12 veya daha fazla puan" },
        { en: "20 points", tr: "20 puan" }
      ],
      correct: 2,
      expTr: "Puanlar 2 yıl sicilde kalır; 2 yılda 12 veya daha fazla puan birikirse SOS sizi değerlendirme sınavına çağırır (Sayfa 15)."
    },
    {
      id: "q71",
      section: "rules",
      official: false,
      qEn: "All new Michigan drivers are placed on probation for at least three years. To end probation, how long must the final violation- and crash-free period be?",
      qTr: "Tüm yeni Michigan sürücüleri en az 3 yıl deneme süresindedir. Deneme süresinin bitmesi için son kaç ay kesintisiz cezasız/kazasız geçmelidir?",
      options: [
        { en: "The last 3 consecutive months", tr: "Son 3 ardışık ay" },
        { en: "The last 6 consecutive months", tr: "Son 6 ardışık ay" },
        { en: "The last 24 consecutive months", tr: "Son 24 ardışık ay" },
        { en: "The last 10 consecutive months", tr: "Son 10 ardışık ay" }
      ],
      correct: 3,
      expTr: "3 yıllık deneme süresinin (probation) sona ermesi için son 10 ayın kesintisiz kusurlu kaza, ceza veya askıya alma olmadan geçmesi gerekir (Sayfa 16)."
    },
    {
      id: "q72",
      section: "rules",
      official: false,
      qEn: "If you see a blind or visually impaired pedestrian using a white cane or guide dog in the road—even if they are NOT in a crosswalk—what does Michigan law require?",
      qTr: "Yolda beyaz baston veya rehber köpek kullanan görme engelli bir yaya görürseniz—yaya geçidinde olmasa bile—Michigan yasası neyi zorunlu kılar?",
      options: [
        { en: "Stop and wait while they cross", tr: "Durun ve karşıya geçene kadar bekleyin" },
        { en: "Honk to alert them and drive around", tr: "Uyarmak için korna çalıp yanından geçin" },
        { en: "Only yield if they are in a marked crosswalk", tr: "Sadece işaretli yaya geçidindeyse yol verin" },
        { en: "Slow down to 15 mph without stopping", tr: "Durmadan 15 mph hıza düşün" }
      ],
      correct: 0,
      expTr: "Yasaya göre beyaz baston veya rehber köpek kullanan görme engelli yayalar için yaya geçidi dışında olsalar bile mutlaka durup beklemelisiniz (Sayfa 34 & 42)."
    },
    {
      id: "q73",
      section: "rules",
      official: false,
      qEn: "How do you complete a 'Michigan Left' when turning left from the main road?",
      qTr: "Ana yoldan sola dönmek için 'Michigan Left' manevrasını nasıl yaparsınız?",
      options: [
        { en: "Turn left directly at the main intersection on a yellow light", tr: "Ana kavşakta sarı ışıkta doğrudan sola dönün" },
        { en: "Drive straight through the intersection, make a U-turn at the median crossover just past it, then turn right", tr: "Kavşaktan düz geçin, hemen ilerideki orta refüj dönüş cebinden U-dönüşü yapın, sonra sağa dönün" },
        { en: "Pull onto the right shoulder and wait for traffic to stop", tr: "Sağ bankete çekip trafiğin durmasını bekleyin" },
        { en: "Reverse through the intersection", tr: "Kavşaktan geri geri geçin" }
      ],
      correct: 1,
      expTr: "Michigan Left'te ana yoldan kavşağı düz geçip orta refüjdeki dönüş cebinden (median crossover) U-dönüşü yapar, ardından sağa dönersiniz (Sayfa 38)."
    },
    {
      id: "q74",
      section: "rules",
      official: false,
      qEn: "When entering a multi-lane roundabout and planning to turn left or make a U-turn, which lane should you choose before entering?",
      qTr: "Çok şeritli bir döner kavşağa (roundabout) girerken sola dönecek veya U-dönüşü yapacaksanız girmeden önce hangi şeridi seçmelisiniz?",
      options: [
        { en: "The right lane", tr: "Sağ şerit" },
        { en: "The shoulder", tr: "Emniyet şeridi" },
        { en: "Switch lanes inside the circle whenever needed", tr: "İçeride gerektikçe şerit değiştirin" },
        { en: "The left lane", tr: "Sol şerit" }
      ],
      correct: 3,
      expTr: "Çok şeritli döner kavşağa girmeden şerit seçilir: Sağa dönüş = sağ şerit, Sola/U-dönüşü = sol şerit, Düz gidiş = her iki şerit (Sayfa 39)."
    },
    {
      id: "q75",
      section: "rules",
      official: false,
      qEn: "Which vehicles have the right-of-way over a funeral procession marked with orange flags?",
      qTr: "Turuncu bayraklarla işaretlenmiş bir cenaze alayına (funeral procession) göre hangi araçların geçiş üstünlüğü vardır?",
      options: [
        { en: "Fire trucks, ambulances, and police vehicles", tr: "İtfaiye, ambulans ve polis araçları (acil durum araçları)" },
        { en: "Delivery trucks and taxis", tr: "Kargo kamyonları ve taksiler" },
        { en: "Motorcycles and bicycles", tr: "Motosikletler ve bisikletler" },
        { en: "Vehicles turning right on green", tr: "Yeşil ışıkta sağa dönen araçlar" }
      ],
      correct: 0,
      expTr: "Cenaze alayları acil durum araçları (itfaiye, ambulans, polis) dışındaki tüm araçlara göre geçiş üstünlüğüne sahiptir; alayın arasına girmek yasaktır (Sayfa 49)."
    },
    {
      id: "q76",
      section: "rules",
      official: false,
      qEn: "After passing a large commercial truck on a highway, when is it safe to merge back into the lane in front of the truck?",
      qTr: "Otoyolda büyük bir kamyonu solladıktan sonra kamyonun önündeki şeride ne zaman geri dönmeniz güvenlidir?",
      options: [
        { en: "As soon as your rear bumper passes the truck's front bumper", tr: "Arka tamponunuz kamyonun ön tamponunu geçer geçmez" },
        { en: "Wait until you can see the entire front of the truck (the cab) in your rearview mirror", tr: "İç dikiz aynanızda kamyonun ön kabininin tamamını görene kadar bekleyin" },
        { en: "Wait until you are 5 feet ahead", tr: "5 feet öne geçince" },
        { en: "Pass only on the right side", tr: "Sadece sağ taraftan geçin" }
      ],
      correct: 1,
      expTr: "Büyük kamyonların önünde kör nokta vardır ve durma mesafeleri uzundur; dikiz aynanızda kamyonun önünün (kabinin) tamamını görmeden önüne geçmeyin (Sayfa 47)."
    },
    {
      id: "q77",
      section: "rules",
      official: false,
      qEn: "Why should you avoid squeezing between a large truck and the curb when the truck is preparing to turn right?",
      qTr: "Büyük bir kamyon sağa dönüşe hazırlanırken kamyon ile kaldırım arasına neden girmemelisiniz?",
      options: [
        { en: "Trucks must always turn from the far left lane", tr: "Kamyonlar her zaman en sol şeritten döner" },
        { en: "Trucks have faster acceleration than cars", tr: "Kamyonlar otomobilden hızlı hızlanır" },
        { en: "Large trucks often need to swing wide to make right turns and need that space", tr: "Büyük kamyonlar sağa dönerken geniş açılmak zorundadır ve o alana ihtiyaç duyarlar" },
        { en: "The curb belongs to emergency vehicles", tr: "Kaldırım kenarı acil araçlara aittir" }
      ],
      correct: 2,
      expTr: "Büyük kamyonlar sağa dönerken geniş alır; sağ tarafından araya sıkışmak çok tehlikelidir (Sayfa 48)."
    },
    {
      id: "q78",
      section: "rules",
      official: false,
      qEn: "Which of the following are NOT allowed on Michigan freeways?",
      qTr: "Aşağıdakilerden hangilerinin Michigan otoyollarına (freeways) girmesi yasaktır?",
      options: [
        { en: "Passenger cars towing small trailers", tr: "Küçük römork çeken otomobiller" },
        { en: "Motorcycles over 250cc", tr: "250cc üzeri motosikletler" },
        { en: "Commercial delivery trucks", tr: "Ticari dağıtım kamyonları" },
        { en: "Pedestrians, bicycles, mopeds, scooters under 125cc, ATVs, and slow-moving vehicles", tr: "Yayalar, bisikletler, mopedler, 125cc altı scooterlar, ATV'ler ve yavaş araçlar" }
      ],
      correct: 3,
      expTr: "Yayalar, bisikletler, mopedler, 125cc altı scooterlar, ATV'ler ve yavaş araçlar otoyollara giremez, normal sokakları kullanmalıdır (Sayfa 50)."
    },
    {
      id: "q79",
      section: "rules",
      official: false,
      qEn: "On a freeway with two lanes going in the same direction, which lane should you generally drive in?",
      qTr: "Aynı yöne iki şeritli bir otoyolda normalde hangi şeritte sürmelisiniz?",
      options: [
        { en: "Stay in the right lane unless you are passing another vehicle or the right lane is blocked", tr: "Başka bir aracı sollamıyorsanız veya sağ şerit kapalı değilse sağ şeritte kalın" },
        { en: "Stay in the left lane at all times", tr: "Her zaman sol şeritte kalın" },
        { en: "Alternate lanes every mile", tr: "Her milde bir şerit değiştirin" },
        { en: "Use the shoulder for slower speeds", tr: "Yavaş giderken banketi kullanın" }
      ],
      correct: 0,
      expTr: "İki şeritli otoyolda sol şerit sollama içindir; sollamıyorsanız sağ şeritte kalın ve arkadan hızlı gelen olursa güvenli olduğunda sağa geçin (Sayfa 52)."
    },
    {
      id: "q80",
      section: "rules",
      official: false,
      qEn: "When passing another car on a two-lane highway, you must return to your lane before any oncoming vehicle is within how many feet?",
      qTr: "İki şeritli bir yolda sollama yaparken karşıdan gelen araç kaç feet mesafeye girmeden kendi şeridinize dönmüş olmalısınız?",
      options: [
        { en: "50 feet", tr: "50 feet" },
        { en: "100 feet", tr: "100 feet" },
        { en: "200 feet", tr: "200 feet" },
        { en: "1,000 feet", tr: "1,000 feet" }
      ],
      correct: 2,
      expTr: "İki şeritli yolda sollarken karşıdan gelen araç 200 feet mesafeye gelmeden sağ şeridinize geri dönmüş olmalısınız (Sayfa 56)."
    },
    {
      id: "q81",
      section: "rules",
      official: false,
      qEn: "You must NOT pass another vehicle within how many feet of an intersection, railroad crossing, or view-blocked bridge/tunnel?",
      qTr: "Kavşak, demiryolu geçidi veya görüşün kapalı olduğu köprü/tünele kaç feet mesafe içinde sollama YAPAMAZSINIZ?",
      options: [
        { en: "Within 25 feet", tr: "25 feet içinde" },
        { en: "Within 100 feet", tr: "100 feet içinde" },
        { en: "Within 300 feet", tr: "300 feet içinde" },
        { en: "Within 500 feet", tr: "500 feet içinde" }
      ],
      correct: 1,
      expTr: "Kavşak, demiryolu geçidi ve görüşün kapalı olduğu köprü/viyadük/tünele 100 feet mesafe içinde sollama yasaktır (Sayfa 57)."
    },
    {
      id: "q82",
      section: "rules",
      official: false,
      qEn: "During rain, when are road surfaces usually the most slippery?",
      qTr: "Yağmur yağarken yol yüzeyi genellikle ne zaman en kaygan haldedir?",
      options: [
        { en: "During the first half hour of rain, before oil deposits are washed away", tr: "Yoldaki yağ kalıntıları henüz yıkanmadan önce yağmurun ilk yarım saatinde" },
        { en: "Only after 4 hours of continuous rain", tr: "Yalnızca 4 saat aralıksız yağmurdan sonra" },
        { en: "Right after the sun comes back out", tr: "Güneş açtıktan hemen sonra" },
        { en: "Only on concrete freeways", tr: "Sadece beton otoyollarda" }
      ],
      correct: 0,
      expTr: "Araçlardan sızan yağlar henüz yıkanmadığı için yağmurun ilk yarım saati en kaygan zamandır; özellikle kavşaklarda dikkatli olun (Sayfa 60)."
    },
    {
      id: "q83",
      section: "rules",
      official: false,
      qEn: "Which headlights should you use when driving in fog or heavy rain?",
      qTr: "Siste veya şiddetli yağmurda hangi farları kullanmalısınız?",
      options: [
        { en: "High-beam headlights to see farther", tr: "Daha uzağı görmek için uzun farlar (high beams)" },
        { en: "Parking lights only", tr: "Sadece park lambaları" },
        { en: "No headlights during daytime", tr: "Gündüzleri hiç far yakmayın" },
        { en: "Low-beam headlights (never high beams, which reflect back and worsen visibility)", tr: "Kısa farlar (low beams — uzun farlar sudan/sisten yansıyıp görüşü bozar)" }
      ],
      correct: 3,
      expTr: "Yağmurda ve siste daima kısa farları (low beams) kullanın; uzun farlar su damlacıklarından geri yansıyarak görmeyi zorlaştırır (Sayfa 60)."
    },
    {
      id: "q84",
      section: "rules",
      official: false,
      qEn: "If your vehicle begins to skid on a slippery road, what should you do?",
      qTr: "Kaygan yolda aracınız savrulmaya (skidding) başlarsa ne yapmalısınız?",
      options: [
        { en: "Slam hard on the brakes immediately", tr: "Hemen frene sonuna kadar basın" },
        { en: "Take your foot off the accelerator and turn the front wheels gently in the direction you want to go", tr: "Ayağınızı gazdan çekin ve ön tekerlekleri gitmek istediğiniz yöne hafifçe çevirin" },
        { en: "Accelerate hard to regain traction", tr: "Tutunma sağlamak için sertçe gaza basın" },
        { en: "Pull the parking brake while turning sharply", tr: "Direksiyonu sert çevirip el frenini çekin" }
      ],
      correct: 1,
      expTr: "Savrulmada frene abanmayın! Gazdan ayağınızı çekin ve gitmek istediğiniz yöne abartmadan direksiyon verin (Sayfa 62)."
    },
    {
      id: "q85",
      section: "rules",
      official: false,
      qEn: "When parking along a street curb, your vehicle must be within how many inches of the curb—and how far from a stop sign?",
      qTr: "Sokak kenarında park ederken aracınız kaldırımdan en fazla kaç inç uzakta olmalı ve Stop tabelasına en az kaç feet mesafe bırakmalıdır?",
      options: [
        { en: "Within 24 inches of the curb; at least 15 feet from a stop sign", tr: "Kaldırımdan 24 inç; Stop tabelasından 15 feet" },
        { en: "Within 6 inches of the curb; at least 10 feet from a stop sign", tr: "Kaldırımdan 6 inç; Stop tabelasından 10 feet" },
        { en: "Within 12 inches of the curb; at least 30 feet from a stop sign or signal", tr: "Kaldırımdan en fazla 12 inç (~30 cm); Stop tabelası/trafik ışığından en az 30 feet" },
        { en: "Within 18 inches of the curb; at least 50 feet from a stop sign", tr: "Kaldırımdan 18 inç; Stop tabelasından 50 feet" }
      ],
      correct: 2,
      expTr: "Kaldırıma en fazla 12 inç mesafede park edilir (Sayfa 66); trafik ışığı, stop veya uyarı tabelasına 30 feet içinde park yasaktır (Sayfa 70)."
    },

    // === 25 ADDITIONAL SIGNS, SIGNALS & MARKINGS QUESTIONS (q86..q110 -> 50 total signs) ===
    {
      id: "q86",
      section: "signs",
      official: false,
      signId: "one-way",
      qEn: "What does this black-and-white rectangular 'ONE WAY' sign tell you?",
      qTr: "Bu siyah-beyaz dikdörtgen 'ONE WAY' tabelası size neyi bildirir?",
      options: [
        { en: "Traffic flows only in the direction of the arrow", tr: "Trafik yalnızca ok yönünde akar" },
        { en: "No turns allowed at the next intersection", tr: "Sonraki kavşakta dönüş yasaktır" },
        { en: "Two-way traffic ahead", tr: "İleride iki yönlü trafik var" },
        { en: "Dead-end street ahead", tr: "İleride çıkmaz sokak" }
      ],
      correct: 0,
      expTr: "ONE WAY işareti trafiğin sadece ok yönünde tek yönlü aktığını gösterir."
    },
    {
      id: "q87",
      section: "signs",
      official: false,
      signId: "speed-limit",
      qEn: "What category of sign is this white vertical rectangle with black lettering?",
      qTr: "Üzerinde siyah yazı bulunan bu beyaz dikey dikdörtgen tabela hangi işaret grubundandır?",
      options: [
        { en: "Motorist service sign", tr: "Sürücü hizmet tabelası" },
        { en: "Construction zone warning", tr: "Yol çalışması uyarısı" },
        { en: "Recreational and cultural sign", tr: "Park ve kültür alanı tabelası" },
        { en: "Regulatory sign (states a law you must obey, such as maximum speed limit)", tr: "Düzenleyici (kural/yasa) işareti — uyulması zorunlu azami hız vb. kuralları bildirir" }
      ],
      correct: 3,
      expTr: "Beyaz zemin üstüne siyah yazılı dikey dikdörtgenler yasal olarak uyulması zorunlu kuralları (Regulatory signs) gösterir (Sayfa 25–27)."
    },
    {
      id: "q88",
      section: "signs",
      official: false,
      signId: "no-turn-red",
      qEn: "When you see this 'NO TURN ON RED' sign at a traffic light, what must you do?",
      qTr: "Bir trafik ışığında bu 'NO TURN ON RED' tabelasını görürseniz ne yapmalısınız?",
      options: [
        { en: "Stop and wait until the signal turns green before turning", tr: "Durun ve dönmeden önce ışığın yeşil yanmasını bekleyin" },
        { en: "Come to a full stop, then turn right immediately", tr: "Tam durun ve hemen sağa dönün" },
        { en: "Slow down and turn without stopping", tr: "Durmadan yavaşlayıp dönün" },
        { en: "Turn only on a flashing red light", tr: "Sadece yanıp sönen kırmızı ışıkta dönün" }
      ],
      correct: 0,
      expTr: "Bu tabela varsa kırmızı ışıkta sağa veya sola dönüş yasaktır; yeşil ışık (veya yeşil ok) yanana kadar beklemelisiniz."
    },
    {
      id: "q89",
      section: "signs",
      official: false,
      signId: "us-route",
      qEn: "What type of road does this white badge-shaped marker with black numbers identify?",
      qTr: "Üzerinde siyah rakamlar bulunan bu beyaz rozet (badge) şeklindeki tabela hangi yolu gösterir?",
      options: [
        { en: "Interstate freeway", tr: "Eyaletler arası otoyol (Interstate)" },
        { en: "County route", tr: "İlçe yolu" },
        { en: "U.S. highway", tr: "ABD Ulusal Karayolu (U.S. Highway)" },
        { en: "Michigan state highway", tr: "Michigan eyalet yolu" }
      ],
      correct: 2,
      expTr: "Beyaz rozet şekli U.S. Highway yollarını; kırmızı-beyaz-mavi kalkan ise Interstate otoyollarını gösterir (Sayfa 27)."
    },
    {
      id: "q90",
      section: "signs",
      official: false,
      signId: "state-route",
      qEn: "What type of route marker is diamond-shaped with black text on a white background (such as M-14 or M-32)?",
      qTr: "Beyaz zemin üstünde siyah yazılı eşkenar dörtgen (diamond) şeklindeki (ör. M-14 veya M-32) yol tabelası hangisidir?",
      options: [
        { en: "Interstate freeway", tr: "Interstate otoyolu" },
        { en: "State highway marker", tr: "Eyalet yolu tabelası (State highway marker)" },
        { en: "Private toll road", tr: "Özel paralı yol" },
        { en: "School bus route", tr: "Okul otobüsü güzergahı" }
      ],
      correct: 1,
      expTr: "Michigan eyalet yolu tabelaları (M-...) beyaz eşkenar dörtgen içinde siyah yazılıdır (Sayfa 27)."
    },
    {
      id: "q91",
      section: "signs",
      official: false,
      signId: "county-route",
      qEn: "What does a blue pentagon-shaped route marker with yellow text identify?",
      qTr: "Mavi beşgen (pentagon) zemin üstünde sarı yazılı yol tabelası neyi gösterir?",
      options: [
        { en: "School crossing", tr: "Okul geçidi" },
        { en: "National park entrance", tr: "Ulusal park girişi" },
        { en: "U.S. highway", tr: "ABD ulusal karayolu" },
        { en: "County route marker", tr: "İlçe yolu (County route marker)" }
      ],
      correct: 3,
      expTr: "Mavi zemin üstünde sarı yazılı beşgenler ilçe yollarını (County route) gösterir (Sayfa 27)."
    },
    {
      id: "q92",
      section: "signs",
      official: false,
      qEn: "What do BLUE traffic signs generally indicate?",
      qTr: "MAVİ renkli trafik tabelaları genellikle neyi bildirir?",
      options: [
        { en: "Construction zones", tr: "Yol çalışması bölgelerini" },
        { en: "Service and hospitality (gas, food, hospitals, rest areas)", tr: "Sürücü hizmetlerini (benzin, yemek, hastane, dinlenme alanı)" },
        { en: "Regulatory speed limits", tr: "Zorunlu hız limitlerini" },
        { en: "Railroad crossings", tr: "Demiryolu geçitlerini" }
      ],
      correct: 1,
      expTr: "Mavi tabelalar benzin, yemek, hastane, dinlenme alanı ve engelli park gibi hizmet bilgilerini gösterir (Sayfa 26)."
    },
    {
      id: "q93",
      section: "signs",
      official: false,
      qEn: "What do GREEN traffic signs indicate?",
      qTr: "YEŞİL renkli trafik tabelaları neyi gösterir?",
      options: [
        { en: "Directions, exits, and distance guidance", tr: "Yön, otoyol çıkışı ve mesafe bilgilerini" },
        { en: "Stop or prohibited actions", tr: "Durma veya yasakları" },
        { en: "Warning of road hazards", tr: "Yol tehlikesi uyarılarını" },
        { en: "Emergency incidents", tr: "Acil yol olaylarını" }
      ],
      correct: 0,
      expTr: "Yeşil tabelalar yönlendirme, çıkış ve mesafe rehberliği (Directions and guidance) içindir (Sayfa 26)."
    },
    {
      id: "q94",
      section: "signs",
      official: false,
      qEn: "What does a yellow diamond-shaped sign mean?",
      qTr: "Sarı renkli eşkenar dörtgen (diamond) şeklindeki bir tabela ne anlama gelir?",
      options: [
        { en: "Stop required ahead", tr: "İleride durmak zorunludur" },
        { en: "Recreational park area", tr: "Park ve piknik alanı" },
        { en: "Caution or general warning of hazards or changing road conditions ahead", tr: "Dikkat / genel tehlike veya ileride değişen yol koşulları uyarısı" },
        { en: "Gas station at next exit", tr: "Sonraki çıkışta benzin istasyonu" }
      ],
      correct: 2,
      expTr: "Sarı eşkenar dörtgen tabelalar genel uyarı (Warning/Caution) bildirir (Sayfa 25–26)."
    },
    {
      id: "q95",
      section: "signs",
      official: false,
      qEn: "What does a steady green arrow traffic signal mean?",
      qTr: "Sabit yeşil ok (green arrow) trafik ışığı ne anlama gelir?",
      options: [
        { en: "Turn immediately without looking for pedestrians", tr: "Yayalara bakmadan hemen dönün" },
        { en: "Yield to oncoming traffic before turning", tr: "Dönmeden önce karşıdan gelen trafiğe yol verin" },
        { en: "Stop before entering the turn lane", tr: "Dönüş şeridine girmeden önce durun" },
        { en: "You have a protected turn because oncoming traffic has red, but still yield to pedestrians", tr: "Karşı trafiğe kırmızı yandığı için korumalı dönüşünüz vardır, ancak yayalara yine de yol vermelisiniz" }
      ],
      correct: 3,
      expTr: "Yeşil ok korumalı dönüş sağlar, ancak geçitlerdeki yayalara mutlaka yol verilmelidir (Sayfa 24)."
    },
    {
      id: "q96",
      section: "signs",
      official: false,
      qEn: "What does a flashing yellow circular traffic light mean?",
      qTr: "Yanıp sönen yuvarlak sarı trafik ışığı ne anlama gelir?",
      options: [
        { en: "Slow down, scan for traffic and pedestrians in both directions, and proceed carefully", tr: "Yavaşlayın, her iki yöndeki trafik ve yayaları tarayın ve dikkatle geçin" },
        { en: "Come to a full stop as at a stop sign", tr: "Dur tabelası gibi tam durun" },
        { en: "Stop and wait for a green light", tr: "Durup yeşil ışığı bekleyin" },
        { en: "Speed up to clear the intersection", tr: "Kavşağı geçmek için hızlanın" }
      ],
      correct: 0,
      expTr: "Yanıp sönen sarı ışıkta durmak zorunlu değildir; yavaşlayın, iki yönü kontrol edin ve dikkatle geçin (Sayfa 24)."
    },
    {
      id: "q97",
      section: "signs",
      official: false,
      qEn: "What does a steady (non-flashing) yellow traffic light mean?",
      qTr: "Sabit (yanıp sönmeyen) sarı trafik ışığı ne anlama gelir?",
      options: [
        { en: "Speed up before the light turns red", tr: "Kırmızı yanmadan önce hızlanın" },
        { en: "The light is about to turn red; stop safely if you can, or continue through if already in the intersection", tr: "Işık kırmızıya dönmek üzeredir; güvenle durabiliyorsanız durun, zaten kavşaktaysanız geçip çıkın" },
        { en: "Yield only to vehicles on your left", tr: "Yalnızca solunuzdaki araçlara yol verin" },
        { en: "The signal is broken", tr: "Trafik ışığı arızalıdır" }
      ],
      correct: 1,
      expTr: "Sabit sarı ışık kırmızıya geçiş uyarısıdır; güvenle durabiliyorsanız kavşağa girmeden durun (Sayfa 23)."
    },
    {
      id: "q98",
      section: "signs",
      official: false,
      qEn: "According to Michigan's road test advice, what should you avoid doing at a steady green traffic light?",
      qTr: "Michigan yol testi tavsiyesine göre sabit yeşil ışıkta ne yapmaktan kaçınmalısınız?",
      options: [
        { en: "Checking for crossing pedestrians", tr: "Karşıya geçen yayaları kontrol etmekten" },
        { en: "Looking for vehicles finishing turns", tr: "Dönüşünü tamamlayan araçlara bakmaktan" },
        { en: "Stopping unnecessarily when you do not need to yield to anyone", tr: "Kimseye yol vermeniz gerekmezken gereksiz yere durmaktan" },
        { en: "Maintaining a steady speed", tr: "Sabit hızı korumaktan" }
      ],
      correct: 2,
      expTr: "Yol vermek gerekmedikçe yeşil ışıkta durmayın; gereksiz durmak arkadan çarpma tehlikesi yaratır (Sayfa 23)."
    },
    {
      id: "q99",
      section: "signs",
      official: false,
      qEn: "At a crosswalk with a Pedestrian Hybrid Beacon, what is the difference between a steady RED light and a FLASHING RED light?",
      qTr: "Yaya geçidindeki Pedestrian Hybrid Beacon ışığında sabit KIRMIZI ile yanıp sönen KIRMIZI arasındaki fark nedir?",
      options: [
        { en: "Steady red means stop and stay stopped; flashing red means stop, then continue once the crosswalk is clear", tr: "Sabit kırmızıda durup beklenir; yanıp sönen kırmızıda tam durulur, geçit boşaldığında devam edilir" },
        { en: "Flashing red means slow down without stopping", tr: "Yanıp sönen kırmızıda durmadan yavaşlanır" },
        { en: "Both mean proceed without stopping", tr: "İkisi de durmadan geç demektir" },
        { en: "Steady red applies only to buses", tr: "Sabit kırmızı sadece otobüslere geçerlidir" }
      ],
      correct: 0,
      expTr: "Pedestrian Hybrid Beacon (Sayfa 42): Sabit kırmızı = Dur; Yanıp sönen kırmızı = Dur, yaya geçidi boşalınca devam et."
    },
    {
      id: "q100",
      section: "signs",
      official: false,
      qEn: "What does a broken (dashed) yellow line down the center of a two-lane road mean?",
      qTr: "İki şeritli bir yolun ortasındaki kesikli sarı çizgi ne anlama gelir?",
      options: [
        { en: "Traffic on both sides moves in the same direction", tr: "Her iki taraftaki trafik aynı yöne akar" },
        { en: "No passing allowed at any time", tr: "Hiçbir zaman sollama yapılamaz" },
        { en: "Bike lane boundary", tr: "Bisiklet şeridi sınırı" },
        { en: "Opposite traffic directions; you may cross the broken line to pass if it is safe", tr: "Ters yönlü trafiği ayırır; güvenliyse sollamak için geçebilirsiniz" }
      ],
      correct: 3,
      expTr: "Sarı çizgiler ters yönleri ayırır; kesikli sarı çizgi güvenliyse sollamaya izin verir (Sayfa 29)."
    },
    {
      id: "q101",
      section: "signs",
      official: false,
      qEn: "When a solid yellow line is on YOUR side of the center line next to a broken yellow line, what does it mean?",
      qTr: "Kesikli sarı çizgi ile yan yana olan düz (kesiksiz) sarı çizgi SİZİN tarafınızda ise ne anlama gelir?",
      options: [
        { en: "You may pass slow cars anytime", tr: "Yavaş araçları istediğiniz zaman sollayabilirsiniz" },
        { en: "Do not cross the solid yellow line from your side to pass", tr: "Kendi tarafınızdan sollamak için düz sarı çizgiyi geçemezsiniz" },
        { en: "Only trucks may pass", tr: "Sadece kamyonlar sollayabilir" },
        { en: "The lane is a left-turn-only lane", tr: "Şerit sadece sola dönüş şerididir" }
      ],
      correct: 1,
      expTr: "Sizin tarafınızda düz sarı çizgi varsa sollama için karşı şeride geçmeniz yasaktır (Sayfa 29)."
    },
    {
      id: "q102",
      section: "signs",
      official: false,
      qEn: "What do broken (dashed) white lines on a multi-lane road indicate?",
      qTr: "Çok şeritli bir yoldaki kesikli beyaz çizgiler neyi gösterir?",
      options: [
        { en: "Traffic moving in opposite directions", tr: "Ters yönlerde akan trafiği" },
        { en: "Passing is strictly illegal", tr: "Şerit değiştirmenin yasak olduğunu" },
        { en: "Lanes moving in the same direction; you may cross a broken white line to change lanes", tr: "Aynı yönde akan şeritleri; şerit değiştirmek için kesikli beyaz çizgiyi geçebilirsiniz" },
        { en: "Railroad tracks ahead", tr: "İleride demiryolu olduğunu" }
      ],
      correct: 2,
      expTr: "Beyaz çizgiler aynı yönde akan şeritleri ayırır ve kesikli beyaz çizgi şerit değişimine izin verir (Sayfa 30)."
    },
    {
      id: "q103",
      section: "signs",
      official: false,
      qEn: "When a solid white line marks the right edge of the road, is it legal to cross it to pass another car?",
      qTr: "Yolun sağ kenarını işaretleyen düz beyaz çizgiyi başka bir aracı sollamak için geçmek yasal mıdır?",
      options: [
        { en: "No, it is illegal to cross a solid white line marking the edge of the road", tr: "Hayır, yolun kenarını gösteren düz beyaz çizgiyi geçmek yasaktır" },
        { en: "Yes, during rush hour", tr: "Evet, yoğun trafikte yasaldır" },
        { en: "Yes, if you signal 100 feet ahead", tr: "Evet, 100 feet önce sinyal verirseniz" },
        { en: "Yes, when passing a truck", tr: "Evet, kamyon sollarken" }
      ],
      correct: 0,
      expTr: "Yolun sağ kenarını çizen düz beyaz çizgiyi geçmek ve banketten sollama yapmak yasaktır (Sayfa 30 & 57)."
    },
    {
      id: "q104",
      section: "signs",
      official: false,
      qEn: "What is a row of white triangles (or dashed white lines) painted across your lane at a roundabout or crosswalk called?",
      qTr: "Döner kavşaklarda veya bazı yaya geçitlerinde şeridiniz boyunca boyanmış beyaz üçgenler sırası neyi gösterir?",
      options: [
        { en: "Speed bump warning", tr: "Kasis uyarısı" },
        { en: "Bike lane entrance", tr: "Bisiklet şeridi girişi" },
        { en: "No parking line", tr: "Park yasağı çizgisi" },
        { en: "Yield lines—stop behind them when yielding to traffic or pedestrians", tr: "Yol ver çizgisi (Yield line) — yol verirken bu çizginin gerisinde durun" }
      ],
      correct: 3,
      expTr: "Beyaz üçgenler sırası 'Yield lines' olarak adlandırılır; yol verirken gerisinde durulur (Sayfa 31)."
    },
    {
      id: "q105",
      section: "signs",
      official: false,
      qEn: "At an active railroad crossing with flashing lights and lowered gates, when may you cross?",
      qTr: "Işıkları yanıp sönen ve bariyerleri inmiş aktif bir demiryolu geçidinden ne zaman geçebilirsiniz?",
      options: [
        { en: "As soon as the train passes, even if lights are still flashing", tr: "Tren geçer geçmez, ışıklar sönmeden" },
        { en: "By driving around the lowered gate if you see no train", tr: "Tren görmüyorsanız bariyerin etrafından dolaşarak" },
        { en: "Only after the lights stop flashing, the gates are fully raised, and you verify no train is coming in either direction", tr: "Yalnızca ışıklar tamamen sönünce, bariyerler tam kalkınca ve iki yönden de tren gelmediğinden emin olunca" },
        { en: "Immediately after shifting gears on the tracks", tr: "Rayların üzerinde vites değiştirdikten hemen sonra" }
      ],
      correct: 2,
      expTr: "Işıklar sönmeden ve bariyerler tamamen kalkmadan geçmek yasaktır; ayrıca raylar üzerinde asla durmayın veya vites değiştirmeyin (Sayfa 32)."
    },
    {
      id: "q106",
      section: "signs",
      official: false,
      qEn: "What do a school bus's flashing YELLOW overhead lights mean?",
      qTr: "Bir okul otobüsünün yanıp sönen SARI tepe lambaları ne anlama gelir?",
      options: [
        { en: "The bus is disabled on the shoulder", tr: "Otobüs arıza yapmıştır" },
        { en: "Be prepared to stop—the bus is about to stop and activate its red lights", tr: "Durmaya hazırlanın — otobüs durmak ve kırmızı ışıklarını yakmak üzeredir" },
        { en: "Speed up to pass the bus quickly", tr: "Otobüsü hızlıca geçmek için hızlanın" },
        { en: "Only oncoming traffic must stop", tr: "Yalnızca karşı şerit durmalıdır" }
      ],
      correct: 1,
      expTr: "Sarı tepe lambaları durmaya hazırlanın uyarısıdır; kırmızı tepe lambaları yanınca en az 20 feet geride durmanız gerekir (Sayfa 45)."
    },
    {
      id: "q107",
      section: "signs",
      official: false,
      qEn: "What does a yellow rectangular advisory speed sign on a freeway exit ramp tell you?",
      qTr: "Otoyol çıkış rampasındaki sarı dikdörtgen tavsiye hız (advisory speed) tabelası size ne söyler?",
      options: [
        { en: "The safe speed for the exit ramp curve—slow down to this speed before reaching the curve", tr: "Çıkış rampası virajı için güvenli hızı — viraja ulaşmadan bu hıza düşmelisiniz" },
        { en: "The minimum legal speed on the freeway", tr: "Otoyoldaki en düşük hız sınırını" },
        { en: "The speed limit for trucks only", tr: "Sadece kamyonlar için hız sınırını" },
        { en: "That no deceleration lane exists", tr: "Yavaşlama şeridi olmadığını" }
      ],
      correct: 0,
      expTr: "Rampalar keskin virajlıdır; viraja girmeden önce sarı tavsiye hız tabelasına uygun şekilde yavaşlamalısınız (Sayfa 58)."
    },
    {
      id: "q108",
      section: "signs",
      official: false,
      qEn: "What does the warning sign 'BRIDGE ICES BEFORE ROAD' alert you to in cold weather?",
      qTr: "Soğuk havalarda 'BRIDGE ICES BEFORE ROAD' uyarı tabelası sizi neye karşı uyarır?",
      options: [
        { en: "Bridges are closed in winter", tr: "Köprülerin kışın kapalı olduğuna" },
        { en: "Always accelerate while crossing a bridge", tr: "Köprüden geçerken daima hızlanmanız gerektiğine" },
        { en: "Bridges and overpasses freeze earlier than regular roads and may have invisible black ice", tr: "Köprü ve üst geçitlerin normal yollardan daha önce buzlanabileceğine ve görünmez siyah buz olabileceğine" },
        { en: "Use high beams on all bridges", tr: "Tüm köprülerde uzun far yakmanız gerektiğine" }
      ],
      correct: 2,
      expTr: "Köprüler, üst geçitler ve gölgeli yerler altından soğuk hava geçtiği için normal yoldan önce donar (Sayfa 61 & 73)."
    },
    {
      id: "q109",
      section: "signs",
      official: false,
      qEn: "Which dashboard warning symbols indicate low engine oil pressure and low tire pressure?",
      qTr: "Gösterge panelindeki hangi uyarı sembolleri düşük motor yağı basıncını ve düşük lastik basıncını gösterir?",
      options: [
        { en: "Battery icon and Cruise Control icon", tr: "Akü simgesi ve Hız Sabitleyici simgesi" },
        { en: "ABS icon and High-Beam icon", tr: "ABS simgesi ve Uzun Far simgesi" },
        { en: "Air bag icon and Turn signal arrows", tr: "Hava yastığı simgesi ve Sinyal okları" },
        { en: "Check oil (oil can icon) and Low tire pressure (exclamation mark inside tire cross-section)", tr: "Check oil (yağdanlık simgesi) ve Low tire pressure (lastik kesiti içinde ünlem)" }
      ],
      correct: 3,
      expTr: "Sayfa 18'deki 10 gösterge ışığı arasında Check oil (yağdanlık) düşük yağ basıncını, ünlemli lastik simgesi ise düşük lastik basıncını bildirir."
    },
    {
      id: "q110",
      section: "signs",
      official: false,
      qEn: "What do GREEN pavement markings inside a bike lane—typically at intersections and driveways—indicate?",
      qTr: "Genellikle kavşak ve garaj girişlerinde bisiklet şeridi içindeki YEŞİL yer işaretlemeleri neyi gösterir?",
      options: [
        { en: "Free parking spaces for bicycles and cars", tr: "Bisiklet ve araçlar için ücretsiz park yerlerini" },
        { en: "Points of potential conflict between cars and bicycles—check and yield before crossing", tr: "Araçlar ile bisikletler arasındaki olası kesişme/çatışma noktalarını — geçmeden önce kontrol edip yol verin" },
        { en: "High-speed passing zones", tr: "Yüksek hızlı sollama bölgelerini" },
        { en: "School bus drop-off only", tr: "Sadece okul otobüsü indirme yerini" }
      ],
      correct: 1,
      expTr: "Bisiklet şeridindeki yeşil işaretlemeler araç ve bisiklet yollarının kesiştiği dikkat gerektiren noktaları belirtir; sağa dönmeden mutlaka kontrol edip yol verin (Sayfa 44)."
    }
  ]
};
