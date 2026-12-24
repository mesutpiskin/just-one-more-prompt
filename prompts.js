// Each option installs a cumulative rule in the driving demo.
const upgrades=[
 [
 ['solo','Tek kişilik yarış yap','Build a solo racer','Tek araba, üç şerit. Her yeşil kapı 100 puan.','One car, three lanes. Each green gate pays 100 points.','Ehliyeti npm’den indiriyorum…','Downloading a license from npm…'],
 ['traffic','Trafik ekle · +50 puan','Add traffic · +50 pts','Yanlış şeritleri arabayla doldurdum. Kapı başına 50 ekstra.','I parked cars in every wrong lane. +50 per gate.','Mesai çıkışını içe aktarıyorum…','Importing rush hour…'],
 ['twin','İki arabayı aynı anda sür','Drive two cars at once','İkinci arabayı aynaladım. Sağ ve sol birlikte puan alır. Ortada üst üste binerler.','Mirrored your car. Both outer lanes score together. They overlap in the middle.','İkinci oyuncu bulunamadı. Seni kopyalıyorum…','Player two unavailable. Cloning you…']
 ],[
 ['magnet','İlk hatamı mıknatısla kurtar','Save one miss with a magnet','Her sürüşte ilk kaçan kapıyı sana çekiyorum. Fizik itiraz etti.','The first missed gate snaps to you each drive. Physics has filed a complaint.','Kapılara metal testi yapıyorum…','Checking gates for iron…'],
 ['turbo','Nitro tak · +100 puan','Install nitro · +100 pts','Kapılar %25 daha hızlı geliyor. Her isabete 100 ekledim.','Gates arrive 25% faster. Each hit earns 100 extra.','Fren kodunu silerek yer açıyorum…','Deleting brakes to make room…'],
 ['gps','Sonraki kapıyı göster','Preview the next gate','Üstte sıradaki şerit var. Navigasyon ilk kez işe yarıyor.','The next lane appears up top. GPS finally earns its salary.','Rotayı tekrar hesaplıyorum… yine…','Recalculating… again…']
 ],[
 ['slow','Ağır çekim ekle','Add slow motion','Kapılar %30 yavaşladı. Yöneticim buna optimizasyon diyor.','Gates now move 30% slower. My boss calls it optimization.','İşlemciyi pil tasarrufuna alıyorum…','Switching to battery saver…'],
 ['combo','Seri bonusu ekle','Reward streaks','Üst üste her isabette 75 puan daha kazanırsın. Kaçırırsan seri biter.','Each consecutive hit adds another 75. A miss resets the streak.','Bağımlılık paketlerini kuruyorum…','Installing dependencies. Mostly dopamine…'],
 ['gold','Son kapıyı altın yap','Make the last gate gold','Her sürüşün son kapısı artık iki kat değerli. Vergi dahil.','Last gate pays double every drive. Tax included.','Altın fiyatlarını kontrol ediyorum…','Checking gold prices…']
 ],[
 ['mirror','Direksiyonu ters bağla · +150','Reverse controls · +150','Sol sağ, sağ sol. Her kapıya 150 puan özür bonusu.','Left is right. Right is left. +150 per gate as an apology.','Sağımı solumu öğreniyorum…','Looking up my other left…'],
 ['bot','İlk kapıyı otomatik geç','Autopilot the first gate','İlk kapıyı ben geçerim. Sonra deneme sürümü bitiyor.','I take the first gate. Then your free trial expires.','Sürücü sözleşmesini kabul ediyorum…','Accepting the driver agreement…'],
 ['bonus','Bir kapı daha ekle','Add a fourth gate','Artık dört kapı var. Ön sipariş verenlere ücretsiz.','Four gates per drive. Free for preorders.','Ek paket indiriliyor…','Downloading the DLC…']
 ],[
 ['photo','Grafikleri gerçekçi yap','Make the graphics realistic','Son kapıdan sonra fotogerçekçi bitiş karesi geliyor. Bütçe bir kareye yetti.','Photoreal finish after the last gate. We could afford one frame.','8 milyon ışın buldum. Bir beygir bile yok…','Eight million rays. Still no horsepower…'],
 ['rain','Yağmur ekle · +100 puan','Add rain · +100 pts','Ön cam ıslak. Silecekler Pro planda. Kapı başına +100.','Wet windshield. Wipers require Pro. +100 per gate.','Bulut faturası kabarıyor…','Running up the cloud bill…'],
 ['jackpot','Kusursuz bitirene 1000 puan','Perfect finish · +1,000 pts','Tüm kapıları geç, 1000 puan kap. Birini kaçırırsan yatırımcı gider.','Hit every gate for 1,000 extra. Miss one and the investors leave.','Yatırımcıları tribüne alıyorum…','Seating the investors…']
 ]]
function prompts(tr){
 return upgrades.map(group=>group.map(([id,text,en,answer,reply],i)=>({
  file:id+'.ts',text:tr?text:en,answer:tr?answer:reply,lines:42+id.length*117+i
 })))
}
function progressLine(file,tr){
 return upgrades.flat().find(row=>row[0]+'.ts'===file)[tr?5:6]
}
