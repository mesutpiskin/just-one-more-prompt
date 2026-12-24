const $ = selector => document.querySelector(selector)
const canvas = $('canvas')
const photo = document.createElement('canvas')
photo.width=1600
photo.height=840
photo.hidden=true
canvas.after(photo)
const bay=new Image()
bay.src='bay.webp'
bay.onload=()=>{ if(!photo.hidden) drawPhoto() }
function drawPhoto(){
  if(!bay.naturalWidth)return
  const c=photo.getContext('2d')
  c.drawImage(bay,0,-30,1600,900)
  c.fillStyle='#111827cf'
  c.fillRect(1244,735,316,74)
  c.font='bold 37px monospace'
  c.fillStyle='#fff'
  c.fillText(pressed?'1 FPS · 0 km/h':'ULTRA · 0 km/h',1250,786)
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
  if(busy)return
  const id=projects.length
  projects.push({name:names[id]||'neon-bay-v'+(id+1),turns:[],model:2,pick:0})
  load(projects[id])
}
function load(project){
  if(busy)return
  clearTimeout(timer)
  current=project
  pressed=false
  document.body.classList.remove('drawer')
  render()
}
const cost=()=>current.turns.reduce((sum,r)=>sum+models[r.model][1],0)/100
const actions=()=>tr?['Gaza bas','Sağa dön','Trafiği başlat','Arkadaşını çağır','Oyunu başlat']:['Accelerate','Turn right','Start traffic','Invite a friend','Launch game']
const bugs=()=>tr?['Şehir denize düştü.','Ufuk ters döndü.','Tüm plakalar aynı.','Oyuncu 2 de sensin.','Oyun reklam panosuna dönüştü.']:['City fell into the sea.','Horizon flipped.','Every plate is identical.','Player two is also you.','Game replaced by a billboard.']
function render(){
  const {turns,model,pick}=current
  const n=turns.length, script=prompts(tr), done=n===script.length && !busy
  const entry=(r,i)=>script[i][r.pick]
  const last=n && entry(turns[n-1],n-1)
  document.documentElement.lang=tr?'tr':'en'
  $('#lang').textContent=tr?'Türkçe  ·  EN':'English  ·  TR'
  $('.bottom a').textContent=t('◇  Classic cube','◇  Klasik küp')
  $('#new').textContent=t('＋  New project','＋  Yeni proje')
  $('#new').disabled=busy
  $('#recent').textContent=t('Projects','Projeler')
  $('#files').innerHTML=projects.map((p,i)=>`<button class="file ${p===current?'selected':''}" data-id="${i}" ${busy?'disabled':''}>⌘　${p.name}</button>`).reverse().join('')
  document.querySelectorAll('.file').forEach(b=>b.onclick=()=>load(projects[b.dataset.id]))
  $('main header b').textContent=(innerWidth<=1100?'Clown Code · ':'')+current.name
  $('main header small').textContent=n+'/5 · '+money(cost())
  $('#chat').innerHTML=n?turns.map((r,i)=>{
    const item=entry(r,i), pending=busy && i===n-1
    const [name,,, ,en,tu]=models[r.model]
    return `<div class="user">${item.text}</div><div class="assistant">
      <b>✳　${name}</b><p>${pending?[t('Thinking…','Düşünüyor…'),progressLine(item.file,tr),item.mode===5?t('Rendering wet asphalt…','Islak asfalt işleniyor…'):t('Compiling with zero adult supervision…','Yetişkin gözetimi olmadan derleniyor…')][step]:item.answer}</p>
      <code class="${pending?'thinking':''}">${pending?'…':'✓'} ${item.file}　+${item.lines.toLocaleString(locale())}</code>
      ${pending||turns.slice(0,i).some(prev=>prev.model===r.model)?'':'<p class="quip">'+t(en,tu)+'</p>'}</div>`
  }).join(''):`<div class="welcome">${mark}<h1>${t('What shall we break today?','Bugün neyi bozalım?')}</h1>
    <p>${t('Pick a prompt to build a racing game in five messages.','Bir komut seç. Beş mesajda yarış oyunu yapalım.')}</p></div>`
  $('#chat').scrollTop=$('#chat').scrollHeight
  $('#composer small').textContent=busy?t('Writing code…','Kod yazılıyor…'):done?t('Build complete · 0 m driven','Oyun hazır · Gidilen yol 0 m'):t('Suggested prompts','Önerilen komutlar')
  $('#suggestions').innerHTML=busy||done?'':script[n].map((item,i)=>`<button class="tip ${pick===i?'selected':''}" aria-pressed="${pick===i}">${item.text}</button>`).join('')
  document.querySelectorAll('.tip').forEach((b,i)=>b.onclick=()=>{
    current.pick=i
    document.querySelectorAll('.tip').forEach((el,j)=>{
      el.classList.toggle('selected',i===j)
      el.setAttribute('aria-pressed',i===j)
    })
    $('#send').focus({preventScroll:true})
  })
  $('#model').innerHTML=models.map(([name,price],i)=>`<option value="${i}" ${i===model?'selected':''}>${name} · ${money(price/100)}</option>`).join('')
  $('#model').disabled=busy||done
  $('#send').disabled=busy
  $('#send').textContent=busy?'•••':done?t('Share on Y ↗','Y’de paylaş ↗'):t('Send ↑','Gönder ↑')
  $('#demo').hidden=!n || (busy && n===1)
  $('#run').disabled=$('#replay').disabled=busy
  if(!n||busy)return
  $('#demo header small').textContent=t('● Live preview','● Canlı demo')
  $('#run').textContent=last.mode===5?t('Floor it','Gaza yüklen'):actions()[last.mode]
  $('#replay').ariaLabel=$('#replay').title=t('Reset demo','Demoyu sıfırla')
  canvas.hidden=last.mode===5
  photo.hidden=!canvas.hidden
  if(canvas.hidden) drawPhoto()
  else city(canvas,last.mode,pressed,tr)
  $('#terminal pre').textContent='$ npm run dev\n✓ '+last.file+' · '+t('compiled','derlendi')+'\n'+(pressed?'⚠ '+(bugs()[last.mode]||t('GPU at 100%. Engine at 0%.','Ekran kartı %100. Motor %0.')):t('Tests passed: 0 / 0','Geçen testler: 0 / 0'))
}
function run(){
  if(busy||!current.turns.length)return
  clearTimeout(timer)
  pressed=false
  render()
  pressed=true
  render()
}
$('#run').onclick=photo.onclick=canvas.onclick=run
$('#replay').onclick=()=>{clearTimeout(timer);pressed=false;render()}
$('#send').onclick=()=>{
  if(busy)return
  clearTimeout(timer)
  const {turns,model,pick}=current
  if(turns.length===5){
    if(!current.result){
      const pic=document.createElement('canvas')
      const source=canvas.hidden?photo:canvas
      pic.width=source.width;pic.height=source.height
      pic.getContext('2d').drawImage(source,0,0)
      current.result={pic,model:models[model][0],cost:cost(),restart:newProject}
    }
    current.result.tr=tr
    openY(current.result)
    return
  }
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
    busy=false
    pressed=false
    render()
    timer=setTimeout(run,550)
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
