const $ = selector => document.querySelector(selector)
const canvas = $('canvas')
const photo = document.createElement('canvas')
photo.width=1600
photo.height=840
photo.hidden=true
canvas.after(photo)
const bay=new Image()
bay.src='bay.webp'
bay.onload=()=>{ if(current?.race&&!busy) paint() }
function drawPhoto(){
  if(!bay.naturalWidth)return
  const c=photo.getContext('2d')
  c.drawImage(bay,0,-30,1600,900)
  c.fillStyle='#111827cf'
  c.fillRect(1244,735,316,74)
  c.font='bold 37px monospace'
  c.fillStyle='#fff'
  c.fillText('★ '+total()+t(' PTS',' PUAN'),1250,786)
}
let tr = navigator.language.startsWith('tr')
try { tr = JSON.parse(localStorage.language) } catch {}
const t = (en, turkish) => tr ? turkish : en
const locale = () => tr ? 'tr-TR' : 'en-US'
const money = n => n.toLocaleString(locale(), {style:'currency', currency:'USD', currencyDisplay:'narrowSymbol'})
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
const mark = `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
<g fill="#e88767"><circle cx="10" cy="23" r="9"/><circle cx="38" cy="23" r="9"/>
<circle cx="24" cy="10" r="8"/></g><rect x="8" y="10" width="32" height="34" rx="15" fill="#f7e5cb"/>
<path d="M17 21v3m14-3v3M17 33q7 7 14 0" fill="none" stroke="#312420" stroke-width="3" stroke-linecap="round"/>
<circle cx="24" cy="28" r="5" fill="#ef6846"/></svg>`
$('.brand').insertAdjacentHTML('afterbegin',mark)
const projects=[]
let step=0
let current, busy=false, timer, pressed=false
const names=['neon-bay','neon-bay-final','final-for-real','please-work','one-last-fix']
function newProject(){
  if(busy||current?.race?.phase==='drive')return
  const id=projects.length
  projects.push({name:names[id]||'neon-bay-v'+(id+1),turns:[],model:2,pick:0})
  load(projects[id])
}
function load(project){
  if(busy||current?.race?.phase==='drive')return
  clearTimeout(timer)
  current=project
  pressed=false
  document.body.classList.remove('drawer')
  render()
}
const cost=()=>current.turns.reduce((sum,r)=>sum+models[r.model][1],0)/100
const total=()=>current.turns.reduce((sum,r)=>sum+(r.best||0),0)
function render(){
  const {turns,model,pick}=current
  const n=turns.length, script=prompts(tr), done=n===script.length && !busy
  const entry=(r,i)=>script[i][r.pick]
  const testing=!busy && n && current.race.phase!=='end'
  document.documentElement.lang=tr?'tr':'en'
  $('#lang').textContent=tr?'Türkçe  ·  EN':'English  ·  TR'
  $('#new').textContent=t('＋  New project','＋  Yeni proje')
  $('#new').disabled=busy||current.race?.phase==='drive'
  $('#recent').textContent=t('Projects','Projeler')
  $('#files').innerHTML=projects.map((p,i)=>`<button class="file ${p===current?'selected':''}" data-id="${i}" ${busy||current.race?.phase==='drive'?'disabled':''}>⌘　${p.name}</button>`).reverse().join('')
  document.querySelectorAll('.file').forEach(b=>b.onclick=()=>load(projects[b.dataset.id]))
  $('main header b').textContent=(innerWidth<=1100?'Clown Code · ':'')+current.name
  $('main header small').textContent=n+'/5 · '+money(cost())
  $('#chat').innerHTML=n?turns.map((r,i)=>{
    const item=entry(r,i), pending=busy && i===n-1
    const [name]=models[r.model]
    return `<div class="user">${item.text}</div><div class="assistant">
      <b>✳　${name}</b><p>${pending?[t('Thinking…','Düşünüyor…'),progressLine(item.file,tr),item.file==='photo.ts'?t('Rendering wet asphalt…','Islak asfalt işleniyor…'):t('Compiling with zero adult supervision…','Yetişkin gözetimi olmadan derleniyor…')][step]:item.answer}</p>
      <code class="${pending?'thinking':''}">${pending?'…':'✓'} ${item.file}　+${item.lines.toLocaleString(locale())}</code>
      ${r.best==null?'':'<p class="quip">★ '+r.best+t(' pts · personal best',' puan · en iyi sürüş')+'</p>'}</div>`
  }).join(''):`<div class="welcome">${mark}<h1>${t('What shall we break today?','Bugün neyi bozalım?')}</h1>
    <p>${t('Five prompts. Five test drives. Each point adds 1,000 views on Y.','Beş komut, beş test sürüşü. Her puan Y’de 1.000 ekstra izlenme.')}</p></div>`
  $('#chat').scrollTop=$('#chat').scrollHeight
  $('#composer small').textContent=busy?t('Writing code…','Kod yazılıyor…'):testing?t('Test your build to continue','Devam etmek için sürüşü tamamla'):done?t('Build complete','Oyun hazır')+' · ★ '+total():t('Suggested prompts','Önerilen komutlar')
  const raceNames=tr?['Tek kişilik yarış','Şehir trafiği','Çift araba']:['Solo race','Rush hour','Twin cars']
  const installed=turns.map((r,i)=>i===0?raceNames[r.pick]:entry(r,i).text.split(' · ')[0])
  $('#suggestions').innerHTML=testing?'<div class="mods">'+installed.map(label=>'<span>'+label+'</span>').join('')+'</div>':busy||done?'':script[n].map((item,i)=>`<button class="tip ${pick===i?'selected':''}" aria-pressed="${pick===i}">${item.text}</button>`).join('')
  document.querySelectorAll('.tip').forEach((b,i)=>b.onclick=()=>{
    current.pick=i
    document.querySelectorAll('.tip').forEach((el,j)=>{
      el.classList.toggle('selected',i===j)
      el.setAttribute('aria-pressed',i===j)
    })
    $('#send').focus({preventScroll:true})
  })
  $('#model').innerHTML=models.map(([name,price],i)=>`<option value="${i}" ${i===model?'selected':''}>${name} · ${money(price/100)}</option>`).join('')
  $('#model').disabled=busy||testing||done
  $('#send').disabled=!!(busy||testing)
  const quota=done&&!testing
  $('.toolbar').hidden=quota
  $('#send').textContent=busy?'•••':testing?t('Test first','Önce sürüşü bitir'):t('Send ↑','Gönder ↑')
  if(quota) showLimit()
  $('#demo').hidden=!n || (busy && n===1)
  if(!n)return
  if(busy){
    $('#left').disabled=$('#right').disabled=$('#run').disabled=true
    return
  }
  paint()
}
function showLimit(){
  const project=current
  const {waited,waiting}=project
  const label=waiting?t('Skipping ahead one week…','Bir hafta ileri sarılıyor…')
    :waited?t('One week later','Bir hafta sonra'):t('Usage limit reached','Kullanım sınırına ulaştın')
  const message=waiting?t('Keeping your tabs open…','Sekmelerini açık tutuyoruz…')
    :waited?t('Your quota refreshed. We used it all summarizing this chat.','Kotan yenilendi. Bu sohbeti özetlerken hepsini kullandık.')
    :t('Our 5× launch offer ended 10 seconds ago. Wait a week to keep coding or share what you have.','Lansmana özel 5× paketimiz 10 saniye önce bitti. Devam etmek için bir hafta bekle ya da oyunu bu hâliyle paylaş.')
  $('#composer small').textContent='✳ Clown Code · '+label
  $('#suggestions').innerHTML='<div class="limit-copy">'+message+'</div>'+
    (waiting?'<progress class="limit-bar"></progress>':
    (waited?'':'<button class="tip" id="waitWeek">'+t('Wait a week','Bir hafta bekle')+'</button>')+
    '<button class="tip selected" id="ship">'+t('Share as is ↗','Bu hâliyle paylaş ↗')+'</button>')
  $('#composer').scrollTop=0
  if($('#ship')) $('#ship').onclick=shareBuild
  if($('#waitWeek')) $('#waitWeek').onclick=()=>{
    project.waiting=true
    showLimit()
    setTimeout(()=>{
      project.waiting=false
      project.waited=true
      if(current===project && project.race.phase==='end')showLimit()
    },1700)
  }
}
function prepare(){
  const mods=current.turns.map((r,i)=>upgrades[i][r.pick][0])
  const route=[]
  while(route.length<(mods.includes('bonus')?4:3)){
    const lane=Math.floor(Math.random()*3)-1
    if(route.length?route.at(-1)!==lane:lane!==0)route.push(lane)
  }
  current.race={mods,route,index:0,score:0,hits:0,lane:mods.includes("twin")?-1:0,progress:0,phase:'ready',streak:0,magnet:mods.includes('magnet')}
}
function paint(){
  const s=current.race
  const finished=s.phase==='end', driving=s.phase==='drive'
  const photoEnd=finished&&s.mods.includes('photo')&&bay.naturalWidth
  photo.hidden=!photoEnd
  canvas.hidden=!!photoEnd
  if(photoEnd)drawPhoto()
  else city(canvas,{...s,tr})
  $('#run').textContent=finished?t('Retry','Tekrar dene'):driving?t('Steer!','Şerit değiştir!'):t('Test drive','Test sürüşü')
  $('#run').disabled=busy||driving||!!current.result
  $('#left').disabled=$('#right').disabled=busy||finished
  $('#demo header small').textContent='★ '+total()+' · '+t('Best scores','Toplam puan')
  $('#terminal pre').textContent=finished?
    s.hits+'/'+s.route.length+' · '+s.score+t(' pts · Best ',' puan · Rekor ')+current.turns.at(-1).best:
    t('← → or tap a lane. Cross the green gates.','Ok tuşlarıyla ya da şeride dokunarak yeşil kapılardan geç.')
}
function startDrive(){
  if(busy||!current.race||current.result)return
  if(current.race.phase==='end'){prepare();render()}
  const s=current.race,has=id=>s.mods.includes(id)
  if(s.phase!=='ready')return
  s.phase='drive'
  $('#new').disabled=true
  document.querySelectorAll('.file').forEach(el=>el.disabled=true)
  if(has('bot'))s.lane=s.route[0]
  const duration=1500/(has('turbo')?1.25:1)/(has('slow')?.7:1)
  let last=performance.now()
  paint()
  function frame(now){
    if(current.race!==s)return
    s.progress+=Math.max(0,Math.min(60,now-last))/duration
    last=now
    if(s.progress>.52)s.notice=''
    if(s.progress>=1){
      const target=s.route[s.index]
      let match=s.lane===target||(has('twin')&&-s.lane===target)
      const saved=!match&&s.magnet
      if(saved){s.magnet=false;s.lane=target;match=true}
      s.index++
      const end=s.index===s.route.length
      if(match){
        let pts=100+(has('traffic')?50:0)+(has('turbo')?100:0)+(has('combo')?75*s.streak:0)+(has('mirror')?150:0)+(has('rain')?100:0)
        if(end&&has('gold'))pts*=2
        if(end&&has('jackpot')&&s.hits===s.index-1)pts+=1000
        s.hits++;s.streak++;s.score+=pts
        s.notice=(saved?t('Magnet ','Mıknatıs '):'')+'+'+pts
      }else{
        s.streak=0
        s.notice=t('Miss! Blame the model.','Kaçtı! Suçu modele at.')
      }
      s.progress=0
      if(end){
        s.phase='end'
        const turn=current.turns.at(-1)
        turn.best=Math.max(turn.best||0,s.score)
        s.notice=s.hits===s.index?t('Perfect!','Kusursuz!'):s.hits+'/'+s.index+t(' gates',' kapı')
        render()
        return
      }
    }
    city(canvas,{...s,tr})
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
function steer(delta,absolute=false){
  const s=current.race
  if(!s||busy||s.phase==='end'||document.querySelector('dialog[open]'))return
  const direction=s.mods.includes('mirror')?-1:1
  s.lane=Math.max(-1,Math.min(1,(absolute?0:s.lane)+direction*delta))
  if(!s.index&&s.mods.includes('bot'))s.lane=s.route[0]
  if(s.phase==='ready')paint()
}
$('#left').onclick=()=>steer(-1)
$('#right').onclick=()=>steer(1)
$('#run').onclick=startDrive
canvas.onclick=e=>steer(Math.floor(3*e.offsetX/canvas.clientWidth)-1,true)
window.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT'||e.repeat)return
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    steer(e.key==='ArrowLeft'?-1:1)
  }
})
function shareBuild(){
    const model=current.model
    if(!current.result){
      const pic=document.createElement('canvas')
      const source=canvas.hidden?photo:canvas
      pic.width=source.width;pic.height=source.height
      pic.getContext('2d').drawImage(source,0,0)
      current.result={pic,model:models[model][0],cost:cost(),points:total(),restart:newProject}
    }
    current.result.tr=tr
    openY(current.result)
}
$('#send').onclick=()=>{
  if(busy)return
  clearTimeout(timer)
  const {turns,model,pick}=current
  if(turns.length===5)return
  turns.push({model,pick})
  current.pick=0
  busy=true
  step=0
  render()
  function advance(){
    if(++step<3){
      render()
      timer=setTimeout(advance,step===1?1900:900)
      return
    }
    prepare()
    busy=false
    pressed=false
    render()

  }
  timer=setTimeout(advance,800)
}
$('#model').onchange=e=>{current.model=Number(e.target.value)}
$('#lang').onclick=()=>{
  document.body.classList.remove('drawer')
  tr=!tr
  try{localStorage.language=JSON.stringify(tr)}catch{}
  render()
}
$('#new').onclick=newProject
$('#menu').onclick=()=>document.body.classList.toggle('drawer')
document.addEventListener('keydown',e=>{if(e.key==='Escape') document.body.classList.remove('drawer')})
newProject()
