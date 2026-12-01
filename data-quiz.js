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
    }
  ]
};
