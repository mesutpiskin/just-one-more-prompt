const $ = selector => document.querySelector(selector)
const canvas = $('canvas')
let tr = navigator.language.startsWith('tr')
try { tr = JSON.parse(localStorage.language) } catch {}
const t = (en, turkish) => tr ? turkish : en
const locale = () => tr ? 'tr-TR' : 'en-US'
const money = n => n.toLocaleString(locale(), {style:'currency', currency:'USD', currencyDisplay:'narrowSymbol'})
// Cost in cents, timing window in percent, audience multiplier.
const models = [
  ['Asstra 6.3',1200,32,1.45,'Ultra shadows. Zero physics.','Gölgeler ultra. Fizik yok.'],
  ['DeepSeeq V4',4,16,1,'The engine is a JPEG.','Oyun motoru JPEG.'],
  ['OhPus 5.6',5500,64,2,'47 files to turn right.','Sağa dönmek için 47 dosya.'],
  ['Kwen',20,20,1.05,'48,000 lines. All comments.','48.000 satır. Hepsi yorum.'],
  ['Kimmy',100,28,1.1,'The whole city in index.html.','Bütün şehir index.html içinde.'],
  ['MiniMacks',200,25,1.25,'Shipped before you finished typing.','Sen yazmayı bitirmeden yayınladı.'],
  ['GeePeeTea',800,42,1.2,'You’re absolutely right. Again.','Kesinlikle haklısın. Yine.'],
  ['Grock',2400,22,1.9,'Elon is typing…','Elon yazıyor…']
]
let round, model, phase, spend, income, views, choice, hits, gain, clean, exposed, start, frame, best, rating
function reset(){
  round = model = spend = income = views = choice = rating = 0
  phase = 'build'
  clean = exposed = false
  best = null
  render()
}
const balance = () => 10000 + income - spend
const position = () => 50 - 49 * Math.cos((performance.now()-start)/420)
function move(){
  $('#needle').style.left = position()+'%'
  frame = requestAnimationFrame(move)
}
function act(){
  if(phase==='build'){
    spend += models[model][1]
    phase='test'
  } else if(phase==='test'){
    phase='capture'
    start=performance.now()
  } else if(phase==='capture'){
    clean=Math.abs(position()-50)<=models[model][2]/2
    phase='post'
  } else if(phase==='feed'){
    if(round===4) phase='end'
    else {
      round++
      phase='build'
      if(balance()<models[model][1]) model=1
    }
  } else if(phase==='end') return reset()
  else return
  render()
  if(innerWidth<=850) window.scrollTo(0,0)
}
function post(i){
  choice=i
  exposed=i===2 && Math.random()<(clean?.15:.75)
  const base=[24,clean?62:12,exposed?0:95][i]
  hits=Math.round((base || 11)*10000*models[model][3]*(.9+Math.random()*.2))
  gain=exposed?0:Math.round(hits/100)
  views+=hits
  income+=gain
  rating+=Number(clean)
  if(!best || gain>best.gain){
    const pic=document.createElement('canvas')
    pic.width=800
    pic.height=420
    pic.getContext('2d').drawImage(canvas,0,0)
    best={pic,round,model,choice,gain}
  }
  phase='feed'
  render()
  if(innerWidth<=850) $('#controls').scrollIntoView({block:'nearest'})
}
function render(){
  cancelAnimationFrame(frame)
  const script=story(tr), s=script[round], tweet=s.posts[choice]
  const [name,price,width,reach,en,tu]=models[model]
  const go=label=>'<button class="go">'+label+' →</button>'
  const panel=$('#controls')
  document.documentElement.lang=tr?'tr':'en'
  $('#lang').innerHTML=tr?'EN / <em>TR</em>':'<em>EN</em> / TR'
  $('#stats').innerHTML=[
    [t('BUILD','SÜRÜM'),(round+1)+' / 5'],
    [t('BALANCE','BAKİYE'),'<em>'+money(balance()/100)+'</em>'],
    [t('AI COST','AI GİDERİ'),money(spend/100)],
    [t('VIEWS','İZLENME'),views.toLocaleString(locale())]
  ].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')
  $('#agent').textContent=['feed','post'].includes(phase)?t('𝕏  PARODY FEED','𝕏  PARODİ AKIŞI'):t('✦  AI STUDIO','✦  AI STÜDYOSU')
  $('#live').innerHTML='▣ NEON BAY.exe <span>● '+t('LIVE','CANLI')+'</span>'
  const pressed=!['build','test'].includes(phase)
  city(canvas,round,pressed,tr)
  $('#keys').innerHTML=t('GRAPHICS 10/10','GRAFİK 10/10')+'<span>'+t('DISTANCE','MESAFE')+' 0 m</span>'
  $('#log').innerHTML='<em>❯ '+name+'</em> '+(pressed?s.ai:phase==='test'?t('Done. All tests passed. Tests run: 0.','Hazır. Tüm testler geçti. Çalıştırılan test sayısı 0.'):t(en,tu))
  $('footer').innerHTML=t('Parody · Fictional payouts','Parodi · Kurgusal ödemeler')+'<a href="cube.html">'+t('Play Cube','Küpü oyna')+' ↗</a>'
  if(phase==='build'){
    panel.innerHTML='<label for="model">'+t('MODEL','MODEL')+'</label><select id="model">'+models.map(([n,c],i)=>`<option value="${i}" ${i===model?'selected':''} ${c>balance()?'disabled':''}>${n} · ${money(c/100)}</option>`).join('')+'</select><p>'+t('Reach ×','Erişim ×')+reach+' · '+t('Capture zone ','Çekim alanı %')+width+(tr?'':'%')+'</p><small>'+t('YOUR PROMPT','KOMUTUN')+'</small><blockquote>'+s.prompt+'</blockquote>'+go(t('Run prompt','Komutu çalıştır'))
    $('#model').onchange=e=>{model=+e.target.value;render()}
  } else if(phase==='test'){
    panel.innerHTML='<h2>'+t('Test the build','Oyunu dene')+'</h2><p>'+t('Tap the scene or press Space.','Sahneye dokun veya boşluk tuşuna bas.')+'</p>'+go(s.action)
  } else if(phase==='capture'){
    panel.innerHTML='<h2>'+t('Cut the trailer','Fragmanı kes')+'</h2><p>'+t('Stop in green to hide the bug from investors.','Hata yatırımcıların gözüne çarpmasın. Yeşilde durdur.')+'</p><div id="track"><div id="zone" style="left:'+(50-width/2)+'%;width:'+width+'%"></div><div id="needle"></div></div>'+go(t('Cut!','Kes!'))
    move()
  } else if(phase==='post'){
    const labels=[t('Honest · steady','Dürüst · garanti'),t('Hype','Abart')+(clean?' ↑':' ↓'),t('Bait · ','Yem · ')+(clean?'15%':'75%')+t(' risk of $0',' sıfır gelir riski')]
    panel.innerHTML='<em>'+(clean?t('Clean cut. Nobody saw it.','Temiz kesim. Kimse görmedi.'):t('Bug caught in 4K.','Hata 4K kayda girdi.'))+'</em><small>'+t('POST ON SIMULATED X','SAHTE X’TE PAYLAŞ')+'</small>'+s.posts.map((p,i)=>'<button class="choice"><small>'+labels[i]+'</small>'+p.text+'</button>').join('')
    panel.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>post(i))
  } else if(phase==='feed'){
    panel.innerHTML='<blockquote>'+tweet.text+'</blockquote><small>@dev404</small><p>'+tweet.comment+'</p><b>Elon Mask</b><p>'+tweet.reply+'</p><em>+'+money(gain/100)+' · '+hits.toLocaleString(locale())+' '+t('views','izlenme')+'</em>'+(exposed?'<small>'+t('Community Note · Payout revoked','Topluluk Notu · Ödeme iptal')+'</small>':'')+go(round===4?t('Results','Sonuçlar'):t('One more prompt','Bir komut daha'))
  } else {
    const top=script[best.round].posts[best.choice]
    const data={tr,model:models[best.model][0],cost:spend/100,revenue:income/100,views,reply:top.reply,caption:top.text}
    const title=income<spend?t('Back on LinkedIn','LinkedIn’e geri döndün'):rating>=3?t('Trailer director','Fragman yönetmeni'):t('AI influencer','AI fenomeni')
    panel.innerHTML='<h2>'+title+'</h2><em>'+t('Net profit ','Net kâr ')+money((income-spend)/100)+'</em><p>'+t('Five prompts. Zero meters driven.','Beş komut. Sıfır metre yol.')+'</p><button id="png">'+t('Save best post · PNG','En iyi gönderiyi indir · PNG')+'</button><a target="_blank" rel="noopener noreferrer">'+t('Open real X draft ↗','Gerçek X taslağını aç ↗')+'</a><small>'+t('Attach the card manually.','Kartı kendin ekleyebilirsin.')+'</small>'+go(t('Play again','Tekrar oyna'))
    $('#png').onclick=()=>downloadCard(best.pic,data)
    $('a[target]').href=shareURL(data)
  }
  if($('.go')) $('.go').onclick=act
}
canvas.onclick=()=>{if(['test','capture'].includes(phase)) act()}
window.onkeydown=e=>{
  if(e.code==='Space'&&!e.repeat&&!$('dialog').open&&['test','capture'].includes(phase)&&!e.target.closest('button,a,select')){
    e.preventDefault()
    act()
  }
}
$('#lang').onclick=()=>{tr=!tr;try{localStorage.language=JSON.stringify(tr)}catch{}render()}
$('#help').onclick=()=>{
  $('#rules').innerHTML='<h2>Neon Bay</h2><p>'+t('Start with $100. Build, test and cut a trailer. Costlier models can give you a wider green zone or more views. Honest posts pay reliably. Hype pays more with a clean cut. Bait risks losing the payout. Earn $1 per 10,000 eligible views. Maximize profit in five rounds.','100 dolarla başla. Oyunu üret, dene ve fragmanı kes. Modele göre yeşil alan genişler veya izlenme artar. Dürüst paylaşım düzenli kazandırır. Abartı temiz kesimle daha çok getirir. Yem atarsan ödemen iptal olabilir. Uygun her 10.000 izlenme 1 dolar. Beş turda en yüksek kârı hedefle.')+'</p>'
  $('dialog').showModal()
}
reset()
