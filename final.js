(() => {
  const runs = new WeakMap();
  const posts = [
    ['15 dakikada GTA 6 gibi bir oyun yaptım. 14 dakikası bu gönderiyi yazmakla geçti.', 'Built a game like GTA 6 in 15 minutes. Spent 14 writing this post.', 'Video neden 2 saniye?', 'Why is the clip two seconds long?', 'Üçüncü saniyede çöküyor.', 'It crashes on the third.'],
    ['Tek promptla 1 milyar satır kod yazıp araba yarışı yaptım. Direksiyon ikinci promptta.', 'One prompt. A billion lines of code. A racing game. Steering ships in prompt two.', 'Fren?', 'Brakes?', 'Üçüncü prompt.', 'Prompt three.'],
    ['GTA 6 çıkmadan kendi GTA 6’mı yaptım. Arabadan çıkmayı da yarın eklerim.', 'I made my own GTA 6 before GTA 6. Tomorrow I’ll add getting out of the car.', 'Kapı nerede?', 'Where’s the door?', 'Camdan çık.', 'Use the window.'],
    ['1 milyar satır kod yazdım. Son satırda AI’a nasıl çalıştıracağımı sordum.', 'I wrote a billion lines of code. On the last line I asked AI how to run it.', 'İlk satır ne?', 'What’s line one?', 'Tabii, işte kodun.', 'Sure, here’s your code.'],
    ['Araba hiç yakıt tüketmiyor. Şehri hareket ettiriyorum.', 'My car uses zero fuel. I move the city instead.', 'Şarj girişi nerede?', 'Where’s the charging port?', 'Belediyede.', 'At City Hall.'],
    ['Dün bir oyuncum vardı. Bugün iki. İkisini de ben oynuyorum.', 'One player yesterday. Two today. I play both.', 'İkisiyle de konuşabilir miyim?', 'Can I talk to them both?', 'İkisi de meşgul.', 'Both busy.'],
    ['Oyunu ücretsiz yayınladım. Kaynak kodu için yoruma DİREKSİYON yaz.', 'Free game. Reply STEERING WHEEL for the source code.', 'DİREKSİYON', 'STEERING WHEEL', 'Bende de yok.', 'I need one too.'],
    ['AI işimi elimden aldı. Şimdi tam zamanlı hatalarını paylaşıyorum.', 'AI took my job. Now I post its bugs full time.', 'Peki para nereden geliyor?', 'Who pays you for that?', 'Ben.', 'Me.'],
    ['Oyun motorumu açık kaynak yaptım. Kaputu kaldırmanız yeterli.', 'I open-sourced my game engine. Just lift the hood.', 'Motor yok?', 'There’s no engine?', 'Bulutta.', 'It’s in the cloud.']
  ];
  function shuffle(run) {
    const deck = posts.filter(p => !run.options?.includes(p));
    run.options = Array.from({length:3}, () => deck.splice(Math.floor(Math.random()*deck.length),1)[0]);
    run.pick = 0;
  }
  window.openY = function (config) {
    const {tr, pic, model, cost, restart} = config;
    const key = pic || config;
    if (!runs.has(key)) {
      const shot = document.createElement('canvas');
      shot.width = pic.width;
      shot.height = pic.height;
      shot.getContext('2d').drawImage(pic,0,0);
      const run = {shot};
      shuffle(run);
      runs.set(key,run);
    }
    const run = runs.get(key);
    const t = (turkish, english) => tr ? turkish : english;
    const locale = t('tr-TR','en-US');
    const usd = n => n.toLocaleString(locale,{style:'currency',currency:'USD'});
    const dlg = document.createElement('dialog');
    dlg.id = 'y-feed';
    dlg.setAttribute('aria-label',t('Y parodi simülasyonu','Y parody simulator'));
    dlg.innerHTML = '<div class="y-chrome"><span>● ● ●</span><div>y.local / '+t('parodi','parody')+'</div><button aria-label="'+t('Kapat','Close')+'">×</button></div><div class="y-body"></div>';
    document.body.append(dlg);
    dlg.querySelector('button').onclick = () => dlg.close();
    dlg.onclose = () => dlg.remove();
    const body = dlg.lastElementChild;
    const get = selector => body.querySelector(selector);
    function draw() {
      const row = run.options[run.pick];
      const caption = t(row[0],row[1]);
      const reply = t(row[4],row[5]);
      body.innerHTML = '<div class="y-profile"><div class="y-avatar">Y</div><div>'+t('Sen','You')+' <span>@buildinpublic</span><br><span>'+t('Oyun içi paylaşım','Simulated post')+' · ★ '+config.points+'</span></div></div>';
      if (!run.views) {
        body.innerHTML += '<div class="y-top">'+t('Gönderini seç','Pick your post')+'<button class="y-shuffle">⟳ '+t('Karıştır','Shuffle')+'</button></div>'+
          run.options.map((p,i)=>'<button class="y-pick" aria-pressed="'+(i===run.pick)+'">'+t(p[0],p[1])+'</button>').join('')+
          '<div class="y-actions"><button class="y-main">'+t('Y’de paylaş','Post on Y')+' →</button></div>';
        body.querySelectorAll('.y-pick').forEach((button,i)=>{
          button.onclick=()=>{
            run.pick=i;
            body.querySelectorAll('.y-pick').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
          };
        });
        get('.y-shuffle').onclick=()=>{shuffle(run);draw();get('.y-shuffle').focus()};
        get('.y-main').onclick=()=>{
          run.views = Math.floor(10000+config.points*1000+Math.random()*50000);
          run.revenue = Math.round(run.views/100)/100;
          draw();
          get('.y-pay').scrollIntoView({block:'nearest'});
        };
      } else {
        const data = {tr,model,cost,points:config.points,caption,reply,views:run.views,revenue:run.revenue};
        body.innerHTML += '<div class="y-text">'+caption+'</div><div class="y-metrics">'+run.views.toLocaleString(locale)+' '+t('görüntüleme','views')+'　♡ '+Math.round(run.views/35).toLocaleString(locale)+'</div>'+
          '<div class="y-line"><div class="y-avatar">?</div><div><span>@dev404</span><br>'+t(row[2],row[3])+'</div></div>'+
          '<div class="y-line"><div class="y-avatar">M</div><div><b>Elon Mask</b> <span>@elonmask</span><br>'+reply+'</div></div>'+
          '<div class="y-pay">'+t('Kurgusal ödeme','Fictional payout')+' '+usd(run.revenue)+' − '+usd(cost)+' '+t('masraf','cost')+'<div>'+t('Net','Net')+' '+usd(run.revenue-cost)+'</div></div>'+
          '<div class="y-actions"><button class="y-save">↓ PNG</button><a target="_blank" rel="noopener noreferrer">'+t('Gerçek X taslağı','Real X draft')+' ↗</a><button class="y-main">'+t('Tekrar oyna','Play again')+'</button></div><span>'+t('PNG’yi taslağa kendin ekleyebilirsin.','Attach the PNG to your draft manually.')+'</span>';
        get('.y-save').onclick=()=>downloadCard(run.shot,data);
        get('a').href=shareURL(data);
        get('.y-main').onclick=()=>{dlg.close();restart()};
      }
      get('.y-profile').after(run.shot);
    }
    draw();
    dlg.showModal();
  };
})();
