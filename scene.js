(() => {
  const cache = new WeakMap()
  window.scene = (canvas, effect = 'normal') => {
    if (cache.has(canvas)) return cache.get(canvas)(effect)
    canvas.width = 800
    canvas.height = 420
    const screen = canvas.getContext('2d')
    screen.imageSmoothingEnabled = false
    const layer = () => {
      const el = document.createElement('canvas')
      el.width = 400
      el.height = 210
      return el.getContext('2d')
    }
    const bg = layer(), frame = layer()
    let c = bg, seed = 73
    const rnd = n => ((seed = seed * 16807 % 2147483647) / 2147483647 * n) | 0
    function box(x,y,w,h,color) {
      c.fillStyle = color
      c.fillRect(Math.round(x), Math.round(y), w, h)
    }
    function disk(x,y,r,color) {
      for (let j=-r;j<=r;j++) {
        const w = Math.round(Math.sqrt(r*r-j*j))
        box(x-w,y+j,2*w+1,1,color)
      }
    }
    function star(x,y,s,color) {
      box(x-s,y,2*s+1,1,color)
      box(x,y-s,1,2*s+1,color)
    }
    const sky = c.createLinearGradient(0,0,0,160)
    ;['#432883','#8551d4','#de82d7','#ffaca2','#ffda99','#f096bb'].forEach((v,i)=>sky.addColorStop(i/5,v))
    box(0,0,400,210,sky)
    for(let i=0;i<80;i++) star(rnd(400),rnd(70),i%14 ? 0 : 1,'#ffe7f6aa')
    const halo = c.createRadialGradient(259,89,12,259,89,96)
    halo.addColorStop(0,'#ffec97aa')
    halo.addColorStop(1,'#ffac7600')
    box(150,0,220,175,halo)
    disk(259,89,32,'#ffe798')
    disk(259,88,30,'#fff9bf')
    for(let i=0;i<6;i++) box(217,89+i*4,84,1+(i>>1),'#ffb68b')
    function cloud(x,y,w) {
      for(let i=0;i<w;i+=3) {
        const h = Math.round((4+Math.sin(i*.15)*3+Math.sin(i*.26)*2+10*Math.sin(i/w*Math.PI))*Math.sin(i/w*Math.PI))
        box(x+i,y-h,3,h+1,'#ffc2b0')
        box(x+i,y-h,3,2,'#ffdfb5')
        if(h>5) box(x+i,y-Math.floor(h*.65),3,Math.floor(h*.65),'#f49ac7')
      }
      for(let i=0;i<8;i++) box(x-12+rnd(w),y+2+rnd(6),rnd(26)+5,1,'#ffcdba')
    }
    cloud(-18,49,113)
    cloud(109,69,83)
    cloud(308,43,110)
    cloud(281,84,86)
    cloud(34,85,75)
    for(let i=0;i<5;i++){
      const x=177+i*8, y=45+Math.round(Math.sin(i)*4)
      box(x-2,y,2,1,'#6c407f')
      box(x,y+1,1,1,'#6c407f')
      box(x+1,y,2,1,'#6c407f')
    }
    function ridge(points,base,light,cap) {
      for(let i=1;i<points.length;i++) {
        const [x,y]=points[i-1], [u,v]=points[i]
        for(let j=x;j<u;j+=2) {
          const top=Math.round(y+(j-x)*(v-y)/(u-x))+rnd(3)
          box(j,top,2,210-top,base)
          if(v>y) box(j,top,2,rnd(6)+Math.floor((u-j)*.65),light)
          if(cap && top<91) box(j,top,2,rnd(4)+Math.floor((92-top)*.4),cap)
        }
      }
    }
    ridge([[0,94],[44,62],[86,106],[134,78],[156,103],[170,94],[219,129],[255,114],[272,119],[319,70],[351,101],[399,68]],'#ab66bd','#e589bb','#ffd0bc')
    ridge([[0,76],[79,120],[102,101],[186,145],[208,139],[244,151],[285,120],[297,126],[374,80],[400,98]],'#74469e','#9755b2')
    function pine(x,y,h,color) {
      box(x-1,y-h,2,h,color)
      for(let k=1;k<5;k++){
        const w=Math.ceil(h*(k+2)/32)
        for(let j=0;j<w;j++) box(x-j,y-h+Math.floor((k-1)*h*.18)+2*j,2*j+1,2,color)
      }
    }
    for(let l=0;l<2;l++){
      const color=l?'#362364':'#573781'
      for(let x=0;x<400;x+=4){
        const y= Math.round(132+l*33+Math.sin(x*.023-2)*16+Math.sin(x*.057)*5)
        box(x,y,4,210-y,color)
        pine(x,y+6,10+rnd(24),color)
      }
    }
    pine(15,174,90,'#231947')
    pine(383,158,92,'#231947')
    pine(360,158,55,'#302058')
    function island(x,y,w,h) {
      for(let i=0;i<w;i+=4){
        const depth=Math.round(h*(.35+.65*Math.sin(Math.PI*i/w)))+rnd(9)
        box(x+i,y,4,depth,'#1c1437')
        box(x+i,y+5,4,Math.floor(depth*.6),'#422552')
        for(let j=8;j<depth-6;j+=5)
          box(x+i,y+j,4,4,['#583064','#2e1d45','#37204b','#714073'][rnd(4)])
        box(x+i,y+4,4,3+rnd(4),'#994867')
        box(x+i,y,4,5+rnd(3),'#197456')
        box(x+i,y,4,3+rnd(2),'#53c946')
        box(x+i,y-1,4,2,'#c3fb54')
        if(!rnd(3)){
          box(x+i,y-4,1,4,'#83e546')
          box(x+i+1,y-3,2,1,'#83e546')
          if(!rnd(3)) box(x+i-1,y-5,3,2,'#fff595')
        }
        if(!rnd(8)){
          const n=4+rnd(8)
          for(let a=0;a<n;a++) box(x+i+a%2,y+4+a*2,2,2,a%2?'#33874e':'#47bc53')
        }
      }
    }
    island(-24,155,180,94)
    island(182,130,64,35)
    island(285,149,144,91)
    island(315,95,52,19)
    c=frame
    let x=88, lift=0, vy=0, dx=0, last=0, t=0, raf
    const collected = [], keys = new Set()
    function jump(){
      if(!lift) vy=218
    }
    canvas.style.touchAction='manipulation'
    canvas.addEventListener('pointerdown',jump)
    const keydown=e=>{
      if(document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
      if(e.code==='Space' && e.target.tagName!=='BUTTON'){
        e.preventDefault()
        if(!e.repeat) jump()
      }
      if(['ArrowRight','ArrowLeft'].includes(e.code)) {
        e.preventDefault()
        keys.add(e.code)
      }
    }
    const keyup=e=>keys.delete(e.code)
    const clear=()=>keys.clear()
    window.addEventListener('keydown',keydown)
    window.addEventListener('keyup',keyup)
    window.addEventListener('blur',clear)
    function cube(x,y,boss=false) {
      c.save()
      c.translate(Math.round(x),Math.round(y))
      if(boss) c.scale(2,2)
      const palette=boss?['#cd244f','#ff5366','#ff9881']:['#56ab25','#b0f935','#eaff93']
      box(-10,-19,20,18,'#19102e')
      box(-9,-20,18,20,'#19102e')
      box(-8,-18,16,16,palette[0])
      box(-8,-18,15,14,palette[1])
      box(-8,-18,15,2,palette[2])
      box(-8,-16,2,10,palette[2])
      if(dx<0||boss)c.scale(-1,1)
      const blink=t%3.1>2.98
      for(const a of [-3,4]) {
        box(a,-11,2,blink?1:4,'#19102e')
        if(boss) box(a+(a<0?-1:1),-12,2,1,'#19102e')
      }
      box(0,-7,3,1,'#19102e')
      if(!boss) box(-5,-8,2,1,'#ef9275')
      c.restore()
    }
    function draw(now){
      if(!canvas.isConnected && last) {
        cancelAnimationFrame(raf)
        window.removeEventListener('keydown',keydown)
        window.removeEventListener('keyup',keyup)
        window.removeEventListener('blur',clear)
        cache.delete(canvas)
        return
      }
      const dt=Math.min(.04,(now-last)/1000)
      last=now
      t+=dt
      dx=Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft'))
      const fast=effect==='speed'
      x=(x+400+(fast?(dx||1)*330:dx*109)*dt)%400
      vy-=510*dt
      lift=Math.max(0,lift+dt*vy)
      if(!lift)vy=0
      c.drawImage(bg.canvas,0,0)
      for(let i=0;i<16;i++){
        star((i*73+t*7)%400,36+i*10+Math.sin(t+i)*4,i%5?0:1,'#fff8b6')
      }
      for(const [i,[a,b]] of [[132,115],[159,100],[186,91],[213,89],[240,91],[267,100],[294,115]].entries()){
        if(collected[i]>t) continue
        if(lift>0 && Math.abs(x-a)<13 && Math.abs(135-lift-b)<23){
          collected[i]=t+3
          star(a,b,6,'#fff69c')
          continue
        }
        const y=b+Math.round(Math.sin(t*3+i)*2)
        const w=Math.round(2+3*Math.abs(Math.cos(t*2+i*.3)))
        box(a-w,y-4,w*2+1,9,'#963f43')
        box(a-w+1,y-6,w*2-1,13,'#e98b24')
        box(a-w+1,y-5,w*2-1,9,'#ffdf3a')
        box(a-1,y-3,2,6,'#ff9526')
        box(a-w+1,y-4,2,4,'#fffbc5')
      }
      if(effect==='boss') cube(343,148,true)
      const ground=x<156?154:x<182?154-(x-156):x<246?129:x<285?129+(x-246)*.49:148
      box(x-10,ground,20,2,'#22172d77')
      const y=ground-lift-Math.round(Math.abs(Math.sin(t*(dx||fast?12:2.2)))*(dx||fast?4:1))
      if(fast) for(let i=4;i>0;i--){
        c.globalAlpha=.65-i*.13
        cube(x-i*10*(dx||1),y)
      }
      c.globalAlpha=1
      if(effect==='multi')cube(x>360?x-28:x+28,y)
      cube(x,y)
      screen.save()
      if(effect==='gravity'){
        screen.translate(0,420)
        screen.scale(1,-1)
      }
      screen.drawImage(c.canvas,0,0,800,420)
      if(effect==='realism'){
        screen.globalCompositeOperation='screen'
        screen.filter='blur(9px) saturate(210%)'
        screen.drawImage(c.canvas,0,0,800,420)
      }
      screen.restore()
      raf=requestAnimationFrame(draw)
    }
    cache.set(canvas,next=>{ effect=next })
    draw(performance.now())
  }
})()
