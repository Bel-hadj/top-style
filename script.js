'use strict';
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = 'assets/images/';
const eur = n => '€' + (Number.isInteger(n) ? n : n.toFixed(2));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const TWITCH_DEMO = 'https://www.twitch.tv/';
const YT_DEMO = 'https://www.youtube.com/';
const TICKER = ['INDEPENDENT FASHION', 'WATCH. SHOP. READ.', 'THE FUTURE IS NOT MAINSTREAM'];

/* ---------- data ---------- */
const DESIGNERS = [
  { id: 'midnight', name: 'Kenji Arai', brand: 'Midnight Alley', city: 'Tokyo / Paris', img: 'alley.webp', universe: 'Night-shift tailoring', bio: 'Trained in Tokyo, working out of a Paris attic. Kenji cuts boxy black pieces for people who only come alive after dark.' },
  { id: 'softriot', name: 'Malik Dione', brand: 'Soft Riot', city: 'Lyon', img: 'cafe-right.webp', universe: 'Soft armour streetwear', bio: 'Heavy fleece, padded shoulders, quiet logos. Malik builds protective layers that still feel like a hug.' },
  { id: 'greyarea', name: 'Sasha Moreau', brand: 'Grey Area', city: 'London', img: 'beanie.webp', universe: 'Workwear, rewired', bio: 'Self-taught and proudly off-grid. Sasha rewires classic workwear with camo, wide cuts and a lot of pockets.' },
  { id: 'lowtide', name: 'Léo Marchand', brand: 'Low Tide', city: 'Marseille', img: 'cafe-left.webp', universe: 'Coastal minimalism', bio: 'Sun-faded basics and relaxed shirting from the south coast. Collection in preparation.' },
  { id: 'velour', name: 'Inès Carvalho', brand: 'Velour Club', city: 'Lisbon / Paris', img: 'guest-f.webp', cut: 1, universe: 'Sport-luxe, deconstructed', bio: 'Track jackets cut like tailoring. Inès mixes sport codes with couture finishing. Collection in preparation.' },
  { id: 'deeppleat', name: 'Théo Baptiste', brand: 'Deep Pleat', city: 'Brussels', img: 'guest-m.webp', cut: 1, universe: 'Wide-leg tailoring', bio: 'Pleats, drape and a very relaxed trouser. Théo is rebuilding the suit for the street. Collection in preparation.' }
];
const DES = Object.fromEntries(DESIGNERS.map(d => [d.id, d]));
const SIZES = ['S', 'M', 'L', 'XL'];
const PRODUCTS = [
  { id: 'hoodie', name: 'Oversized hoodie', designer: 'softriot', cat: 'Tops', price: 89, img: 'hoodie.webp', sizes: SIZES, drop: 1, tag: 'New', desc: 'Heavyweight olive fleece with a tonal back print, dropped shoulders and a boxy, oversized fit.' },
  { id: 'camo', name: 'Camo thermal longsleeve', designer: 'greyarea', cat: 'Tops', price: 54, img: 'camo.webp', sizes: SIZES, drop: 1, desc: 'Waffle-knit thermal with contrast camo sleeves. Layer it under everything.' },
  { id: 'puffer', name: 'Winter puffer jacket', designer: 'softriot', cat: 'Outerwear', price: 240, img: 'puffer.webp', sizes: SIZES, drop: 1, limited: 1, tag: 'Limited', desc: 'Down-filled hooded puffer in acid olive, with a ripstop chest pocket. Numbered run of 100.' },
  { id: 'cargo', name: 'Cargo trousers', designer: 'greyarea', cat: 'Bottoms', price: 98, img: 'trousers.webp', cover: 1, sizes: ['28', '30', '32', '34'], drop: 1, desc: 'Wide, low-slung black cargos in washed cotton twill with deep utility pockets.' },
  { id: 'tee', name: 'Graphic T-shirt', designer: 'midnight', cat: 'Tops', price: 42, sizes: SIZES, limited: 1, tag: 'Limited', desc: 'Boxy heavyweight tee with the Midnight Alley night-map print on the back.' },
  { id: 'cap', name: 'Army cap', designer: 'midnight', cat: 'Accessories', price: 38, img: 'cap.webp', sizes: ['ONE SIZE'], drop: 1, desc: 'Slouchy washed-cotton army cap in faded grey-green. Adjustable strap.' },
  { id: 'bomber', name: 'Bomber jacket', designer: 'midnight', cat: 'Outerwear', price: 185, img: 'bomber.webp', sizes: SIZES, drop: 1, limited: 1, tag: 'Limited', desc: 'Padded hooded bomber in mercenary green nylon with embroidered script on the back.' },
  { id: 'acc', name: 'Limited-edition accessories', designer: 'softriot', cat: 'Accessories', price: 65, sizes: ['ONE SIZE'], limited: 1, tag: 'Limited', desc: 'Drop-only pack: woven keychain, enamel pin and sticker set. 150 units.' },
  { id: 'mag', name: 'TOP STYLE — Issue 001 (digital)', designer: 'topstyle', cat: 'Magazine', price: 3, img: 'beanie.webp', cover: 1, sizes: ['DIGITAL'], hidden: 1, desc: 'The first digital issue of the TOP STYLE magazine.' }
];
const PROD = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const brandOf = p => DES[p.designer]?.brand || 'TOP STYLE';
const CATS = ['All', 'Tops', 'Outerwear', 'Bottoms', 'Accessories'];

const ARTICLES = [
  { id: 'a1', cat: 'Designer stories', title: 'Soft Riot: armour you can sleep in', dek: 'Malik Dione pads the shoulders and softens the edges.', img: 'cafe-right.webp', body: ['Malik Dione started Soft Riot in a shared Lyon studio with a single idea: streetwear should protect without weighing you down. His heavyweight fleeces and puffers are cut oversized on purpose, to leave room for movement, layers and a bit of attitude.', 'Season 01 is built around one palette — olive, charcoal, bone — and zero loud logos. “If you notice the brand first, I did it wrong,” he says. Pieces from the collection are available in the TOP STYLE shop.'] },
  { id: 'a2', cat: 'Interviews', title: 'Kenji Arai: “I design for 2 a.m.”', dek: 'Tokyo precision meets Paris after dark.', img: 'alley.webp', body: ['Kenji Arai does not do sketches. He drapes, pins and photographs under street lamps to see how a jacket behaves in the dark. The result is a catalogue of boxy black tailoring that looks different at every hour.', 'Asked what independent fashion needs most, he answers without hesitation: “An audience that is curious, not just loyal. That is why a live show matters. You can ask the designer why the sleeve is that long.”'] },
  { id: 'a3', cat: 'Trends', title: 'Wide, wider, widest: the oversized decade', dek: 'Why trousers keep getting bigger — and why nobody minds.', img: 'street-duo.webp', body: ['Walk through any fashion capital and the silhouette is obvious: stacked hems, deep pockets, dropped waists. Wide trousers have moved from subculture to default, helped by vintage denim, skate heritage and a taste for comfort that refuses to leave.', 'The key is proportion. Pair a wide leg with a cropped or boxy top, keep the palette tight, and let texture do the talking — washed denim, leather, heavy cotton. Our designers show you how, live.'] },
  { id: 'a4', cat: 'Trends', title: 'Workwear is back — rewired', dek: 'Chore jackets, canvas and cargo get a second life.', img: 'beanie.webp', body: ['Hard-wearing fabrics and honest construction are the new luxury signals. Independent labels are taking workwear staples — the hooded canvas jacket, the cargo pocket — and re-cutting them with softer lines and unexpected colour.', 'Expect camo in muted tones, faded olives and a lot of utility details. It is practical, it is photogenic, and it holds up in a Paris winter.'] },
  { id: 'a5', cat: 'Photography', title: 'Between the shows: Paris, 6 a.m.', dek: 'A street portrait series shot around Season 01.', img: 'cafe-duo.webp', body: ['Before the city wakes up, friends meet for coffee in their best fits. We spent three mornings photographing the people who make independent fashion look effortless — no studio, no retouching.', 'Black shirting, plaid overshirts, olive trousers: the looks are simple, the details are not. Look closer at the shoes.'] },
  { id: 'a6', cat: 'Interviews', title: 'Three questions to Léo Marchand', dek: 'Low Tide on sun-faded basics and slow design.', img: 'cafe-left.webp', body: ['Léo Marchand makes shirts for people who live outside. His Marseille studio dyes and washes every piece by hand, so no two are identical.', 'On being independent: “You choose your pace. We make less, we make it better, and we tell the story ourselves.”'] }
];
const READ_CATS = ['All', 'Designer stories', 'Interviews', 'Trends', 'Photography'];

const TEAM = [['Nicolas', 'Creative Director', 'Brand vision, art direction, visual identity and show concept.'], ['Angel', 'Production & Digital', 'Twitch live production, video, website, shop and tech operations.'], ['Justine', 'Marketing & Community', 'Social media, content strategy, audience growth and engagement.'], ['Olivier', 'Editorial & Talent Lead', 'Designer scouting, interviews, magazine and storytelling.'], ['Samuel', 'Business & Finance', 'Partnerships, sponsorships, budget, sales and performance.']];
const STEPS = [['01 / Watch', 'Watch', 'Two live shows a month on Twitch, with three designers each episode.'], ['02 / Read', 'Read', 'A digital magazine with designer stories, interviews and replays.'], ['03 / Shop', 'Shop', 'Buy featured collections straight from the designers through TOP STYLE.'], ['04 / Loop', 'The loop', 'Visibility leads to sales, and sales fund more emerging designers.']];

/* ---------- episodes (demo schedule: 2nd & 4th Saturday, 8 PM Paris) ---------- */
const EP_TITLES = ['Night Shift', 'Soft Armour', 'Second Skin', 'Low Light', 'Concrete Bloom', 'Dead Stock', 'Wide Open', 'After Hours'];
const GUEST_SETS = [['midnight', 'softriot', 'greyarea'], ['lowtide', 'velour', 'deeppleat'], ['greyarea', 'velour', 'midnight'], ['softriot', 'deeppleat', 'lowtide']];
const LIVE_IMGS = ['alley.webp', 'cafe-duo.webp', 'street-duo.webp', 'beanie.webp'];
function buildEpisodes() {
  const out = []; const end = Date.now() + 130 * 864e5; let n = 0;
  for (let m = 0; m < 120; m++) {
    const y = 2026 + Math.floor((8 + m) / 12), mo = (8 + m) % 12;
    for (const k of [2, 4]) {
      const d = new Date(Date.UTC(y, mo, 1, 19));
      d.setUTCDate(1 + ((6 - d.getUTCDay() + 7) % 7) + 7 * (k - 1));
      n++;
      if (d.getTime() > end) return out;
      out.push({ n, id: 'ep' + n, t: d.getTime(), title: EP_TITLES[(n - 1) % EP_TITLES.length], guests: GUEST_SETS[(n - 1) % GUEST_SETS.length], img: LIVE_IMGS[n % 4] });
    }
  }
  return out;
}
const EPS = buildEpisodes();
const nextEp = () => EPS.find(e => e.t + 2 * 36e5 > Date.now());
const pastEps = () => EPS.filter(e => e.t + 3 * 864e5 <= Date.now()).reverse();
const fmtDate = (t, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Date(t).toLocaleDateString('en-GB', { ...o, timeZone: 'Europe/Paris' });
const fmtTime = t => new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' }) + ' Paris time';
const epNo = e => String(e.n).padStart(2, '0');

/* ---------- state ---------- */
let cart = store.get('ts_cart', []);
let favs = store.get('ts_favs', []);
let votes = store.get('ts_votes', {});
let reminders = store.get('ts_remind', []);
const S = { q: '', cat: 'All', max: 250, sort: 'new', designer: '', drop: false };
const saveCart = () => { store.set('ts_cart', cart); updateBadges(); renderDrawer(); };
const saveFavs = () => { store.set('ts_favs', favs); updateBadges(); renderDrawer(); };

/* ---------- templates ---------- */
const imgTag = (src, alt, cls = '', lazy = true) => `<img src="${IMG}${src}" alt="${alt}" class="${cls}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const media = p => p.img ? imgTag(p.img, `${p.name} by ${brandOf(p)}`, p.cover ? 'fill' : '') : `<div class="ph">${p.name}<small>${brandOf(p)}</small></div>`;
const heart = id => `<button class="fav" data-fav="${id}" aria-pressed="${favs.includes(id)}" aria-label="Add to favourites"><svg><use href="#i-heart"/></svg></button>`;
const dImg = (d, cls = '') => imgTag(d.img, `${d.name}, founder of ${d.brand}`, (d.cut ? 'cut ' : '') + cls);
const defSize = p => p.sizes.includes('M') ? 'M' : p.sizes[0];

const productCard = p => `<article class="card"><div class="card-top">
  <button class="card-media" data-open="${p.id}" aria-label="View ${p.name}">${media(p)}</button>
  ${p.tag ? `<span class="badge">${p.tag}</span>` : ''}${heart(p.id)}</div>
  <div class="card-body"><h3>${p.name}</h3><span class="by">${brandOf(p)}</span>
  <div class="card-foot"><span class="price">${eur(p.price)}</span><button class="btn sm" data-add="${p.id}">Add to bag</button></div></div></article>`;

const storyCard = a => `<button class="story" data-article="${a.id}"><div class="im">${imgTag(a.img, a.title)}</div><p class="k">${a.cat}</p><h3>${a.title}</h3><p>${a.dek}</p></button>`;

const countdownHTML = t => `<div class="cd" data-cd="${t}" role="timer" aria-label="Time until the show"><div><b>00</b><small>Days</small></div><div><b>00</b><small>Hours</small></div><div><b>00</b><small>Min</small></div><div><b>00</b><small>Sec</small></div></div>`;
const guestPills = ep => `<div class="guest-row">${ep.guests.map(id => { const d = DES[id]; return `<div class="guest-pill">${imgTag(d.img, d.name)}<span><b>${d.brand}</b>${d.name}</span></div>`; }).join('')}</div>`;
const showLinks = ep => {
  const replayAt = ep.t + 3 * 864e5, ok = Date.now() >= replayAt;
  return `<div class="btn-row" style="margin-top:6px"><a class="btn" href="${TWITCH_DEMO}" target="_blank" rel="noopener">Watch on Twitch</a>
  ${ok ? `<a class="btn ghost" href="${YT_DEMO}" target="_blank" rel="noopener">Replay on YouTube</a>` : `<button class="btn ghost" data-toast="Replay on YouTube available ${fmtDate(replayAt, { day: 'numeric', month: 'long' })}.">Replay on YouTube</button>`}</div>`;
};
const liveMedia = (ep, big) => `<div class="live-media">${imgTag(ep.img, 'Backstage at the TOP STYLE show', '', false)}<span class="rec"><i></i>Live show / Ep. ${epNo(ep)}</span><div class="big">${ep.title}</div>${big ? imgTag('camera.webp', '', 'cam') : ''}</div>`;
const liveInfo = (ep, big) => `<div class="live-info"><p class="when">${fmtDate(ep.t)} — ${fmtTime(ep.t)}</p>${countdownHTML(ep.t)}
  <p class="eyebrow" style="margin:0">Three designers on air</p>${guestPills(ep)}${big ? '' : '<p class="cols" style="margin:0">Underground hosts, three selected designers, and a live shop. Vote for your favourite during the show.</p>'}${showLinks(ep)}</div>`;

/* ---------- render sections ---------- */
function renderStatic() {
  const seq = TICKER.map(t => `<span>${t} ★</span>`).join('').repeat(4);
  $('#ticker').innerHTML = `<div style="display:inline-flex">${seq}</div><div style="display:inline-flex">${seq}</div>`;
  $('#pillars').innerHTML = [['Watch', 'Live shows', '#/watch'], ['Shop', 'Independent labels', '#/shop'], ['Read', 'Digital magazine', '#/read'], ['Discover', 'New talents', '#/designers'], ['Drop', 'Limited editions', '#/shop?drop=1']].map(([a, b, h]) => `<li><a href="${h}"><b>${a}</b><small>${b}</small></a></li>`).join('');
  $('#dropsGrid').innerHTML = PRODUCTS.filter(p => p.drop).slice(0, 6).map(productCard).join('');
  $('#designersHome').innerHTML = DESIGNERS.slice(0, 3).map(d => `<a class="dmini" href="#/shop?designer=${d.id}">${dImg(d)}<div class="cap"><span class="tag">${d.city}</span><h3>${d.brand}</h3><p>${d.name} — ${d.universe}</p></div></a>`).join('');
  $('#editorialHome').innerHTML = ['a1', 'a3', 'a4'].map(id => storyCard(ARTICLES.find(a => a.id === id))).join('');
  $('#aboutSteps').innerHTML = STEPS.map(([i, h, p]) => `<div class="step"><i>${i}</i><h3>${h}</h3><p>${p}</p></div>`).join('');
  $('#team').innerHTML = TEAM.map(([n, r, d], i) => `<div class="member"><i>${i + 1}</i><h3>${n}</h3><small>${r}</small><p>${d}</p></div>`).join('');
  $('#readCats').innerHTML = READ_CATS.map((c, i) => `<button class="chip" data-rcat="${c}" aria-pressed="${i === 0}">${c}</button>`).join('');
  renderStories('All');
  $('#essay').innerHTML = [['street-duo.webp', 'Paris, denim and leather'], ['alley.webp', 'After hours'], ['cafe-duo.webp', 'Morning fits'], ['beanie.webp', 'Workwear, rewired']].map(([s, c]) => `<figure>${imgTag(s, c)}<figcaption>${c}</figcaption></figure>`).join('');
  $('#cats').innerHTML = CATS.map(c => `<button class="chip" data-cat="${c}" aria-pressed="${c === 'All'}">${c}</button>`).join('');
  $('#designerList').innerHTML = DESIGNERS.slice(0, 3).map(d => {
    const items = PRODUCTS.filter(p => p.designer === d.id);
    return `<article class="designer" id="d-${d.id}"><div class="d-photo">${dImg(d)}</div><div>
    <h2 class="d-brand">${d.brand}</h2><p class="d-name">${d.name}</p>
    <dl class="d-meta"><dt>Universe</dt><dd>${d.universe}</dd><dt>Based in</dt><dd>${d.city}</dd><dt>Bio</dt><dd>${d.bio}</dd></dl>
    <div class="d-picks">${items.map(p => `<button class="pick" data-open="${p.id}"><div class="im">${media(p)}</div><span>${p.name}<br>${eur(p.price)}</span></button>`).join('')}</div>
    <a class="btn" href="#/shop?designer=${d.id}">Discover collection</a></div></article>`;
  }).join('');
}
function renderStories(cat) {
  $('#stories').innerHTML = ARTICLES.filter(a => cat === 'All' || a.cat === cat).map(storyCard).join('');
  $$('[data-rcat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rcat === cat));
  reveal();
}
function renderLive() {
  const ep = nextEp();
  $('#liveHome').innerHTML = liveMedia(ep) + liveInfo(ep);
  $('#stage').innerHTML = liveMedia(ep, true) + liveInfo(ep, true);
  $('#voteIntro').textContent = `Episode ${epNo(ep)} — “${ep.title}”. Back one designer: the most-voted label earns a limited-edition drop. Simulated votes, one per episode.`;
  renderVotes(ep);
  $('#calendar').innerHTML = EPS.filter(e => e.t + 2 * 36e5 > Date.now()).slice(0, 4).map(e => `<li><div class="date-box"><b>${new Date(e.t).toLocaleDateString('en-GB', { day: '2-digit', timeZone: 'Europe/Paris' })}</b><small>${fmtDate(e.t, { month: 'short' })}</small></div>
    <div><h3>Ep. ${epNo(e)} — ${e.title}</h3><p>${fmtDate(e.t)}, ${fmtTime(e.t)} · ${e.guests.map(g => DES[g].brand).join(' / ')}</p></div>
    <button class="btn ghost sm" data-remind="${e.id}" aria-pressed="${reminders.includes(e.id)}">${reminders.includes(e.id) ? 'Reminder set' : 'Remind me'}</button></li>`).join('');
  $('#replays').innerHTML = pastEps().slice(0, 6).map(e => `<article class="replay"><a class="thumb" href="${YT_DEMO}" target="_blank" rel="noopener" aria-label="Watch replay of episode ${epNo(e)}, ${e.title} (demo link)">${imgTag(e.img, '')}<span class="play"><svg><use href="#i-play"/></svg></span></a>
    <div class="meta"><h3>Ep. ${epNo(e)} — ${e.title}</h3><span class="by">Aired ${fmtDate(e.t, { day: 'numeric', month: 'long' })} · replay on YouTube (demo link)</span></div></article>`).join('');
  $('#guests').innerHTML = ep.guests.map(id => {
    const d = DES[id], has = PRODUCTS.some(p => p.designer === id);
    return `<article class="guest">${dImg(d)}<div><b>${d.brand}</b><span>${d.name} · ${d.universe}</span><p style="margin:10px 0 0">${has ? `<a class="btn sm" href="#/shop?designer=${id}">Collection</a>` : '<span class="by">Collection soon</span>'}</p></div></article>`;
  }).join('');
}
function renderVotes(ep) {
  const mine = votes[ep.id];
  const raw = ep.guests.map((g, i) => 40 + ((ep.n * 37 + i * 53) % 90) + (mine === g ? 1 : 0));
  const tot = raw.reduce((a, b) => a + b, 0);
  $('#votes').innerHTML = ep.guests.map((g, i) => { const d = DES[g], pct = Math.round(raw[i] / tot * 100);
    return `<div class="vote${mine === g ? ' on' : ''}"><div class="vote-top">${dImg(d)}<div><h3>${d.brand}</h3><span class="by">${d.name}</span></div></div>
    <div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div><div class="pct"><span>${raw[i]} votes</span><span>${pct}%</span></div>
    <button class="btn ${mine === g ? '' : 'ghost'} sm" data-vote="${g}" data-ep="${ep.id}" aria-pressed="${mine === g}">${mine === g ? 'Your vote' : 'Vote'}</button></div>`; }).join('');
}

/* ---------- shop ---------- */
function filtered() {
  const q = S.q.trim().toLowerCase();
  const l = PRODUCTS.filter(p => !p.hidden && (S.cat === 'All' || p.cat === S.cat) && p.price <= S.max && (!S.designer || p.designer === S.designer) && (!S.drop || p.limited) &&
    (!q || `${p.name} ${brandOf(p)} ${p.cat} ${DES[p.designer]?.name}`.toLowerCase().includes(q)));
  if (S.sort === 'asc') l.sort((a, b) => a.price - b.price); else if (S.sort === 'desc') l.sort((a, b) => b.price - a.price);
  return l;
}
function renderShop() {
  const l = filtered();
  $('#shopGrid').innerHTML = l.length ? l.map(productCard).join('') : '<p class="empty">No products match your filters.</p>';
  $('#resultCount').textContent = `${l.length} product${l.length === 1 ? '' : 's'}`;
  $('#priceOut').textContent = eur(S.max);
  $$('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === S.cat));
  const tags = [S.designer && `Designer: ${DES[S.designer].brand}`, S.drop && 'Limited-edition drops'].filter(Boolean);
  const t = $('#designerTag'); t.hidden = !tags.length;
  t.innerHTML = tags.length ? `Showing: <b>${tags.join(' + ')}</b><button class="link-btn" data-clear-tag>Clear</button>` : '';
}
function syncShopUI() { $('#q').value = S.q; $('#price').value = S.max; $('#sort').value = S.sort; renderShop(); }

/* ---------- cart / favourites ---------- */
const line = it => ({ ...it, p: PROD[it.id] });
function addToCart(id, size, qty = 1, silent) {
  const p = PROD[id]; size = size || defSize(p);
  const ex = cart.find(i => i.id === id && i.size === size);
  if (ex) ex.qty = Math.min(9, ex.qty + qty); else cart.push({ id, size, qty });
  saveCart();
  if (!silent) toast(`${p.name} (${size}) added to bag`);
}
function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  saveFavs();
  $$(`[data-fav="${id}"]`).forEach(b => b.setAttribute('aria-pressed', favs.includes(id)));
  toast(favs.includes(id) ? `${PROD[id].name} saved to favourites` : 'Removed from favourites');
}
function totals() {
  const sub = cart.reduce((s, i) => s + PROD[i.id].price * i.qty, 0);
  const phys = cart.filter(i => i.id !== 'mag').reduce((s, i) => s + PROD[i.id].price * i.qty, 0);
  const ship = phys > 0 && phys < 150 ? 6 : 0;
  return { sub, ship, total: sub + ship, n: cart.reduce((s, i) => s + i.qty, 0) };
}
function updateBadges() {
  $('#cartCount').textContent = totals().n;
  const f = $('#favCount'); f.textContent = favs.length; f.hidden = !favs.length;
}
let drawerMode = null;
function renderDrawer() {
  const d = $('#drawer'); if (!drawerMode) return;
  const head = t => `<div class="dr-head"><h2 id="drTitle">${t}</h2><button class="icon-btn" data-close-drawer aria-label="Close panel"><svg><use href="#i-close"/></svg></button></div>`;
  if (drawerMode === 'cart') {
    const t = totals();
    d.innerHTML = head(`Bag (${t.n})`) + `<div class="dr-body">${cart.length ? cart.map((it, i) => { const p = PROD[it.id]; return `<div class="line"><div class="im">${media(p)}</div><div><h3>${p.name}</h3><div class="sub">${brandOf(p)} · ${it.size}</div>
      <div class="line-ctl"><div class="qty"><button data-qty="${i}" data-d="-1" aria-label="Decrease quantity">−</button><output aria-label="Quantity">${it.qty}</output><button data-qty="${i}" data-d="1" aria-label="Increase quantity">+</button></div><b>${eur(p.price * it.qty)}</b></div>
      <button class="link-btn" data-rm="${i}" aria-label="Remove ${p.name}">Remove</button></div></div>`; }).join('') : '<p class="empty-d">Your bag is empty.<br><a href="#/shop" class="link-btn">Browse the shop</a></p>'}</div>` +
      (cart.length ? `<div class="dr-foot"><div class="sum"><span>Subtotal</span><span>${eur(t.sub)}</span></div><div class="sum"><span>Shipping</span><span>${t.ship ? eur(t.ship) : 'Free'}</span></div><div class="sum total"><span>Total</span><span>${eur(t.total)}</span></div>
      <button class="btn block" data-checkout>Checkout (demo)</button><p class="fine" style="margin:0">Demo store: no real payment is taken.</p></div>` : '');
  } else {
    d.innerHTML = head(`Favourites (${favs.length})`) + `<div class="dr-body">${favs.length ? favs.map(id => { const p = PROD[id]; return `<div class="line"><div class="im">${media(p)}</div><div><h3>${p.name}</h3><div class="sub">${brandOf(p)} · ${eur(p.price)}</div>
      <div class="line-ctl"><button class="btn sm" data-open="${id}">View</button><button class="link-btn" data-fav="${id}" aria-pressed="true">Remove</button></div></div></div>`; }).join('') : '<p class="empty-d">No favourites yet.<br>Tap the heart on any product.</p>'}</div>`;
  }
  d.setAttribute('aria-labelledby', 'drTitle');
}
let lastFocus = null;
function openDrawer(mode) {
  closeDlg(); closeMenu(); lastFocus = document.activeElement; drawerMode = mode; renderDrawer();
  const d = $('#drawer'), s = $('#scrim'); s.hidden = false; d.inert = false; d.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => { d.classList.add('on'); s.classList.add('on'); });
  document.body.style.overflow = 'hidden'; setTimeout(() => $('[data-close-drawer]', d)?.focus(), 50);
}
function closeDrawer() {
  const d = $('#drawer'); if (!d.classList.contains('on')) return;
  d.classList.remove('on'); $('#scrim').classList.remove('on'); d.inert = true; d.setAttribute('aria-hidden', 'true'); drawerMode = null;
  setTimeout(() => { if (!drawerMode) $('#scrim').hidden = true; }, 300); document.body.style.overflow = ''; lastFocus?.focus?.();
}
function closeMenu() { $('#nav').classList.remove('on'); $('#btnMenu').setAttribute('aria-expanded', 'false'); if (!drawerMode) document.body.style.overflow = ''; }

/* ---------- dialog ---------- */
const dlg = () => $('#dlg');
function openDlg(html) { closeDrawer(); const d = dlg(); d.innerHTML = `<button class="dlg-x" data-close-dlg aria-label="Close"><svg><use href="#i-close"/></svg></button>${html}`; if (!d.open) d.showModal(); }
function closeDlg() { const d = dlg(); if (d.open) d.close(); }
function openProduct(id) {
  const p = PROD[id]; let size = defSize(p), qty = 1;
  openDlg(`<div class="pdp"><div class="pdp-media">${media(p)}${p.tag ? `<span class="badge">${p.tag}</span>` : ''}</div><div class="pdp-info">
  <div><p class="eyebrow" style="margin-bottom:6px">${brandOf(p)} · ${p.cat}</p><h2 id="dlgTitle">${p.name}</h2></div><p class="pdp-price">${eur(p.price)}</p><p class="cols" style="margin:0">${p.desc}</p>
  <fieldset class="sizes"><legend>Size</legend>${p.sizes.map(s => `<label><input type="radio" name="size" value="${s}" ${s === size ? 'checked' : ''}><span>${s}</span></label>`).join('')}</fieldset>
  <div><span class="sr" id="qlbl">Quantity</span><div class="qty" role="group" aria-labelledby="qlbl"><button data-pq="-1" aria-label="Decrease quantity">−</button><output id="pq">1</output><button data-pq="1" aria-label="Increase quantity">+</button></div></div>
  <div class="pdp-act"><button class="btn" id="pdpAdd">Add to bag</button><button class="heart-btn" data-fav="${id}" aria-pressed="${favs.includes(id)}" aria-label="Add to favourites"><svg><use href="#i-heart"/></svg></button></div>
  <p class="fine" style="margin:0">Demo store — fictional product and price. No real payment.</p></div></div>`);
  const d = dlg();
  d.onclick = e => { if (e.target === d) closeDlg(); const b = e.target.closest('[data-pq]'); if (b) { qty = Math.max(1, Math.min(9, qty + +b.dataset.pq)); $('#pq').textContent = qty; } };
  $('#pdpAdd').onclick = () => { size = $('input[name=size]:checked', d).value; addToCart(id, size, qty); closeDlg(); };
}
function openArticle(id) {
  const a = ARTICLES.find(x => x.id === id);
  openDlg(`${imgTag(a.img, a.title, 'reader-img', false)}<div class="dlg-pad"><p class="eyebrow" style="margin:0">${a.cat} · Issue 001</p><h2 id="dlgTitle">${a.title}</h2><p class="lead" style="margin:0">${a.dek}</p><div class="reader">${a.body.map(t => `<p>${t}</p>`).join('')}</div>
  <p class="fine">Demo article written for this prototype.</p><div class="btn-row" style="margin:0"><button class="btn" data-close-dlg>Close</button><a class="btn ghost" href="#/shop" data-close-dlg>Shop the story</a></div></div>`);
}
function openPreview() {
  openDlg(`${imgTag('street-duo.webp', 'Street style in Paris', 'reader-img', false)}<div class="dlg-pad"><p class="eyebrow" style="margin:0">Preview · Issue 001</p><h2 id="dlgTitle">Editor’s letter</h2><div class="reader">
  <p>Welcome to the first issue of TOP STYLE. We started with a simple observation: the same labels get the same spotlight, while the most exciting clothes are made by people you have never heard of.</p>
  <p>This issue follows three designers through our first season — on air, in the studio and in the street. You will find long interviews, a field guide to oversized silhouettes and a photo essay shot between the shows.</p>
  <h3>Inside</h3><p>${ARTICLES.map(a => `${a.cat}: ${a.title}`).join('<br>')}</p></div>
  <div class="btn-row" style="margin:0"><button class="btn" data-buy-mag>Buy the full issue — 3 €</button><button class="btn ghost" data-close-dlg>Close</button></div><p class="fine">Demo preview. The full issue is not available yet.</p></div>`);
}
function openCheckout() {
  const t = totals();
  openDlg(`<form class="dlg-pad" id="coForm" novalidate><h2 id="dlgTitle">Checkout — demo</h2>
  <p class="cols" style="margin:0">${t.n} item${t.n > 1 ? 's' : ''} · total <b>${eur(t.total)}</b>. This is a simulation: no payment details are requested and nothing is sent.</p>
  <label>Full name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Delivery address<textarea name="addr" rows="2" required autocomplete="street-address"></textarea></label>
  <p class="form-msg err" id="coMsg" role="alert"></p><div class="btn-row" style="margin:0"><button class="btn" type="submit">Place demo order</button><button class="btn ghost" type="button" data-close-dlg>Cancel</button></div></form>`);
  $('#coForm').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    if (!f.checkValidity()) { $('#coMsg').textContent = 'Please complete every field with valid information.'; f.reportValidity(); return; }
    const no = 'TS-' + Math.random().toString(36).slice(2, 7).toUpperCase(), total = eur(t.total), name = f.name.value.split(' ')[0];
    cart = []; saveCart();
    $('#dlg').innerHTML = `<button class="dlg-x" data-close-dlg aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="dlg-pad"><p class="eyebrow" style="margin:0">Order confirmed (demo)</p><h2 id="dlgTitle">Thank you, <span id="coName"></span>.</h2><p class="cols">Demo order <b>${no}</b> for ${total} has been simulated. No payment was taken and nothing will be shipped.</p><div class="btn-row" style="margin:0"><button class="btn" data-close-dlg>Continue</button></div></div>`;
    $('#coName').textContent = name;
  };
}
function openPartner() {
  openDlg(`<form class="dlg-pad" id="ptForm" novalidate><h2 id="dlgTitle">Become a partner</h2><p class="cols" style="margin:0">Tell us about your brand and what you would like to build with TOP STYLE.</p>
  <label>Company<input name="co" required></label><label>Email<input name="email" type="email" required></label><label>Message<textarea name="msg" rows="3" required></textarea></label>
  <p class="form-msg" id="ptMsg" role="status"></p><div class="btn-row" style="margin:0"><button class="btn" type="submit">Send</button><button class="btn ghost" type="button" data-close-dlg>Cancel</button></div><p class="fine" style="margin:0">Demo form — nothing is sent.</p></form>`);
  $('#ptForm').onsubmit = e => { e.preventDefault(); const f = e.target, m = $('#ptMsg');
    if (!f.checkValidity()) { m.className = 'form-msg err'; m.textContent = 'Please fill in every field.'; f.reportValidity(); return; }
    store.set('ts_partners', [...store.get('ts_partners', []), { co: f.co.value, email: f.email.value, t: Date.now() }]);
    m.className = 'form-msg ok'; m.textContent = 'Thanks — your message was recorded in this browser (demo).'; f.reset(); };
}

/* ---------- toast ---------- */
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2600);
}

/* ---------- forms ---------- */
function bindForm(form, msg, key, okText) {
  form.addEventListener('submit', e => {
    e.preventDefault(); const m = $(msg);
    if (!form.checkValidity()) { m.className = 'form-msg err'; m.textContent = 'Please complete all required fields correctly.'; form.reportValidity(); return; }
    store.set(key, [...store.get(key, []), { ...Object.fromEntries(new FormData(form)), t: Date.now() }]);
    m.className = 'form-msg ok'; m.textContent = okText; form.reset();
  });
}

/* ---------- countdown ---------- */
function tick() {
  $$('[data-cd]').forEach(el => {
    let s = Math.floor((+el.dataset.cd - Date.now()) / 1000);
    if (s <= 0) { el.outerHTML = '<p class="cd-live">● Live now</p>'; return; }
    const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    $$('b', el).forEach((b, i) => b.textContent = String(v[i]).padStart(2, '0'));
  });
}

/* ---------- router ---------- */
const VIEWS = ['home', 'watch', 'shop', 'read', 'designers', 'about'];
function route() {
  const [path, qs] = (location.hash.replace(/^#\/?/, '') || 'home').split('?');
  const view = VIEWS.includes(path) ? path : 'home';
  if (view === 'shop' && qs) {
    const p = new URLSearchParams(qs); Object.assign(S, { q: '', cat: 'All', max: 250, sort: 'new', designer: DES[p.get('designer')] ? p.get('designer') : '', drop: p.get('drop') === '1' });
  }
  $$('.view').forEach(v => v.hidden = v.id !== 'view-' + view);
  $$('[data-nav]').forEach(a => a.dataset.nav === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = $('#view-' + view).dataset.title;
  if (view === 'shop') syncShopUI();
  if (view === 'watch' || view === 'home') renderLive();
  closeMenu(); closeDrawer(); closeDlg();
  window.scrollTo({ top: 0, behavior: 'instant' });
  $('#main').focus({ preventScroll: true });
  tick(); reveal();
}
function reveal() {
  const els = $$('.view:not([hidden]) :is(.sec-head,.grid,.live-card,.stage,.designer,.apply,.partners,.mag-teaser,.mag-grid,.about-grid,.about-split,.photo-essay,.votes,.calendar,.join-in,.filters)');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(el => { if (!el.classList.contains('rv')) { el.classList.add('rv'); io.observe(el); } });
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target, c = s => t.closest(s);
  let el;
  if ((el = c('[data-open]'))) return openProduct(el.dataset.open);
  if ((el = c('[data-fav]'))) { e.preventDefault(); return toggleFav(el.dataset.fav); }
  if ((el = c('[data-add]'))) return addToCart(el.dataset.add);
  if ((el = c('[data-article]'))) return openArticle(el.dataset.article);
  if ((el = c('[data-rcat]'))) return renderStories(el.dataset.rcat);
  if ((el = c('[data-cat]'))) { S.cat = el.dataset.cat; return renderShop(); }
  if (c('[data-clear-tag]')) { S.designer = ''; S.drop = false; return renderShop(); }
  if ((el = c('[data-qty]'))) { const it = cart[+el.dataset.qty]; it.qty = Math.max(1, Math.min(9, it.qty + +el.dataset.d)); return saveCart(); }
  if ((el = c('[data-rm]'))) { cart.splice(+el.dataset.rm, 1); return saveCart(); }
  if (c('[data-checkout]')) return openCheckout();
  if (c('[data-close-drawer]') || c('#scrim')) return closeDrawer();
  if (c('[data-close-dlg]')) { closeDlg(); return; }
  if (t === dlg()) return closeDlg();
  if (c('[data-buy-mag]')) { addToCart('mag', 'DIGITAL'); closeDlg(); return openDrawer('cart'); }
  if (c('[data-read-preview]')) return openPreview();
  if ((el = c('[data-vote]'))) { votes[el.dataset.ep] = el.dataset.vote; store.set('ts_votes', votes); renderVotes(EPS.find(x => x.id === el.dataset.ep)); return toast(`Vote recorded for ${DES[el.dataset.vote].brand} (demo)`); }
  if ((el = c('[data-remind]'))) { const id = el.dataset.remind; reminders = reminders.includes(id) ? reminders.filter(r => r !== id) : [...reminders, id]; store.set('ts_remind', reminders); renderLive(); return toast(reminders.includes(id) ? 'Reminder set (demo — stored in this browser)' : 'Reminder removed'); }
  if ((el = c('[data-toast]'))) return toast(el.dataset.toast);
  if (c('#btnCart')) return openDrawer('cart');
  if (c('#btnFavs')) return openDrawer('favs');
  if (c('#btnPartner')) return openPartner();
  if (c('#btnSearch')) { closeMenu(); if (!location.hash.startsWith('#/shop')) { S.designer = ''; S.drop = false; location.hash = '#/shop'; } setTimeout(() => $('#q').focus(), 60); return; }
  if (c('#btnMenu')) { const on = $('#nav').classList.toggle('on'); $('#btnMenu').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; return; }
  if (c('#resetFilters')) { Object.assign(S, { q: '', cat: 'All', max: 250, sort: 'new', designer: '', drop: false }); return syncShopUI(); }
  if ((el = c('a[href^="#/"]')) && el.getAttribute('href') === location.hash) route();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeDrawer(); closeMenu(); }
  if (e.key === 'Tab' && $('#drawer').classList.contains('on')) {
    const f = $$('button,a[href],input', $('#drawer')).filter(x => !x.disabled); if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
document.addEventListener('error', e => {
  const i = e.target; if (i.tagName !== 'IMG' || i.dataset.fb) return; i.dataset.fb = 1;
  const d = document.createElement('div'); d.className = 'ph dark'; d.setAttribute('role', 'img'); d.setAttribute('aria-label', i.alt || 'Image unavailable'); d.textContent = i.alt ? i.alt.split(',')[0] : 'TOP STYLE'; i.replaceWith(d);
}, true);
dlg().addEventListener('close', () => { dlg().onclick = null; });
$('#q').addEventListener('input', e => { S.q = e.target.value; renderShop(); });
$('#price').addEventListener('input', e => { S.max = +e.target.value; renderShop(); });
$('#sort').addEventListener('change', e => { S.sort = e.target.value; renderShop(); });
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, m = $('#newsMsg');
  if (!f.checkValidity()) { m.className = 'form-msg err'; m.textContent = 'Please enter a valid email address.'; return; }
  store.set('ts_news', [...store.get('ts_news', []), f.newsEmail.value]); m.className = 'form-msg ok'; m.textContent = 'Welcome to the movement (demo — email saved in this browser only).'; f.reset();
});
bindForm($('#applyForm'), '#applyMsg', 'ts_apps', 'Application received (demo). It stays in your browser and is not sent anywhere.');
window.addEventListener('hashchange', route);

/* ---------- init ---------- */
renderStatic(); renderLive(); updateBadges(); route(); setInterval(tick, 1000);
