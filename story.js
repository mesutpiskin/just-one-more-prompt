// Each row is a post, a skeptical reader's comment and Elon Mask's reply.
// The order of the three pitches is honest, hype, engagement bait.
window.story = function (tr) {
  function stage(prompt, action, ai, rows) {
    return { prompt, action, ai, posts: rows.map(([text, comment, reply]) => ({ text, comment, reply })) };
  }

  return tr ? [
    stage(
      'Tek komutla AAA kalitesinde, açık dünyalı bir araba oyunu yap.',
      'Gaza bas',
      'Araba sabit. Şehri 320 km/sa hızla denize sürdüm.',
      [
        ['Gaza bastım. Belediye binası suya düştü.', 'El freni şehrin neresinde?', 'Valiye sordum.'],
        ['Tek komutla 320 km/sa. Üstelik sıfır yakıt.', 'Peki şehri neyle çalıştırıyorsun?', 'Bir şehri şarj etmek ne kadar sürer?'],
        ['Yoruma GAZ yaz, senin şehrini de ekleyeyim.', 'Bizimki kıyıda bile değil.', 'Birazdan olur.']
      ]
    ),
    stage(
      'Araba sağa dönsün. Başka hiçbir şeyi değiştirme.',
      'Sağa kır',
      'Arabaya dokunmadım. Ufku ters çevirdim.',
      [
        ['Sağa kırdım. Deniz artık solumda. Yukarı doğru.', 'Yolcu koltuğunda niye bulut var?', 'Camı kapat.'],
        ['Dikey şehircilik sorununu tek komutla çözdüm.', 'Evim şu an kaçıncı katta?', 'Hangi yönden sayıyoruz?'],
        ['Telefonu yan çevirip izle. Düzelirse RT.', 'Masaüstündeyim.', 'Masayı çevir.']
      ]
    ),
    stage(
      'Şehre biraz trafik ekle.',
      'Trafiği aç',
      'Arabanı her şeride kopyaladım. Tahmini varış süresi yarın.',
      [
        ['Kornaya bastım. Hepsi aynı anda karşılık verdi.', 'Hepsinin plakası da mı aynı?', 'Ceza tek kişiye gider.'],
        ['Trafik simülasyonumuz İstanbul’la birebir aynı hızda çalışıyor.', 'Video mu bu, fotoğraf mı?', 'Yarım saattir izliyorum. Henüz erken.'],
        ['Kendi arabanı bul, ekran görüntüsü at. İlk bilene araba.', 'Hepsi benim arabam.', 'O zaman yolu açar mısın?']
      ]
    ),
    stage(
      'Arkadaşımla oynayabileyim. İkinci oyuncuyu ekle.',
      'Arkadaşını davet et',
      'İki araba da senin tuşlarına bağlı. İkinci oyuncu tek başına ayrılamaz.',
      [
        ['Arkadaşımı davet ettim. Onun yerine de ben oynuyorum.', 'Arkadaşın haberdar mı?', 'Şu an işteyim.'],
        ['Dün 1 aktif oyuncumuz vardı. Bugün 2. İkisi de hâlâ oyunda.', 'İkisiyle ayrı ayrı konuşabilir miyim?', 'İkisi de aynı anda “olur” dedi.'],
        ['Bir arkadaşını etiketle. O gelmeden birlikte oynayın.', 'Benim de gelmem şart mı?', 'İkinizi de oynarken gördüm.']
      ]
    ),
    stage(
      'Oyunu yayınla. Herkes oynayabilsin.',
      'Yayınla',
      'Oyunun en hızlı açılan sürümünü yayınladım. Arabanın fotoğrafını.',
      [
        ['Oyunu reklam panosuna astık. İndirmek için merdiven lazım.', 'Kayıt dosyam nerede?', 'Sağ altta. Raptiyenin altında.'],
        ['Açık dünya artık gerçekten açık havada. Kurulum sadece iki vida.', 'Kaç FPS?', 'Bir kare. Ama çok büyük.'],
        ['Yoruma OYNA yaz, sana erken erişim göndereyim.', 'Bana bir otobüs durağı konumu geldi.', 'Ön sıradayım. Güneş vuruyor.']
      ]
    )
  ] : [
    stage(
      'Build me a AAA open-world driving game in one prompt.',
      'Hit the gas',
      'The car stays put. I drove the city into the sea at 320 km/h.',
      [
        ['I hit the gas. City Hall fell into the ocean.', 'Where’s the handbrake on a city?', 'I’ve asked the mayor.'],
        ['One prompt. 320 km/h. Zero fuel.', 'What powers the city, then?', 'How long does it take to charge a city?'],
        ['Reply GAS and I’ll add your town next.', 'We’re nowhere near the coast.', 'Give it a second.']
      ]
    ),
    stage(
      'Make the car turn right. Don’t change anything else.',
      'Turn right',
      'I left the car alone and flipped the horizon upside down.',
      [
        ['I turned right. The ocean is on my left now. All the way up.', 'Why is there a cloud in the passenger seat?', 'Roll up the window.'],
        ['Solved urban density in one prompt. The city is vertical now.', 'What floor do I live on?', 'Counting from which end?'],
        ['Turn your phone sideways. Repost if that fixes it.', 'I’m on a desktop.', 'Turn the desk.']
      ]
    ),
    stage(
      'Add a little traffic.',
      'Enable traffic',
      'I copied your car into every lane. Your ETA is tomorrow.',
      [
        ['I honked. Every car honked back at the exact same time.', 'Do they all have the same license plate?', 'One guy’s getting a lot of tickets.'],
        ['Our traffic simulation runs at the exact speed of rush hour in LA.', 'Is this a video or a photo?', 'Been watching for 30 minutes. Too early to tell.'],
        ['Spot your car and post a screenshot. First one wins a car.', 'Those are all my car.', 'Could you move them?']
      ]
    ),
    stage(
      'Add a second player so I can play with a friend.',
      'Invite a friend',
      'Both cars use your keys. Player two can’t leave without you.',
      [
        ['Invited a friend. I’m playing on their behalf.', 'Does your friend know?', 'I’m at work.'],
        ['Yesterday we had 1 active player. Today we have 2. Both are still online.', 'Can I talk to them separately?', 'They both said yes at the same time.'],
        ['Tag a friend. Start playing together before they even join.', 'Do I have to show up either?', 'I’ve seen you both playing.']
      ]
    ),
    stage(
      'Ship the game so everyone can play.',
      'Launch game',
      'I shipped the fastest-loading version of the game. A photo of the car.',
      [
        ['Our game is up on a billboard. You’ll need a ladder to take it down.', 'Where’s my save file?', 'Bottom right. Under the thumbtack.'],
        ['Our open world is officially outdoors. Installation takes two screws.', 'How many frames per second?', 'One frame. Very big, though.'],
        ['Reply PLAY for early access. Check your DMs.', 'You sent me directions to a bus stop.', 'I’m in the front row. Bad glare.']
      ]
    )
  ];
};
