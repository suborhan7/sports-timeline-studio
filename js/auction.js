/* Auction card: a player sold (or bought back with RTM, or left unsold) at a franchise league auction. Pick the
   league and type the buying team in any spelling (MI, Mumbai Indians, মুম্বাই): the team's colours fill the card and
   its badge stands in for the logo until the real one is uploaded once. The player's country flag comes by itself,
   and "x times the base price" is worked out from the two prices (কোটি, লাখ, million, k all understood).

   Three looks: spot (big SOLD stamp and the player on a team-coloured slab), ticket (an auction lot ticket with the
   photo on top), team (the whole poster in the team's colours with the price as a giant outline) and photo (the
   player's full photo, not cut out, across the top). */
(function () {
  const ST = window.ST;
  const box = (x, y, w, h) => `left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px`;
  const has = v => String(v ?? '').trim() !== '';
  const f = (k, label, type = 'text', rows) => [k, label, type, rows];

  // "২৫.২ কোটি" -> { pre: '', num: '২৫.২', unit: 'কোটি' }; "$1.2m" -> { pre: '$', num: '1.2', unit: 'm' }
  const money = s => { s = String(s || '').trim(); const m = s.match(/^(.*?)([0-9০-৯][0-9০-৯.,]*)\s*(.*)$/); return m ? { pre: m[1].trim(), num: m[2], unit: m[3].trim() } : { pre: '', num: s, unit: '' }; };
  const UNITS = [[/কোটি|crore|\bcr\b/i, 1e7], [/লাখ|লক্ষ|lakh|lac/i, 1e5], [/মিলিয়ন|million|\bmn?\b/i, 1e6], [/হাজার|thousand|\bk\b/i, 1e3]];
  const valueOf = s => { const m = money(s), n = parseFloat(ST.enDigits(m.num).replace(/,/g, '')); if (!n) return 0; const u = UNITS.find(([r]) => r.test(m.unit)); return n * (u ? u[1] : 1); };
  const times = (base, price) => { const a = valueOf(base), b = valueOf(price); if (!a || !b || b / a < 1.5) return ''; const r = b / a; return String(r >= 10 ? Math.round(r) : Math.round(r * 10) / 10); };

  const GAVEL = `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(-38 30 28)" fill="currentColor"><rect x="12" y="10" width="32" height="17" rx="4"/><rect x="7" y="8" width="8" height="21" rx="3"/><rect x="41" y="8" width="8" height="21" rx="3"/><rect x="25" y="27" width="7" height="30" rx="3.5"/></g><rect x="30" y="53" width="28" height="7" rx="3.5" fill="currentColor"/></svg>`;

  function render(d, c) {
    const { L, CB, T, P, sec, ph, t } = c;
    const lg = ST.LEAGUES[d.league], tm = ST.teamOf(d.team, d.league), st = d.status || 'sold', sold = st !== 'unsold';
    const tc1 = (tm && tm.c[0]) || c.teamColor(1) || '', tc2 = (tm && tm.c[1]) || '';
    const tv = (tc1 ? `--tc1:${tc1};--tink:${ST.inkOn(tc1)};` : '') + (tc2 ? `--tc2:${tc2};` : '');
    const code = tm ? tm.k.toUpperCase() : '';
    const team = ST.teamLabel(d.team, d.league, ST.lang !== 'en');
    const title = has(d.title) ? d.title : lg ? t(`${lg.bn} নিলাম`, `${lg.en} AUCTION`) : t('নিলাম', 'AUCTION');
    const note = has(d.note) ? d.note : lg ? t(...lg.money) : '';
    const word = st === 'rtm' ? t('আরটিএম', 'RTM') : st === 'unsold' ? t('অবিক্রীত', 'UNSOLD') : t('বিক্রি!', 'SOLD!');
    const wordSub = st === 'rtm' ? t('রাইট টু ম্যাচ', 'RIGHT TO MATCH') : '';
    const x = sold ? times(d.base, d.price) : '';
    const m = money(d.price);
    const priceHtml = (cls = '') => `<div class="au-price ${cls}" data-fit="w" data-min=".3"><span>${m.pre ? `<small>${P(m.pre)}</small>` : ''}<b>${P(m.num)}</b>${m.unit ? `<small>${P(m.unit)}</small>` : ''}</span></div>`;
    const fl = c.crestOf(d.country);
    const flag = has(d.country) && (c.has(2) || (fl && fl.flag)) ? ph(2, 0, 0, 84, 56, 'au-flag inl') : '';
    const from = has(d.country) || has(d.role) ? `<div class="au-from" data-fit="w" data-min=".6">${flag}<span>${[d.country, d.role].filter(has).map(P).join('<i></i>')}</span></div>` : '';
    const tag = has(d.tag) ? `<div class="au-tag"><span>${P(d.tag)}</span></div>` : '';
    const head = sec('head', `<div class="au-head" style="${box(56, 52, 720, 96)}"><i class="au-gavel">${GAVEL}</i><b data-fit="w" data-min=".4">${P(title)}</b></div>`);
    const foot = sec('note', `<div class="au-note" style="${box(40, CB - 62, 1000, 40)}">${P(note)}</div>`, has(note));
    const baseLine = has(d.base) ? `<span class="au-base"><small>${t('বেস প্রাইস', 'BASE PRICE')}</small> ${P(d.base)}</span>` : '';
    const xLine = x ? `<span class="au-x">${P(t(`বেস প্রাইসের ${x} গুণ`, `${x}× BASE`))}</span>` : '';
    const buyer = s => `<div class="au-buyer">${ph(1, 0, 0, s, s, 'crest inl')}<div><small>${sold ? t(st === 'rtm' ? 'ধরে রাখল' : 'কিনল', st === 'rtm' ? 'RETAINED BY' : 'BOUGHT BY') : ''}</small><b data-fit="w" data-min=".35">${P(team)}</b></div></div>`;

    if (L === 'ticket') {
      const X = 70, Y = 168, W = 940, H = CB - Y - 84, small = H < 820, rowH = small ? 118 : 140, bandH = small ? 86 : 100;
      const pH = Math.round(Math.max(H * 0.36, H - (small ? 262 : 280) - rowH - bandH)), cut = pH + 18;
      const stamp = `<div class="au-rubber ${st}"><b>${word}</b>${wordSub ? `<small>${wordSub}</small>` : ''}</div>`;
      const money2 = sold
        ? `<div class="au-row"><div class="au-cell">${has(d.base) ? `<small>${t('বেস প্রাইস', 'BASE PRICE')}</small><b data-fit="w" data-min=".4">${P(d.base)}</b>` : ''}${xLine}</div><div class="au-cell hot"><small>${t('বিক্রির দাম', 'SOLD FOR')}</small>${priceHtml()}</div></div>`
        : `<div class="au-row"><div class="au-cell"><small>${t('বেস প্রাইস', 'BASE PRICE')}</small><b data-fit="w" data-min=".4">${P(d.base)}</b></div><div class="au-cell cold"><b>${t('কোনো দল কেনেনি', 'NO BIDS')}</b></div></div>`;
      const ticket = `<div class="au-ticket ${small ? 'sm' : ''}" style="${box(X, Y, W, H)};--cut:${cut}px;${tv}">
        <div class="au-pic" style="${box(26, 26, W - 52, pH - 26)}"><b class="au-wm">${code}</b>${ph(0, 30, 16, W - 112, pH - 42, 'au-cut')}${tag}</div>
        <i class="au-perf" style="top:${cut}px"></i>
        <div class="au-info" style="${box(30, cut + 22, W - 60, H - cut - 48)};--rowH:${rowH}px;--bandH:${bandH}px">
          <div class="au-nm">${from}<div class="xi-team au-name" data-fit="w" data-min=".35">${P(d.player)}</div></div>
          ${money2}${sold && has(d.team) ? `<div class="au-band">${buyer(84)}</div>` : ''}
        </div>${stamp}</div>`;
      return head + sec('ticket', ticket) + foot;
    }

    if (L === 'team') {
      const bar = 200, top = 200, barY = CB - bar - 74;
      const sideH = barY - top - 40, tight = sideH < 600, cs = tight ? 96 : 170;
      const right = `<div class="au-side ${tight ? 'sm' : ''}" style="${box(630, top, 410, sideH)}">
        <div class="au-crest">${sold && has(d.team) ? ph(1, 0, 0, cs, cs, 'crest inl') : ''}</div>
        <div class="au-chip ${st}">${word}${wordSub ? ` <small>${wordSub}</small>` : ''}</div>
        ${sold ? `<b class="au-tn" data-fit="w" data-min=".35">${P(team)}</b>` : ''}
        ${has(d.base) ? `<div class="au-k">${t('বেস প্রাইস', 'BASE PRICE')}</div><div class="au-v" data-fit="w" data-min=".4">${P(d.base)}</div>` : ''}
        ${sold ? `<div class="au-k">${t('বিক্রির দাম', 'SOLD FOR')}</div>${priceHtml('big')}${xLine}` : `<div class="au-v">${t('কোনো দল কেনেনি', 'NO BIDS')}</div>`}
      </div>`;
      return `<div class="au-full" style="${box(0, 0, 1080, CB)};${tv}"><b class="au-wm">${code}</b></div>`
        + sec('ghost', `<div class="au-ghost" style="${box(30, top - 30, 600, 400)};${tv}" data-fit="w" data-min=".3">${P(sold ? m.num : word)}</div>`)
        + ph(0, -10, top - 40, 560, barY - top + 110, 'au-cut')
        + head.replace('au-head', 'au-head on-team').replace('style="', `style="${tv}`)
        + sec('deal', right.replace('style="', `style="${tv}`))
        + sec('player', `<div class="au-bar" style="${box(0, barY, 1080, bar)};${tv}">${from}<div class="xi-team au-name" data-fit="w" data-min=".35">${P(d.player)}</div>${tag}</div>`)
        + foot.replace('au-note', 'au-note on-team').replace('style="', `style="${tv}`);
    }

    // spot and photo share the deal panel at the bottom
    const dealY = CB - 300;
    const deal = sold
      ? `<div class="au-deal" style="${box(40, dealY, 1000, 214)};${tv}"><div class="au-team">${buyer(150)}</div><div class="au-sold"><small>${t('বিক্রির দাম', 'SOLD FOR')}</small>${priceHtml()}</div></div>`
      : `<div class="au-deal cold" style="${box(40, dealY, 1000, 214)};${tv}"><div class="au-sold"><small>${t('বেস প্রাইস', 'BASE PRICE')}</small><div class="au-price" data-fit="w" data-min=".4"><span><b>${P(d.base)}</b></span></div></div><div class="au-team"><b class="au-none">${t('কোনো দল কেনেনি', 'NO BIDS')}</b></div></div>`;
    if (L === 'photo') {
      // a full photo (not cut out) across the top, fading into the poster; nothing important sits on the face
      const pB = dealY + 60, whoY = dealY - 250;
      return ph(0, 0, 0, 1080, pB, 'au-full-ph') + `<div class="au-fade" style="${box(0, pB * 0.38, 1080, pB * 0.62 + 2)}"></div>`
        + head.replace('au-head', 'au-head on-photo')
        + sec('stamp', `<div class="au-rubber ${st}" style="${box(56, 168, 460, 170)};right:auto;top:168px;align-items:flex-start;transform:rotate(-6deg)"><b>${word}</b>${wordSub ? `<small>${wordSub}</small>` : ''}</div>`)
        + sec('player', `<div class="au-who on-photo" style="${box(56, whoY, 968, 170)}">${from}<div class="xi-team au-name" data-fit="w" data-min=".35">${P(d.player)}</div></div>`)
        + sec('tag', `<div class="au-on" style="${box(56, whoY - 62, 968, 56)}">${tag}</div>`, !!tag)
        + sec('base', `<div class="au-line au-on" style="${box(56, dealY - 76, 968, 62)}">${sold ? baseLine + xLine : ''}</div>`, sold && (has(d.base) || !!x))
        + sec('deal', deal) + foot;
    }
    return `<div class="au-slab" style="${box(520, 158, 500, dealY - 120)};${tv}"><b class="au-wm">${code}</b></div>`
      + ph(0, 420, 130, 660, dealY - 70, 'au-cut')
      + head
      + sec('stamp', `<div class="au-stamp ${st} ${wordSub ? 'sub' : ''}" style="${box(56, 170, 460, 150)}"><b data-fit="w" data-min=".4">${word}</b>${wordSub ? `<small>${wordSub}</small>` : ''}</div>`)
      + sec('player', `<div class="au-who" style="${box(56, 336, 470, dealY - 336 - 96)}">${from}<div class="xi-team multi au-name" data-fit data-min=".3">${T(d.player)}</div>${tag}</div>`)
      + sec('base', `<div class="au-line" style="${box(56, dealY - 80, 600, 62)}">${sold ? baseLine + xLine : ''}</div>`, sold && (has(d.base) || !!x))
      + sec('deal', deal) + foot;
  }

  const leagues = Object.entries(ST.LEAGUES).map(([k, l]) => `${k}=${l.bn} ~ ${l.en}`).join(',') + ',other=অন্য লিগ ~ Other league';
  ST.CARDS.push({
    id: 'auction', name: 'নিলামে বিক্রি ~ Auction sold', icon: '🔨', group: 'cricket',
    layouts: { ticket: 'নিলামের টিকিট ~ Auction ticket', spot: 'বড় স্ট্যাম্প ~ Big stamp', team: 'দলের রঙে ~ In team colours', photo: 'ফুল ছবি (কাট-আউট ছাড়া) ~ Full photo (no cut-out)' },
    logo: { spot: ['tr'], ticket: ['tr'], team: ['tr'], photo: ['tr'] },
    fields: [
      f('league', 'লিগ ~ League', 'select:' + leagues),
      f('status', 'ফল ~ Result', 'select:sold=বিক্রি ~ Sold,rtm=আরটিএম (রাইট টু ম্যাচ) ~ RTM (right to match),unsold=অবিক্রীত ~ Unsold'),
      f('player', 'খেলোয়াড় ~ Player'),
      f('country', 'দেশ (পতাকা নিজে বসবে) ~ Country (the flag comes by itself)'),
      f('role', 'ভূমিকা (ঐচ্ছিক) ~ Role (optional)'),
      f('team', 'যে দল কিনল (নাম বা MI, CSK লিখলেই রং আর ব্যাজ বসবে) ~ Buying team (name or MI, CSK: its colours and badge come by themselves)', 'team'),
      f('base', 'বেস প্রাইস ~ Base price'),
      f('price', 'বিক্রির দাম ~ Sold for'),
      f('tag', 'বিশেষ লাইন (ঐচ্ছিক) ~ Highlight line (optional)'),
      f('title', 'উপরের লেখা (খালি থাকলে লিগের নাম + নিলাম) ~ Top line (empty: league name + auction)'),
      f('note', 'নিচের ছোট লেখা (খালি থাকলে লিগের মুদ্রা) ~ Small print (empty: the league\'s currency)'),
    ],
    photos: [
      { label: 'খেলোয়াড়ের ছবি ~ Player photo', mode: 'cut', name: 'player', modes: { photo: 'scene' } },
      { label: 'দলের লোগো (একবার দিলে মনে থাকবে) ~ Team logo (remembered after one upload)', mode: 'logo', team: 1 },
      { label: 'দেশের পতাকা (নিজে বসে) ~ Country flag (comes by itself)', mode: 'logo', flag: 'country' },
    ],
    data: { league: 'ipl', status: 'sold', player: 'ক্যামেরন গ্রিন', country: 'অস্ট্রেলিয়া', role: 'অলরাউন্ডার', team: 'কলকাতা নাইট রাইডার্স',
      base: '২ কোটি', price: '২৫.২ কোটি', tag: 'আইপিএল ইতিহাসের সবচেয়ে দামি বিদেশি', title: '', note: '' },
    dataEn: { league: 'ipl', status: 'sold', player: 'Cameron Green', country: 'Australia', role: 'All-rounder', team: 'Kolkata Knight Riders',
      base: '2 crore', price: '25.2 crore', tag: 'Most expensive overseas buy in IPL history', title: '', note: '' },
    render,
  });
})();
