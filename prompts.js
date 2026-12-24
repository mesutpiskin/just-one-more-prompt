// Each option installs a cumulative rule in the driving demo.
const upgrades=[
 [
 ['solo','Tek kişilik araba yarışı yap','Build a solo racer','Tek araba, üç şerit. Geçtiğin her yeşil kapı 100 puan.','One car, three lanes. Each green gate pays 100 points.','Ehliyeti npm’den indiriyorum…','Downloading a license from npm…'],
 ['traffic','Trafikte geçen bir araba yarışı yap','Add traffic · +50 pts','Diğer şeritleri arabalarla doldurdum. Trafiğe katlandığın için kapı başına 50 puan fazladan alıyorsun.','I parked cars in every wrong lane. +50 per gate.','Mesai çıkışını içe aktarıyorum…','Importing rush hour…'],
 ['twin','İki arabayı aynı anda sürebileceğim bir yarış yap','Drive two cars at once','Sen sağa gidince ikinci araba sola gidiyor. Ortada üst üste biniyorlar. Sigorta bunu karşılamıyor.','Mirrored your car. Both outer lanes score together. They overlap in the middle.','İkinci oyuncu bulunamadı. Seni kopyalıyorum…','Player two unavailable. Cloning you…']
 ],[
 ['magnet','İlk kaçırdığım kapıyı mıknatısla bana çek','Save one miss with a magnet','Her sürüşte ilk kaçırdığın kapıyı geçmiş sayılıyorsun. Fizik kuralları itiraz etti.','The first missed gate snaps to you each drive. Physics has filed a complaint.','Kapılara metal testi yapıyorum…','Checking gates for iron…'],
 ['turbo','Arabaya nitro tak','Install nitro · +100 pts','Kapılar %25 daha hızlı yaklaşıyor. Geçtiğin her kapı için 100 ek puan alıyorsun.','Gates arrive 25% faster. Each hit earns 100 extra.','Fren kodunu silerek yer açıyorum…','Deleting brakes to make room…'],
 ['gps','Sıradaki kapının hangi şeritte olduğunu göster','Preview the next gate','Sıradaki kapının şeridini ekranın üstünde gösteriyorum. Navigasyon ilk kez işe yarıyor.','The next lane appears up top. GPS finally earns its salary.','Rotayı tekrar hesaplıyorum… yine…','Recalculating… again…']
 ],[
 ['slow','Yarışı ağır çekime al','Add slow motion','Kapılar %30 daha yavaş yaklaşıyor. Yöneticim buna optimizasyon diyor.','Gates now move 30% slower. My boss calls it optimization.','İşlemciyi pil tasarrufuna alıyorum…','Switching to battery saver…'],
 ['combo','Art arda geçtiğim kapılar için bonus ver','Reward streaks','İkinci kapıdan itibaren bonusun her kapıda 75 puan artıyor. Birini kaçırırsan seri bozuluyor.','Each consecutive hit adds another 75. A miss resets the streak.','Bağımlılık paketlerini kuruyorum…','Installing dependencies. Mostly dopamine…'],
 ['gold','Son kapıyı altından yap','Make the last gate gold','Son kapı artık iki kat puan veriyor. Vergi dahil.','Last gate pays double every drive. Tax included.','Altın fiyatlarını kontrol ediyorum…','Checking gold prices…']
 ],[
 ['mirror','Direksiyonu ters bağla','Reverse controls · +150','Sola basınca sağa, sağa basınca sola gidiyorsun. Özür olarak kapı başına 150 ek puan veriyorum.','Left is right. Right is left. +150 per gate as an apology.','Sağımı solumu öğreniyorum…','Looking up my other left…'],
 ['bot','İlk kapıyı otomatik pilotla geç','Autopilot the first gate','İlk kapıyı ben geçerim. Sonra ücretsiz deneme süren bitiyor.','I take the first gate. Then your free trial expires.','Sürücü sözleşmesini kabul ediyorum…','Accepting the driver agreement…'],
 ['bonus','Yarışa dördüncü bir kapı ekle','Add a fourth gate','Artık dört kapı var. Ön sipariş verenlere ücretsiz.','Four gates per drive. Free for preorders.','Ek paket indiriliyor…','Downloading the DLC…']
 ],[
 ['photo','Grafikleri gerçekçi yap','Make the graphics realistic','Yarışın sonunda fotoğraf gibi bir görüntü göreceksin. Bütçe tek kareye yetti.','Photoreal finish after the last gate. We could afford one frame.','8 milyon ışın buldum. Bir beygir bile yok…','Eight million rays. Still no horsepower…'],
 ['rain','Yarışta yağmur yağsın','Add rain · +100 pts','Geçtiğin her kapıya 100 ek puan veriyorum. Silecekler için Pro’ya geçmen gerekiyor.','Wet windshield. Wipers require Pro. +100 per gate.','Bulut faturası kabarıyor…','Running up the cloud bill…'],
 ['jackpot','Tüm kapıları geçersem 1.000 ek puan ver','Perfect finish · +1,000 pts','Tüm kapıları geçersen 1.000 ek puan senin. Birini kaçırırsan yatırımcı gider.','Hit every gate for 1,000 extra. Miss one and the investors leave.','Yatırımcıları tribüne alıyorum…','Seating the investors…']
 ]]
function prompts(tr){
 return upgrades.map(group=>group.map(([id,text,en,answer,reply],i)=>({
  file:id+'.ts',text:tr?text:en,answer:tr?answer:reply,lines:42+id.length*117+i
 })))
}
function progressLine(file,tr){
 return upgrades.flat().find(row=>row[0]+'.ts'===file)[tr?5:6]
}
