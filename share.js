// Local rendering only. X gets the text and link when the player opens the intent.
(function () {
  'use strict';

  function labels({ tr, cost, revenue, views, reply }) {
    const locale = tr ? 'tr-TR' : 'en-US';
    const usd = new Intl.NumberFormat(locale, {
      style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol'
    });
    return {
      cost: usd.format(cost),
      revenue: usd.format(revenue),
      views: views.toLocaleString(locale),
      reply: '“' + reply + '”'
    };
  }

  window.shareURL = function (data) {
    const { tr, model } = data;
    const s = labels(data);
    const text = tr
      ? model + ' ile oyun yaptım. Masraf ' + s.cost + '. Elon Mask ' + s.reply + ' dedi, ' + s.revenue + ' oyun parası kazandım.\n\nJust One More Prompt · Parodi'
      : 'I spent ' + s.cost + ' building a game with ' + model + '. Elon Mask said ' + s.reply + ' and I made ' + s.revenue + ' in fake money.\n\nJust One More Prompt · Parody';
    const url = new URL('https://twitter.com/intent/tweet');
    url.searchParams.set('text', data.caption ? data.caption + (tr ? '\n5 komut. '+data.points+' puan. Net ' : '\n5 prompts. '+data.points+' points. Net ') + labels({...data,revenue:data.revenue-data.cost}).revenue + ' · Clown Code (' + (tr?'parodi':'parody') + ')' : text);
    if (/^https?:$/.test(location.protocol)) {
      url.searchParams.set('url', location.origin + location.pathname);
    }
    return url.href;
  };

  window.downloadCard = function (canvas, data) {
    const { tr, model } = data;
    const s = labels(data);
    const card = document.createElement('canvas');
    card.width = 1200;
    card.height = 900;
    const c = card.getContext('2d');
    const ink = '#151225', violet = '#a992ff', lime = '#ceff66', white = '#faf8ff';
    function box(x, y, w, h, color) {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    }
    function label(value, x, y, px, width, color = white, family = 'monospace') {
      c.fillStyle = color;
      c.font = 'bold ' + px + 'px ' + family;
      c.fillText(value, x, y, width);
    }
    box(0, 0, 1200, 900, violet);
    box(12, 12, 1176, 876, ink);
    for (let y = 32; y < 880; y += 22) {
      for (let x = 32; x < 1180; x += 22) box(x, y, 2, 2, '#3b3355');
    }
    label('>_', 54, 90, 54, 72, lime);
    label(data.caption?'Clown Code':'Just One More Prompt', 148, 90, 54, 674, white, 'sans-serif');
    box(854, 44, 292, 54, lime);
    label(tr ? 'PARODİ / OYUN' : 'PARODY / GAME', 882, 81, 29, 244, ink);
    // Fit the complete game frame even on portrait devices.
    const w = 710, h = 404;
    box(54, 138, w + 8, h + 8, violet);
    box(58, 142, w, h, '#090819');
    const scale = Math.min(w / canvas.width, h / canvas.height);
    const dw = canvas.width * scale, dh = canvas.height * scale;
    c.imageSmoothingEnabled = false;
    c.drawImage(canvas, 58 + (w - dw) / 2, 142 + (h - dh) / 2, dw, dh);
    const rows = [
      ['MODEL', model],
      [tr ? 'AI MASRAFI' : 'AI COST', s.cost],
      [tr ? 'GÖRÜNTÜLENME' : 'VIEWS', s.views],
    ];
    rows.forEach(([key, value], i) => {
      const y = 138 + i * 142;
      box(798, y, 348, 128, '#27213e');
      label(key, 822, y + 40, 23, 300, violet);
      label(value, 822, y + 96, 38, 300);
    });
    box(54, 580, 1092, 208, lime);
    label(data.caption ? (tr?'NET KÂR · OYUN':'NET PROFIT · GAME') : tr ? 'OYUN İÇİ KAZANÇ' : 'IN-GAME PAYOUT', 82, 634, 28, 480, ink);
    label(data.caption ? labels({...data,revenue:data.revenue-data.cost}).revenue : s.revenue, 78, 746, 94, 562, ink, 'sans-serif');
    box(679, 610, 3, 144, ink);
    label('ELON MASK', 718, 634, 28, 390, ink);
    label(s.reply, 718, 734, 60, 390, ink, 'sans-serif');
    label(data.caption || (tr ? 'SEN KAÇ DOLAR KAZANIRSIN?' : 'CAN YOU BEAT MY SCORE?'), 54, 852, 24, 610, violet);
    if (/^https?:$/.test(location.protocol)) {
      c.textAlign = 'right';
      label(location.host + location.pathname, 1146, 852, 19, 455);
    }
    const link = document.createElement('a');
    link.download = 'just-one-more-prompt-' + (tr ? 'tr' : 'en') + '.png';
    link.href = card.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
  };
})();

// X web intents accept text and links only. Prepare the file before the user
// clicks so the native share call retains transient user activation.
function setupSharing(canvas,data,button,note){
  const t=(tr,en)=>data.tr?tr:en
  const intent=shareURL(data)
  const params=new URL(intent).searchParams
  const text=[params.get('text'),params.get('url')].filter(Boolean).join('\n')
  const link=document.createElement('a')
  link.download='clown-code.png'
  link.href=canvas.toDataURL('image/png')
  function fallback(){
    button.textContent=t('Görseli indir + X taslağı','Save screenshot + X draft')
    note.textContent=t('İndirilen clown-code.png dosyasını X taslağına ekle.','Attach the downloaded clown-code.png to the X draft.')
    button.onclick=()=>{
      link.click()
      window.open(intent,'_blank','noopener,noreferrer')
    }
  }
  fallback()
  if(!navigator.share||!navigator.canShare)return
  canvas.toBlob(blob=>{
    if(!blob||!button.isConnected)return
    const files=[new File([blob],link.download,{type:'image/png'})]
    const payload={files,text}
    if(!navigator.canShare(payload))return
    button.textContent=t('Görselle paylaş ↗','Share screenshot ↗')
    note.textContent=t('Açılan paylaşım menüsünde X’i seç.','Choose X in the share sheet.')
    button.onclick=async()=>{
      try{await navigator.share(payload)}
      catch(error){if(error.name!=='AbortError')fallback()}
    }
  })
}
