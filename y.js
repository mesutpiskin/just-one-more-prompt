// A fictional network. No navigation or external requests.
function yBrowser(panel, composing, feed) {
  const active = Boolean(composing || feed)
  $('article').classList.toggle('social', active)
  if (!active) return
  const author = (icon, name, handle, body, color) => `
    <div class="yrow">
      <div class="avatar" style="background:${color}">${icon}</div>
      <div><b>${name}</b> ${handle==='dev404'?'':'<span class="check">✓</span>'}
        <span class="meta">@${handle} · ${t('now','şimdi')}</span>
        <div class="ybody">${body}</div>
      </div>
    </div>`
  const title = composing ? t('New post','Yeni gönderi') : t('Post','Gönderi')
  const format = n => n.toLocaleString(tr?'tr-TR':'en-US')
  const picture = '<img class="shot" alt="'+t('Game capture','Oyun görüntüsü')+'" src="'+canvas.toDataURL()+'">'
  const mainPost = author('10×', t('You','Sen'), '10xFounder',
    composing ? t('What did you ship today?', 'Bugün ne yayınladın?') : feed.text, '#5338bf')
  panel.insertAdjacentHTML('afterbegin',`
    <div class="chrome"><div><span class="lights">●</span><b>Y　 ${title}</b>　＋</div>
    <div>←　→　↻ <span class="url">▣　y.invalid/${composing?'compose':'10xFounder/status/'+feed.hits}</span></div></div>
    <div class="yhead"><b>Y</b> ${title}<span>${t('GAME PARODY','OYUN İÇİ PARODİ')}</span></div>
    ${mainPost}${picture}
    ${feed ? `<div class="metrics">◯ 2　 ⇄ ${format(Math.floor(feed.hits/220))}　 ♡ ${format(Math.floor(feed.hits/35))}　 ▥ ${format(feed.hits)} ${t('views','izlenme')}</div>
    ${author('&lt;/&gt;','Senior Dev','dev404',feed.comment,'#26594c')}
    ${author('Y','Elon Mask','elonmask',feed.reply,'#273348')}
    <div class="payout">${feed.exposed?t('Community Note · Payout revoked','Topluluk Notu · Ödeme iptal'):t('Y creator payout','Y içerik üretici ödemesi')} <b>+${feed.payout}</b></div>` : ''}`)
}
