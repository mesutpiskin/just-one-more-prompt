const $=s=>document.querySelector(s), canvas=$('canvas')
let tr=navigator.language.startsWith('tr')
try{tr=JSON.parse(localStorage.language)}catch{}
const t=(en,turkish)=>tr?turkish:en
const models=[
 ['Asstra 6.3',12,1.4,'Spent half your budget on shaders.','Bütçenin yarısını gölgelere gömdü.'],
 ['OhPus 5.6',55,2,'47 new files. One new button.','47 yeni dosya. Bir yeni düğme.'],
 ['DeepSeeq V4',0.04,1.1,'Cheaper than the electricity for your mouse.','Farenin yaktığı elektrik daha pahalı.'],
 ['Kwen',0.2,1.2,'48,000 lines. All on line one.','48.000 satır kod. Hepsi ilk satırda.'],
 ['Kimmy',1,1.3,'Even the database is in index.html.','Veritabanı bile index.html içinde.'],
 ['MiniMacks',2,1.35,'Ships faster than you can cancel.','İptal tuşuna basamadan teslim eder.'],
 ['GeePeeTea',8,1.45,'You’re absolutely right. Again.','Kesinlikle haklısın. Yine.'],
 ['Grock',24,1.6,'Elon Mask is already typing…','Elon Mask şimdiden yazıyor…']]
const prompts=[
 ['multi','Add online multiplayer','Çevrimiçi çok oyunculu mod ekle','Two players. One keyboard. One brain.','İki oyuncu. Tek klavye. Tek beyin.'],
 ['gravity','Fix gravity','Yer çekimini düzelt','Fixed. The floor was on the wrong side.','Düzeldi. Zemin yanlış taraftaymış.'],
 ['realism','Make it photorealistic','Fotogerçekçi yap','Enabled sunlight. Buy sunglasses as DLC.','Güneşi açtım. Güneş gözlüğü ek pakette.'],
 ['boss','Add a final boss','Son bölüm canavarı ekle','Imported your project manager.','Proje yöneticini içe aktardım.'],
 ['speed','Optimize performance','Performansı artır','Now runs at 10× speed. So do the bugs.','10 kat hızlandı. Hatalar da öyle.']]
let round=1,model=0,pick=0,phase=0,cost=0,revenue=0,views=0,style=0,reply='',gain=0,hits=0,effect='normal',used=[]
const money=n=>new Intl.NumberFormat(tr?'tr-TR':'en-US',{style:'currency',currency:'USD'}).format(n)
const num=n=>n.toLocaleString(tr?'tr-TR':'en-US')
const data=()=>({tr,model:models[model][0],cost,revenue,reply,views})
function render(){
 const [name,price,boost,en,tu]=models[model],p=prompts[pick]
 const posts=[
 t('I built this in 9 seconds. Game studios are cooked.','9 saniyede yaptım. Oyun stüdyoları bitti.'),
 t(name+' just killed the $200 subscription.',name+' 200 dolarlık aboneliği tarihe gömdü.'),
 t('Found a bug. Keeping it.','Bir hata buldum. Kalsın.')]
 document.documentElement.lang=tr?'tr':'en'
 $('#lang').innerHTML=tr?'EN / <em>TR</em>':'<em>EN</em> / TR'
 $('#stats').innerHTML=[[t('ROUND','TUR'),round+' / 5'],[t('BALANCE','BAKİYE'),'<em>'+money(100+revenue-cost)+'</em>'],[t('AI COST','AI GİDERİ'),money(cost)],[t('VIEWS','GÖRÜNTÜLEME'),num(views)]].map(([a,b])=>'<div><small>'+a+'</small><strong>'+b+'</strong></div>').join('')
 $('#agent').textContent=['✦ '+t('AI STUDIO','AI STÜDYOSU'),'𝕏  '+t('POST SIMULATOR','GÖNDERİ SİMÜLATÖRÜ'),'𝕏  '+t('PARODY FEED','PARODİ AKIŞI'),'★  '+t('RESULTS','SONUÇLAR')][phase]
 $('#live').innerHTML='▣  cube.exe <span>● '+t('LIVE PREVIEW','CANLI ÖNİZLEME')+'</span>'
 $('#keys').innerHTML=t('← → Move · Space / tap to jump','← → Hareket · Boşluk / dokun ve zıpla')+'<span>v0.'+used.length+'</span>'
 $('#log').innerHTML='<em>❯ '+(phase?name:'System')+'</em> '+(phase?t(p[3],p[4]):t('Pick a prompt. Ship a bug. Get paid by Elon Mask.','Komut seç. Hatayı yayınla. Elon Mask’ten parayı kap.'))
 $('footer').innerHTML=t('Parody simulator · All payouts are fictional','Parodi simülasyonu · Tüm ödemeler kurgusaldır')+'<span>MIT · v1.0</span>'
 const choices=(arr,current)=>arr.map(([i,str])=>`<button class="choice ${current===i?'active':''}" aria-pressed="${current===i}" data-i="${i}"><b>${current===i?'◉':'○'}</b>${str}</button>`).join('')
 const go=str=>'<button class="go">'+str+' →</button>'
 const out=$('#controls')
 if(!phase){
 out.innerHTML='<label for="model">'+t('MODEL','MODEL')+'</label><select id="model">'+models.map(([n,c],i)=>`<option value="${i}" ${i===model?'selected':''} ${c>100+revenue-cost?'disabled':''}>${n} · ${money(c)}</option>`).join('')+'</select><p>'+t(en,tu)+' · ×'+boost+' '+t('reach','erişim')+'</p><label>'+t('CHOOSE A PROMPT','KOMUT SEÇ')+'</label>'+choices(prompts.map((a,i)=>[i,t(a[1],a[2])]).filter(([i])=>!used.includes(i)),pick)+go(t('Run prompt','Komutu çalıştır')+' · '+money(price))
 $('#model').onchange=e=>{model=+e.target.value;render()}
 }else if(phase===1){
 out.innerHTML='<h2>'+t('Pick your pitch','Nasıl duyuralım?')+'</h2><p>'+t('Which post will Elon Mask notice?','Elon Mask hangisini fark eder?')+'</p>'+choices(posts.map((s,i)=>[i,s]),style)+go(t('Post on simulated X','Sahte X’te paylaş'))
 }else if(phase===2){
 out.innerHTML='<blockquote>'+posts[style]+'<br><small>'+num(hits)+' '+t('views','görüntüleme')+'</small></blockquote><b>Elon Mask · @elonmask</b><h2>'+reply+'</h2><em>+'+money(gain)+'</em><p>'+t('Fictional creator payout','Kurgusal içerik üretici ödemesi')+'</p>'+go(round===5?t('See results','Sonuçları gör'):t('One more prompt','Bir komut daha'))
 }else{
 out.innerHTML='<h2>'+t('Net profit','Net kazanç')+' <em>'+money(revenue-cost)+'</em></h2><p>'+t('Revenue ','Gelir ')+money(revenue)+t(' · Code understood 0%',' · Anlaşılan kod %0')+'</p><button id="png">'+t('Download card','Kartı indir')+' ↓ PNG</button><a target="_blank" rel="noopener noreferrer">'+t('Open real X draft','Gerçek X taslağını aç')+' ↗</a><small>'+t('Attach the PNG manually.','PNG’yi kendin ekleyebilirsin.')+'</small>'+go(t('Play again','Tekrar oyna'))
 $('#png').onclick=()=>downloadCard(canvas,data())
 $('a').href=shareURL(data())
 }
 out.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{if(phase)style=+b.dataset.i;else pick=+b.dataset.i;render();$('[aria-pressed=true]').focus({preventScroll:true})})
 $('.go').onclick=()=>{
 if(!phase){used.push(pick);cost=Math.round((cost+price)*100)/100;effect=p[0];scene(canvas,effect);phase=1}
 else if(phase===1){
 const bonus=style===((pick+model)%3)
 const r=Math.min(4,Math.floor(Math.random()*3)+Number(bonus)+Number(model===7))
 reply=['Interesting.','👀','Wow.','!!','😂'][r]
 hits=Math.floor((10000+Math.random()*30000)*boost*(pick+1)*(bonus?3:1)*[1,3,5,10,20][r])
 views+=hits;gain=Math.round(hits/100)/100;revenue=Math.round((revenue+gain)*100)/100;phase=2
 }else if(phase===2&&round<5){round++;phase=0;pick=prompts.findIndex((_,i)=>!used.includes(i));if(price>100+revenue-cost)model=2}
 else if(phase===2)phase=3
 else{round=1;phase=model=pick=cost=revenue=views=style=0;used=[];scene(canvas,'normal')}
 render()
 if(innerWidth<=850)window.scrollTo(0,0)
 }
}
$('#lang').onclick=()=>{tr=!tr;try{localStorage.language=JSON.stringify(tr)}catch{}render()}
$('#help').onclick=()=>{
 $('#rules').innerHTML='<h2>'+t('How to play','Nasıl oynanır')+'</h2><p>'+t('Start with $100. Maximize profit in five rounds. Each model charges per prompt and multiplies reach. Try the update, then choose a fictional post. One pitch per model and prompt gets triple reach. Elon Mask’s reaction multiplies views up to 20×. Earn $1 per 10,000 views.','100 dolarla başla. Beş turda en yüksek kârı hedefle. Her model komut başına ücret alır ve erişimi artırır. Oyunu dene, sonra sahte bir gönderi seç. Her model ve komut için bir gönderi üç kat erişim sağlar. Elon Mask’in tepkisi görüntülemeyi 20 kata kadar artırır. Her 10.000 görüntüleme 1 dolar kazandırır.')+'</p>'
 $('dialog').showModal()
}
render();scene(canvas,effect)
