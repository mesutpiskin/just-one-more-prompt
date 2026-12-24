(() => {
 const cache=new WeakMap()
 window.city=(canvas,state)=>{
  if(cache.has(canvas))return cache.get(canvas)(state)
  const W=400,H=210
  canvas.width=W*2;canvas.height=H*2
  const screen=canvas.getContext('2d')
  screen.imageSmoothingEnabled=false
  function layer(){
   const a=document.createElement('canvas')
   a.width=W;a.height=H
   return a.getContext('2d')
  }
  const sky=layer(),town=layer(),road=layer(),frame=layer()
  let c=sky,seed=1293
  const r=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
  function b(x,y,w,h,col){
   c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
  }
  function grad(y,h,colors){
   let g=c.createLinearGradient(0,y,0,y+h)
   colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a))
   b(0,y,400,h,g)
  }
  function glow(x,y,size,col){
   let g=c.createRadialGradient(x,y,0,x,y,size)
   g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
   b(x-size,y-size,size*2,size*2,g)
  }
  const ink='#100d2a',pink='#ff438e',cyan='#46faff'
  grad(0,112,['#312481','#8335bb','#ef5798','#ff8865','#ffd38c'])
  for(let i=0;i<88;i++)b(r(400),r(54),1,1,'#fff7db99')
  glow(200,76,110,'#ff9759cc')
  for(let i=-40;i<=40;i++){
   const w=Math.sqrt(1600-i*i)
   if(i<0||i%6>i/14)b(200-w,75+i,w*2,1,i<-8?'#fff7ad':i<8?'#ffda76':'#ff9960')
  }
  for(let i=0;i<34;i++){
   const x=r(400),y=24+r(68)
   if(Math.abs(x-200)>46)b(x,y,5+r(40),1+r(2),'#ffaff04f')
  }
  grad(111,99,['#cb638e','#4c398c','#172257','#070e27'])
  for(let i=0;i<1800;i++){
   const x=r(400),y=111+r(99)
   b(x,y,2+r(16),1,Math.abs(x-196)<r(y-75)?'#ffb370aa':r(2)?'#3fcbff44':'#2a1c5666')
  }
  c=town
  function tower(x,y,w,far){
   const neon=[pink,cyan,'#ad72ff','#ffc478'][r(4)]
   const col=far?'#923c80':r(2)?'#261749':'#171437'
   b(x,y,w,115-y,col)
   b(x+w*.61,y,w*.39,115-y,'#28104466')
   b(x+w/4,y-3,w/2,3,col)
   if(!r(3)){
    b(x+w/2,y-13,1,11,col);b(x+w/2,y-14,1,2,pink)
   }
   for(let j=y+3;j<112;j+=4){
    for(let k=x+2;k<x+w-2;k+=4)if(!r(3))b(k,j,2,r(2)+1,neon+(far?'70':'be'))
   }
   if(!far){
    b(x,y,w,1,neon)
    b(x+(x<200?w-1:0),y,1,115-y,neon)
    if(w>19){
     b(x+3,y+7,5,18,ink)
     for(let j=0;j<4;j++)b(x+4,y+8+j*4,3,2,neon)
     glow(x+6,y+16,15,neon+'55')
    }
   }
  }
  for(let x=0;x<400;x+=8)tower(x,99-r(18)-Math.abs(x-200)*.23,9+r(7),true)
  for(let x=0;x<400;){
   const w=12+r(17)
   if(x<148||x>233)tower(x,102-(.17+r(35)/100)*Math.abs(x-200)-r(14),w,false)
   x+=w-1
  }
  tower(86,21,22,false);tower(297,30,18,false)
  function palm(x,y,s,side){
   c.save();c.translate(x,y);c.scale(s*side,s)
   for(let j=0;j<86;j++)b(-j*j/470,j,3+j*.04,1,'#0e0b24')
   for(let k=0;k<10;k++){
    const dir=k%2?1:-1,len=10+r(24),slope=.2-r(18)*.1
    for(let j=0;j<len;j++){
     const a=dir*j,v=slope*j+j*j/len*.9
     b(a,v,2,2,ink)
     if(j%2)b(a,v,1,2+r(6),ink)
    }
   }
   c.restore()
  }
  palm(40,38,1.18,1);palm(362,30,1.25,-1)
  palm(114,72,.64,1);palm(280,68,.7,-1)
  b(0,111,400,5,ink)
  c=road
  grad(115,95,['#723465','#25204b','#161431','#0f1026'])
  c.globalAlpha=.31
  for(let j=0;j<95;j++)c.drawImage(town.canvas,0,Math.max(0,111-j),400,1,r(5)-2,115+j,400,1)
  c.globalAlpha=1
  for(let j=0;j<95;j++){
   const y=115+j
   for(let side of [-1,1]){
    const x=200+side*(34+j*2.7)
    b(x,y,side*190,1,'#17132f')
    b(x,y,side*(6+j*.2),1,'#573262')
    b(x,y,side*4,1,pink)
    if(j%23<14)b(200+side*(12+j*.96),y,side*(1+j*.06),1,'#ffb0b8')
    b(200+side*(60+j*3.7),y,side*20,1,cyan)
    for(let i=0;i<4;i++)b(200+side*(16+j*1.7+r(32)),y,r(15),1,i%2?'#fe469553':'#228bee55')
   }
   b(176+r(42),y,2+r(28),1,'#ff964844')
  }
  for(let i=0;i<640;i++)b(r(400),115+r(95),r(16),1,'#100f2980')
  for(let side of [-1,1])for(let i=0;i<4;i++){
   let x=200+side*[38,58,96,161][i],y=116+[0,6,19,36][i],h=[14,25,46,80][i]
   b(x,y-h,i<2?1:3,h,ink);b(x,y-h,-side*h*.32,2,ink)
   b(x-side*h*.12,y-h+2,-side*h*.22,2,cyan);glow(x-side*h*.26,y-h+3,h*.33,'#36ecffba')
  }
  function car(x,y,s){
   c.save();c.translate(x,y);c.scale(s,s)
   glow(-39,10,36,'#ff003c6f');glow(39,10,36,'#ff003c6f')
   b(-64,1,128,5,'#0b071f')
   for(const d of [-1,1]){
    c.save();c.scale(d,1)
    b(37,-17,15,19,'#080721')
    for(let i=0;i<17;i++){
     b(0,-46+i,29+i,1,'#ff3356')
     if(i>2)b(0,-46+i,25+i,1,i<7?'#744376':'#17132d')
    }
    b(0,-46,27,1,'#ffb082')
    b(44,-35,9,4,'#ff244b')
    b(41,-32,6,3,ink)
    b(0,-31,48,4,'#ee1740')
    b(0,-28,54,17,'#b10038')
    b(0,-12,51,6,'#750c38')
    b(0,-7,47,5,ink)
    b(0,-29,51,2,'#ff755f')
    b(0,-25,52,11,'#260f2a')
    b(5,-23,44,3,'#fe0037')
    b(11,-23,37,1,'#fff3bd')
    b(42,-21,6,4,'#ff2547')
    b(15,-20,24,1,'#ff5972')
    b(26,-11,19,2,'#ff2641')
    b(31,-7,11,4,'#a36582')
    b(32,-6,9,2,ink)
    b(51,-26,2,11,'#ff799d')
    glow(34,-21,17,'#ff264474')
    c.restore()
   }
   b(-12,-14,24,9,ink);b(-9,-13,18,6,'#ffeabc')
   for(let j=-7;j<8;j+=3)b(j,-12,2,4,'#342644')
   c.restore()
  }
  function draw(s){
   const {mods,route,index,lane,score,phase,progress,tr,notice}=s
   const has=id=>mods.includes(id)
   const gold=has('gold')&&index===route.length-1
   const target=route[index]
   c=frame
   c.drawImage(sky.canvas,0,0)
   c.drawImage(town.canvas,0,0)
   c.drawImage(road.canvas,0,0)
   for(let k=0;k<6;k++){
    const d=((k+progress*3)%6)/6
    for(const side of [-1,1]) b(200+side*(12+d*d*91),115+d*d*94,2+d*3,2+d*7,'#ffeece')
   }
   function text(str,x,y,size,color='#fff'){
    c.fillStyle=color;c.font='bold '+size+'px monospace';c.textAlign='center'
    c.fillText(str,x,y)
   }
   if(target!==undefined){
    const d=.36+.64*progress*progress, y=115+d*69
    const x=200+target*104*d, color=gold?'#ffe24c':'#64ff9c'
    if(has('traffic'))for(let l=-1;l<=1;l++)if(l!==target)car(200+l*104*d,y,d*.79)
    const w=12+d*34,h=19+d*42
    glow(x,y-h,30,color+'77')
    b(x-w,y-h,w*2,h,color+'35')
    b(x-w,y-h,3,h,color);b(x+w-3,y-h,3,h,color);b(x-w,y-h,2*w,4,color)
    b(200+104*target-38,198,76,4,color)
    text(['◀','◆','▶'][target+1],x,y-h-4,16,color)
   }
   const x=200+104*lane
   if(has('twin')&&lane!==0)car(400-x,186,.72)
   car(x,186,.72)
   if(has('turbo')&&phase==='drive')for(const dx of [-23,23])glow(x+dx,193,14,cyan)
   if(has('rain'))for(let i=0;i<105;i++)b((i*127)%400,(i*43+progress*210)%210,1,6,'#bef2ff9c')
   b(0,0,400,24,'#090919dc')
   text((tr?'KAPI ':'GATE ')+Math.min(index+1,route.length)+'/'+route.length,48,17,12)
   text(score+' '+(tr?'PUAN':'PTS'),343,17,13,'#ffe0ab')
   const next=route[index+1]
   const hint=has('gps')&&next!==undefined?(tr?'SONRA ':'NEXT ')+['◀','◆','▶'][next+1]:''
   text([has('mirror')?(tr?'TERS':'REVERSE'):'',hint].filter(Boolean).join(' · '),196,17,12,cyan)
   if(notice){
    b(70,32,260,25,'#121122dd')
    text(notice,200,49,13,'#fff1bf')
   }
   if(phase==='drive')b(0,205,400*(1-progress),5,'#67ffc8')
   screen.drawImage(frame.canvas,0,0,800,420)
  }
  cache.set(canvas,draw)
  draw(state)
 }
})()
