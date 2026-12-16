/* Franchise leagues and their teams: IPL, PSL, LPL, BPL, SA20 and ILT20. Every team has its Bangla and English
   name, a short code, its two colours and the other ways people write it (city only, Bangla short code…).

   The studio does not ship the teams' real logos (they are trademarks). Instead every team gets a badge of its own,
   drawn here from its colours and short code, so a poster is never left with an empty spot. A real logo uploaded once
   is remembered under the team's name and replaces the badge from then on, on every card.

   ST.teamOf(name, league?) finds a team by any of its names; with a league, names shared by two teams (DC, Hyderabad)
   are read inside that league. ST.teamBadge(team) gives the badge picture, ST.LEAGUES the leagues. */
(function () {
  const ST = window.ST || (window.ST = {});
  // [code, Bangla, English, colour 1, colour 2, other names…]
  const T = (k, bn, en, c1, c2, ...a) => ({ k, bn, en, c: [c1, c2], a });
  ST.LEAGUES = {
    ipl: { bn: 'আইপিএল', en: 'IPL', money: ['সব হিসাব ভারতীয় রুপিতে', 'All figures in Indian rupees'], teams: [
      T('CSK', 'চেন্নাই সুপার কিংস', 'Chennai Super Kings', '#F9CD05', '#0A4595', 'চেন্নাই', 'chennai', '=সিএসকে'),
      T('MI', 'মুম্বাই ইন্ডিয়ান্স', 'Mumbai Indians', '#004BA0', '#D1AB3E', 'মুম্বই ইন্ডিয়ান্স', 'মুম্বাই', 'মুম্বই', 'mumbai', '=এমআই'),
      T('RCB', 'রয়্যাল চ্যালেঞ্জার্স বেঙ্গালুরু', 'Royal Challengers Bengaluru', '#D11D27', '#C9A13B', 'রয়্যাল চ্যালেঞ্জার্স ব্যাঙ্গালোর', 'royal challengers bangalore', 'বেঙ্গালুরু', 'ব্যাঙ্গালোর', 'bengaluru', 'bangalore', '=আরসিবি'),
      T('KKR', 'কলকাতা নাইট রাইডার্স', 'Kolkata Knight Riders', '#3A225D', '#D4AF37', 'কলকাতা', 'kolkata', '=কেকেআর'),
      T('SRH', 'সানরাইজার্স হায়দরাবাদ', 'Sunrisers Hyderabad', '#F26522', '#141414', 'হায়দরাবাদ', 'hyderabad', '=এসআরএইচ'),
      T('DC', 'দিল্লি ক্যাপিটালস', 'Delhi Capitals', '#17449B', '#EF1B23', 'দিল্লি', 'delhi', '=ডিসি'),
      T('PBKS', 'পাঞ্জাব কিংস', 'Punjab Kings', '#DD1F2D', '#C7C9CC', 'পাঞ্জাব', 'punjab', '=পিবিকেএস'),
      T('RR', 'রাজস্থান রয়্যালস', 'Rajasthan Royals', '#EA1A85', '#254AA5', 'রাজস্থান', 'rajasthan', '=আরআর'),
      T('GT', 'গুজরাট টাইটান্স', 'Gujarat Titans', '#1B2133', '#C8A45D', 'গুজরাট', 'gujarat', '=জিটি'),
      T('LSG', 'লখনউ সুপার জায়ান্টস', 'Lucknow Super Giants', '#1C4FA0', '#F0702A', 'লক্ষ্ণৌ সুপার জায়ান্টস', 'লখনউ', 'লক্ষ্ণৌ', 'lucknow', '=এলএসজি'),
    ] },
    psl: { bn: 'পিএসএল', en: 'PSL', money: ['সব হিসাব পাকিস্তানি রুপিতে', 'All figures in Pakistani rupees'], teams: [
      T('IU', 'ইসলামাবাদ ইউনাইটেড', 'Islamabad United', '#E4202B', '#1A1A1A', 'ইসলামাবাদ', 'islamabad'),
      T('KK', 'করাচি কিংস', 'Karachi Kings', '#1D4E9E', '#E9B52C', 'করাচি', 'karachi'),
      T('LQ', 'লাহোর কালান্দার্স', 'Lahore Qalandars', '#00A651', '#E2001A', 'লাহোর কালান্দারস', 'লাহোর', 'lahore'),
      T('MS', 'মুলতান সুলতানস', 'Multan Sultans', '#0E7C61', '#F2C230', 'মুলতান সুলতান্স', 'মুলতান', 'multan'),
      T('PZ', 'পেশোয়ার জালমি', 'Peshawar Zalmi', '#FFD200', '#141414', 'পেশাওয়ার জালমি', 'পেশোয়ার', 'peshawar'),
      T('QG', 'কোয়েটা গ্ল্যাডিয়েটর্স', 'Quetta Gladiators', '#5B2A86', '#F4C430', 'কোয়েটা গ্লাডিয়েটরস', 'কোয়েটা', 'quetta'),
      T('HK', 'হায়দরাবাদ কিংসমেন', 'Hyderabad Kingsmen', '#0B2A4A', '#E8A21A', 'হায়দরাবাদ হিউস্টন কিংসমেন', 'hyderabad houston kingsmen', 'হায়দরাবাদ', 'hyderabad'),
      T('RP', 'রাওয়ালপিন্ডি পিন্ডিজ', 'Rawalpindi Pindiz', '#8B1E3F', '#F5B700', 'পিন্ডিজ', 'pindiz', 'রাওয়ালপিন্ডি', 'rawalpindi'),
    ] },
    lpl: { bn: 'এলপিএল', en: 'LPL', money: ['সব হিসাব মার্কিন ডলারে', 'All figures in US dollars'], teams: [
      T('CK', 'কলম্বো ক্যাপস', 'Colombo Kaps', '#0A3D91', '#F2C14E', 'কলম্বো', 'colombo'),
      T('DS', 'ডাম্বুলা সিক্সার্স', 'Dambulla Sixers', '#E85D1C', '#1A1A1A', 'ডাম্বুলা', 'dambulla'),
      T('GG', 'গল গ্যালান্টস', 'Galle Gallants', '#6C2C91', '#F5B301', 'গল', 'galle'),
      T('JK', 'জাফনা কিংস', 'Jaffna Kings', '#F4B400', '#1E2B5C', 'জাফনা', 'jaffna'),
      T('KR', 'ক্যান্ডি রয়্যালস', 'Kandy Royals', '#7A1E2C', '#D4AF37', 'ক্যান্ডি', 'kandy'),
    ] },
    bpl: { bn: 'বিপিএল', en: 'BPL', money: ['দেশি খেলোয়াড়ের দাম টাকায়', 'Local players in Bangladeshi taka'], teams: [
      T('DC', 'ঢাকা ক্যাপিটালস', 'Dhaka Capitals', '#0F4C9C', '#E63A2E', 'ঢাকা', 'dhaka'),
      T('RR', 'রংপুর রাইডার্স', 'Rangpur Riders', '#E31E25', '#1B1B1B', 'রংপুর', 'rangpur'),
      T('CR', 'চট্টগ্রাম রয়্যালস', 'Chattogram Royals', '#1C5BA8', '#F7B32B', 'চট্টগ্রাম', 'chattogram', 'chittagong'),
      T('RW', 'রাজশাহী ওয়ারিয়র্স', 'Rajshahi Warriors', '#F15A24', '#1D2B55', 'রাজশাহী', 'rajshahi'),
      T('ST', 'সিলেট টাইটান্স', 'Sylhet Titans', '#6A1B9A', '#F5C518', 'সিলেট', 'sylhet'),
      T('NE', 'নোয়াখালী এক্সপ্রেস', 'Noakhali Express', '#0E8A6A', '#F2C230', 'নোয়াখালী', 'noakhali'),
    ] },
    sa20: { bn: 'এসএ২০', en: 'SA20', money: ['সব হিসাব দক্ষিণ আফ্রিকান র‍্যান্ডে', 'All figures in South African rand'], teams: [
      T('DSG', 'ডারবান সুপার জায়ান্টস', "Durban's Super Giants", '#00A3E0', '#F05A28', 'durban super giants', 'ডারবান', 'durban'),
      T('JSK', 'জোবার্গ সুপার কিংস', 'Joburg Super Kings', '#FDB913', '#1F3A93', 'জোবার্গ', 'joburg', 'johannesburg'),
      T('MICT', 'এমআই কেপটাউন', 'MI Cape Town', '#003F87', '#D1AB3E', 'কেপটাউন', 'cape town'),
      T('PR', 'পার্ল রয়্যালস', 'Paarl Royals', '#EA1A85', '#1C2C6B', 'পার্ল', 'paarl'),
      T('PC', 'প্রিটোরিয়া ক্যাপিটালস', 'Pretoria Capitals', '#1E3A8A', '#E11D2E', 'প্রিটোরিয়া', 'pretoria'),
      T('SEC', 'সানরাইজার্স ইস্টার্ন কেপ', 'Sunrisers Eastern Cape', '#F26522', '#141414', 'ইস্টার্ন কেপ', 'eastern cape'),
    ] },
    ilt20: { bn: 'আইএলটি২০', en: 'ILT20', money: ['সব হিসাব মার্কিন ডলারে', 'All figures in US dollars'], teams: [
      T('ADKR', 'আবুধাবি নাইট রাইডার্স', 'Abu Dhabi Knight Riders', '#3A225D', '#D4AF37', 'আবুধাবি', 'abu dhabi'),
      T('DV', 'ডেজার্ট ভাইপার্স', 'Desert Vipers', '#C8102E', '#141414'),
      T('DC', 'দুবাই ক্যাপিটালস', 'Dubai Capitals', '#1E40AF', '#E11D2E', 'দুবাই', 'dubai'),
      T('GG', 'গাল্ফ জায়ান্টস', 'Gulf Giants', '#F97316', '#0B1F4D', 'gulf'),
      T('MIE', 'এমআই এমিরেটস', 'MI Emirates', '#004BA0', '#D1AB3E', 'emirates'),
      T('SW', 'শারজা ওয়ারিয়র্স', 'Sharjah Warriors', '#0F8A5F', '#F2C230', 'শারজাহ ওয়ারিয়র্স', 'শারজা', 'শারজাহ', 'sharjah'),
    ] },
  };

  const norm = s => String(s || '').normalize('NFC').toLowerCase().replace(/[.'’]/g, '').replace(/\s+/g, ' ').trim();
  // every name -> the teams that answer to it
  const byName = {};
  Object.entries(ST.LEAGUES).forEach(([lg, L]) => L.teams.forEach(t => {
    t.lg = lg;
    // names written "=…" are short codes (সিএসকে): the poster then prints the full name
    t.codes = new Set([t.k, ...t.a.filter(x => x[0] === '=')].map(x => norm(x.replace(/^=/, ''))));
    t.names = [...new Set([t.bn, t.en, ...t.a.map(x => x.replace(/^=/, ''))].map(norm).concat([...t.codes]))];
    t.names.forEach(n => { (byName[n] ||= []).includes(t) || byName[n].push(t); });
  }));

  ST.teamOf = (name, league) => {
    const n = norm(name); if (!n) return null;
    const all = byName[n] || [];
    if (league && ST.LEAGUES[league]) { const own = all.find(t => t.lg === league); if (own) return own; }
    return all.length === 1 ? all[0] : null;
  };
  // the name to print: a short code typed (MI, সিএসকে) becomes the full name, any other spelling stays as typed
  ST.teamLabel = (name, league, bn) => { const t = ST.teamOf(name, league); return t && t.codes.has(norm(name)) ? (bn ? t.bn : t.en) : String(name || ''); };
  // the one name a team's uploaded logo is kept under, however the team was typed
  ST.teamKey = (name, league) => { const t = ST.teamOf(name, league); return t ? t.bn : String(name || '').trim(); };
  // the other names an older save may use
  ST.teamNames = (name, league) => { const t = ST.teamOf(name, league); return t ? [t.bn, t.en] : []; };

  const lum = hex => { const v = parseInt(String(hex).slice(1), 16); if (isNaN(v)) return 0; const [r, g, b] = [v >> 16, (v >> 8) & 255, v & 255].map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  // dark writing on a light colour, white on a dark one
  ST.inkOn = hex => lum(hex) > 0.42 ? '#111111' : '#ffffff';
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

  // a shield in the team's colours with its short code: an original stand-in until the real logo is uploaded
  const badges = {};
  ST.teamBadge = t => {
    if (!t) return '';
    const id = t.lg + t.k;
    if (badges[id]) return badges[id];
    const [c1, c2] = t.c, ink = contrast(c2, c1) >= 2.6 ? c2 : ST.inkOn(c1);
    const code = t.k.toUpperCase(), fs = code.length <= 2 ? 74 : code.length === 3 ? 58 : 46;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c1}" stop-opacity=".78"/></linearGradient>
      <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <path d="M100 6 186 34v72c0 56-38 92-86 108C52 198 14 162 14 106V34z" fill="${c2}"/>
      <path d="M100 20 172 43v63c0 47-31 78-72 93-41-15-72-46-72-93V43z" fill="url(#g)"/>
      <path d="M100 20 172 43v63c0 10-1.5 19-4 27L32 60V43z" fill="url(#s)"/>
      <path d="M44 150h112" stroke="${ink}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
      <text x="100" y="${118 + fs * 0.12}" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="${fs}" fill="${ink}" letter-spacing="1">${code}</text>
      <path d="M86 172l14-9 14 9-14 9z" fill="${ink}" opacity=".7"/></svg>`;
    return (badges[id] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
  };
})();
