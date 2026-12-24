// Modes match city.js and story.js. The first suggestion follows the original arc.
window.prompts = function (tr) {
  function option(mode, file, lines, text, answer, komut, yanit) {
    return {text: tr ? komut : text, answer: tr ? yanit : answer, file, lines, mode}
  }
  return [
    [
      option(0,'world.ts',1832,'Build an open-world racer','The car stays put. The city does 320 km/h.','Açık dünyalı bir yarış oyunu yap','Araba sabit. Şehir saatte 320 km yapıyor.'),
      option(2,'rushHour.ts',951,'Build an open-world street racer','I picked rush hour. The race starts tomorrow.','Açık dünyada sokak yarışı yap','Mesai çıkışını seçtim. Yarış yarın başlar.'),
      option(3,'duel.ts',2240,'Build an open-world racer for two','One keyboard drives both cars. Guaranteed photo finish.','İki kişilik açık dünya yarışı yap','İki araba da aynı tuşlarla gidiyor. Beraberlik garantili.')
    ],
    [
      option(1,'steering.ts',83,'Fix the steering','The wheels were stuck so I turned the planet.','Direksiyonu düzelt','Tekerler sıkışmış. Ben de gezegeni çevirdim.'),
      option(0,'throttle.ts',16,'Fix the sluggish start','I gave the skyline a head start.','Kalkış çok yavaş, düzelt','Binaları biraz erken başlattım.'),
      option(2,'spawn.ts',331,'Fix the empty lanes','I filled every lane with you. Good luck passing yourself.','Boş şeritleri doldur','Her şeride seni koydum. Kendini sollarken bol şans.')
    ],
    [
      option(2,'navigation.ts',402,'Fix the broken GPS','All drivers now use the same shortcut.','Bozuk navigasyonu düzelt','Artık herkes aynı kestirmeyi kullanıyor.'),
      option(1,'camera.ts',5,'Fix the camera angle','I found the other 180 degrees.','Kamera açısını düzelt','Eksik 180 dereceyi de ekledim.'),
      option(3,'ghost.ts',187,'Fix ghost mode','Your ghost has a car payment now.','Hayalet modunu düzelt','Hayaletine de krediyle araba aldım.')
    ],
    [
      option(3,'lobby.ts',2701,'Fix matchmaking','I matched you with yourself. You both accepted.','Eşleşme sorununu çöz','Seni seninle eşleştirdim. İkiniz de kabul ettiniz.'),
      option(4,'renderer.ts',1,'Stop the frame drops','Locked it to one frame. Printed it for safety.','FPS düşüşünü engelle','Tek kareye sabitledim. Garanti olsun diye bastırdım.'),
      option(0,'brakes.ts',74,'Fix the brakes','Your car stopped instantly. The city needs more distance.','Frenleri onar','Araba anında durdu. Şehrin fren mesafesi biraz uzun.')
    ],
    [
      option(4,'release.ts',42,'Ship a polished demo','Live on a billboard. Bring a ladder to download it.','Demoyu cilala ve yayınla','Reklam panosunda yayında. İndirmek için merdiven getir.'),
      option(1,'trailer.ts',118,'Add a cinematic finish','I rolled the whole city instead of the credits.','Finali sinematik yap','Jenerik yerine şehri döndürdüm.'),
      option(2,'launch.ts',980,'Stage a launch parade','Every car showed up. Nobody can leave.','Açılış konvoyu düzenle','Bütün arabalar geldi. Kimse çıkamıyor.')
    ]
  ]
}
