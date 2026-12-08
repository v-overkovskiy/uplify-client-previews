history.scrollRestoration = 'manual';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const usd = n => '$' + n.toFixed(2);
const FL = {
  strawberry: { n: 'Strawberry', bg: '#FFB3C1', deep: '#F2647F', vial: 'vial-straw', tray: 'cut-collagen-biotin-strawberry', r: '4.3', c: 169 },
  orange: { n: 'Orange', bg: '#CFE58F', deep: '#86B83A', vial: 'vial-orange', tray: 'cut-collagen-biotin', r: '4.0', c: 39 },
  mango: { n: 'Mango', bg: '#FFD84D', deep: '#F0715F', vial: 'vial-mango', tray: 'cut-collagen-biotin-mango', r: '4.6', c: 58 }
};
const P = {
  collagen: { h1: 'Liquid Collagen + Biotin', n: 'Collagen + Biotin Shots', f: 'Hair, skin and nails', fl: 'Strawberry, orange or mango', src: '3,000 mg bovine collagen', al: 'Sucralose. Label lists no fish or shellfish', plus: '10,000 mcg biotin, 60 mg hyaluronic acid', p: 85.99, m: 60.19, c: '#FFB3C1', img: 'cut-collagen-biotin-strawberry', g: 'hsn',
    a: [['Hydrolyzed collagen types I and III, bovine', '3,000 mg'], ['Biotin', '10,000 mcg'], ['Vitamin C', '200 mg'], ['Rose hip extract', '100 mg'], ['Hyaluronic acid', '60 mg'], ['Vitamin E', '30 mg'], ['Vitamin B5', '10 mg'], ['Vitamin B6', '4 mg'], ['Sugar', '0 g']], o: 'Other ingredients: purified water, natural fruit flavor, sucralose.' },
  skin: { h1: 'Skin Pro Liquid Collagen', n: 'Skin Pro Shots', f: 'Skin', fl: 'Pineapple-mango', src: '2,500 mg marine collagen', al: 'Contains fish', plus: '250 mg vitamin C, 200 mg centella', p: 54.99, m: 38.49, c: '#A9E3DA', deep: '#3DB3A6', img: 'cut-skin-pro', vial: 'vial-skin', g: 'hsn',
    a: [['Hydrolyzed marine collagen', '2,500 mg'], ['Postbiotic complex', '500 mg'], ['Vitamin C', '250 mg'], ['Centella asiatica extract', '200 mg'], ['Japanese knotweed root extract', '25 mg'], ['Silica', '5 mg'], ['Astaxanthin', '4 mg']] },
  hair: { h1: 'Hair Pro Liquid Collagen', n: 'Hair Pro Shots', f: 'Hair', fl: 'Berry mix', src: '2,000 mg marine collagen', al: 'Contains fish. On medication or HRT? Ask your doctor', plus: '1,000 mg keratin, 15 mg zinc', p: 54.99, m: 38.49, c: '#C5D6FF', deep: '#6E8FEA', img: 'cut-hair-pro', vial: 'vial-hair', g: 'hsn',
    a: [['Hydrolyzed marine collagen type I', '2,000 mg'], ['Hydrolyzed keratin', '1,000 mg'], ['Postbiotic complex', '500 mg'], ['MSM', '500 mg'], ['Centella asiatica extract', '200 mg'], ['Saw palmetto extract', '160 mg'], ['Pumpkin seed extract', '100 mg'], ['Zinc', '15 mg'], ['Biotin', '2,500 mcg']] },
  bottle: { h1: 'Collagen + Biotin Bottle', n: 'Collagen + Biotin Bottle', f: 'Hair, skin and nails', fl: 'Strawberry, orange or mango', src: '3,000 mg bovine collagen', al: 'One bottle, measure 20 ml a day', p: 85.99, m: 60.19, c: '#FFD0A6', deep: '#F59A52', img: 'cut-collagen-biotin-bottle-mango', g: 'hsn', one: 'bottle', qty: '600 ml bottle, 30 servings' },
  morning: { h1: 'Morning Energy Liquid Collagen', n: 'Morning Energy Shots', f: 'Mornings', fl: 'Vanilla latte', src: '3,000 mg marine collagen', al: 'Contains fish, coffee and guarana', p: 54.99, m: 38.49, c: '#F3D9B5', deep: '#D9A866', img: 'cut-morning-energy', g: 'day', a: [['Hydrolyzed marine collagen', '3,000 mg'], ['Vitamin C', '160 mg'], ['L-theanine', '100 mg'], ['CoQ10 as ubiquinol', '50 mg'], ['Vitamin B12', '500 mcg']] },
  night: { h1: 'Night Repair Liquid Collagen', n: 'Night Repair Shots', f: 'Evenings', fl: 'Cherry', src: '2,000 mg marine collagen', al: 'Contains fish and 1 mg melatonin', p: 54.99, m: 38.49, c: '#BED3F3', deep: '#7FA3DC', img: 'cut-night-repair', g: 'day', a: [['Hydrolyzed marine collagen', '2,000 mg'], ['Glycine', '500 mg'], ['L-theanine', '100 mg'], ['GABA', '100 mg'], ['Magnesium', '55 mg'], ['Melatonin', '1 mg']] },
  multivit: { h1: 'MultiVitamin Liquid Collagen', n: 'MultiVitamin Collagen Shots', f: 'Vitamins and collagen', fl: 'Citrus mix', src: '2,000 mg marine collagen', al: 'Contains fish', p: 54.99, m: 38.49, c: '#FFC7A8', deep: '#F59670', img: 'cut-multivitamin', g: 'day', a: [['Hydrolyzed marine collagen', '2,000 mg'], ['Vitamin C', '250 mg'], ['CoQ10 as ubiquinol', '100 mg'], ['Vitamin B12', '500 mcg'], ['Vitamin D3', '50 mcg']] },
  multitype: { h1: 'Multi Type Liquid Collagen', n: 'Multi Type Collagen Shots', f: 'Five collagen types', fl: 'Orange-peach', src: '3,290 mg from four sources', al: 'Contains eggs and fish', p: 54.99, m: 38.49, c: '#FFE29B', deep: '#F2BE4A', img: 'cut-multi-type', g: 'day', a: [['Bovine collagen types I and III', '2,000 mg'], ['Marine collagen types I and III', '1,000 mg'], ['Eggshell membrane collagen', '250 mg'], ['Vitamin C', '250 mg'], ['Hyaluronic acid', '60 mg'], ['Chicken collagen type II', '40 mg'], ['Zinc', '15 mg']] },
  men: { h1: 'Liquid Collagen for Men', n: 'Collagen Shots for Men', f: 'Men', fl: 'Cherry', src: '2,000 mg marine collagen', al: 'Contains fish', p: 54.99, m: 38.49, c: '#D3DDD2', deep: '#9DB39B', img: 'cut-men', g: 'msp', a: [['Hydrolyzed marine collagen', '2,000 mg'], ['L-citrulline', '500 mg'], ['Fenugreek extract', '400 mg'], ['Ashwagandha root extract', '300 mg'], ['Zinc', '26 mg']] },
  sport: { h1: 'Sport Pro Liquid Collagen', n: 'Sport Pro Shots', f: 'Joints and recovery', fl: 'Cherry', src: '940 mg marine and bovine collagen', al: 'Contains fish and shellfish', p: 54.99, m: 38.49, c: '#B9DBF5', deep: '#74B3E0', img: 'cut-sport-pro', g: 'msp', a: [['Marine collagen types I and III', '900 mg'], ['Vitamin C', '360 mg'], ['Chondroitin sulfate', '300 mg'], ['MSM', '300 mg'], ['Glucosamine sulfate', '190 mg'], ['Bovine collagen type II', '40 mg']] },
  vegan: { h1: 'Vegan Booster Shots', n: 'Vegan Booster Shots', f: 'Plant-based', fl: 'Orange', src: 'Contains no collagen', al: 'Amino acids and vitamin C', p: 54.99, m: 38.49, c: '#B5E6CC', deep: '#6CC699', img: 'cut-vegan', g: 'msp', a: [['Collagen', '0 mg'], ['Vitamin C', '600 mg'], ['L-glycine', '600 mg'], ['MSM', '500 mg'], ['L-proline', '300 mg'], ['L-lysine', '300 mg'], ['Hyaluronic acid', '55 mg']] },
  booster: { h1: 'GLP-1 Booster Shots', n: 'GLP-1 Booster Shots', f: 'Gut support', fl: 'Tropical', src: '1,330 mg inulin, probiotic, B12. No collagen', al: 'On medication? Ask your doctor', p: 54.99, m: 38.49, c: '#D5E8B8', deep: '#A3C873', img: 'cut-glp1-booster', g: 'gut', a: [['Inulin', '1,330 mg'], ['Arabinogalactan', '1,000 mg'], ['Bacillus coagulans', '2 billion CFU'], ['Amla fruit extract', '80 mg'], ['Grape seed extract', '80 mg'], ['L-theanine', '67 mg'], ['Magnesium', '67 mg'], ['Banaba leaf extract', '50 mg'], ['Vitamin B12', '333 mcg'], ['Vitamin D3', '33 mcg']] },
  metab: { h1: 'GLP-1 Metabolism Shots', n: 'GLP-1 Metabolism Shots', f: 'Gut support', fl: 'Cinnamon-mango', src: '1,000 mg inulin, chromium, B12. No collagen', al: 'On medication? Ask your doctor', p: 54.99, m: 38.49, c: '#D5E8B8', deep: '#A3C873', img: 'cut-glp1-metabolism', g: 'gut', a: [['Inulin', '1,000 mg'], ['Mulberry leaf extract', '150 mg'], ['Banaba leaf extract', '100 mg'], ['Cinnamon bark extract', '50 mg'], ['Black pepper extract', '5 mg'], ['Vitamin B12', '250 mcg'], ['Chromium', '150 mcg']] },
  caps: { h1: 'GLP-1 Wellness Capsules', n: 'GLP-1 Wellness Capsules', f: 'Gut support', fl: '60 capsules, 30 days', src: '800 mg inulin, probiotic, D3. No collagen', al: 'Vegan capsules', p: 44.99, m: 31.49, c: '#D5E8B8', deep: '#A3C873', img: 'cut-glp1-capsules', g: 'gut', a: [['Inulin', '800 mg'], ['Bacillus coagulans', '1 billion CFU'], ['Apple polyphenols', '100 mg'], ['L-theanine', '100 mg'], ['Amla fruit extract', '80 mg'], ['Grape seed extract', '80 mg'], ['Vitamin D3', '25 mcg']], one: 'bottle', qty: '60 capsules, 2 a day' }
};
const G = { hsn: 'Hair, skin and nails', day: 'Daily routine', msp: 'Men, sport and plant-based', gut: 'Gut support' };
const BEST = ['collagen', 'skin', 'hair'];
const FDA = '* These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.';
let S = { flavor: 'strawberry', plan: 'once', filter: 'all', tipSeen: false, offer: false, cart: [], open: false, view: innerWidth > 767 ? 'rows' : 'grid' };
const img = (f, alt = '', x = '') => `<img src="img/${f}.webp" alt="${alt}" ${x}>`;
const price = p => `${usd(p.p)} once or ${usd(p.m)} a month`;
const pic = id => id === 'collagen' ? FL[S.flavor].tray : P[id].img;
const col = id => id === 'collagen' ? FL[S.flavor].bg : P[id].c;
function plans(id) {
  const p = P[id], unit = p.one || 'box', U = unit === 'box' ? 'boxes' : 'bottles';
  const L = [
    { k: 'once', t: 'One-time', d: '+ $8 shipping', p: p.p, s: 8, q: 1, terms: `One ${unit}, one payment, no renewal. ${usd(p.p + 8)} today with shipping, plus tax.` },
    { k: 'sub', t: 'Monthly', save: 'Save 30%', d: 'Free shipping', p: p.m, s: 0, q: 1, every: 'every month' }
  ];
  if (!p.one) {
    if (id === 'collagen') L.push({ k: 's3', t: '3 boxes every 3 months', d: '$49.99 a box, free shipping', p: 149.97, s: 0, q: 3, every: 'every 3 months' }, { k: 's2', t: '2 boxes every 2 months', d: '$55.89 a box, free shipping', p: 111.78, s: 0, q: 2, every: 'every 2 months' });
    L.push({ k: 'o3', t: '3 boxes, one-time', d: 'Free shipping', p: p.p * 3, s: 0, q: 3 }, { k: 'o2', t: '2 boxes, one-time', d: '+ $12 shipping', p: p.p * 2, s: 12, q: 2 });
  }
  return L.map(x => ({ ...x, terms: x.terms || (x.every ? `${usd(x.p)} today, then ${usd(x.p)} ${x.every} until you cancel, plus tax. Pause, skip or cancel anytime.` : `${x.q} ${U}, one payment, no renewal. ${usd(x.p + x.s)} today${x.s ? ' with shipping' : ''}, plus tax.`) }));
}
const cur = id => plans(id).find(x => x.k === S.plan) || plans(id)[0];
const cta = x => x.every ? `Subscribe, ${usd(x.p)}` : `Buy now, ${usd(x.p + x.s)}`;

const quote = (q, who) => `<blockquote><q>${q}</q><cite>${who}</cite></blockquote>`;
const faq = (L, t) => `<section class="sec" id="faq"><div class="wrap faq"><h2>${t}</h2><div>${L.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const Q = {
  taste: ['What does it taste like?', 'Fruity with a slightly sour note. Several buyers prefer it cold.'],
  sub: ['How does the subscription work?', 'You pay today and then on the schedule you picked, until you cancel. You can pause, skip or cancel anytime from your account or the link in your order email.'],
  back: ['What if it is not for me?', 'There is a 30-day money-back guarantee, counted from delivery. Contact us within those 30 days.'],
  med: ['Can I take it with medication?', 'Ask your doctor first if you take medication, are pregnant or are nursing. Biotin can change the results of some lab tests, so tell your doctor you take it before blood work.'],
  ship: ['How fast does it ship?', 'Orders are processed in 1 to 2 business days. Standard delivery takes 2 to 5 business days, in the US only.'],
  which: ['Should I pick shots or the bottle?', 'The formula and price are the same. Shots are measured for you. With the bottle you measure 20 ml a day.'],
  fish: ['What is the difference between marine and bovine collagen?', 'The source. Marine collagen comes from fish, so skip it if you have a fish allergy. Bovine collagen comes from cattle.']
};
const allrev = '<p class="allrev">Selected reviews. <a class="text" href="#home/reviews">Read all reviews</a></p>';
const AMZ = { strawberry: 'B0DXL3QL2K', orange: 'B0FXB4CSRS', mango: 'B0FXB1P2FG', skin: 'B0GZ6ZZ8JD', hair: 'B0GZ7T3GZM' };
const amz = k => `https://www.amazon.com/dp/${AMZ[k]}#customerReviews`;
const compare = `<table class="vs"><colgroup><col class="l"><col><col><col></colgroup><thead><tr><td></td><th scope="col">Shot</th><th scope="col">Powder</th><th scope="col">Pills</th></tr></thead><tbody>
<tr><th scope="row">How you take it</th><td>Twist cap</td><td>Scoop, mix</td><td>Swallow</td></tr>
<tr><th scope="row">What else you need</th><td>Nothing</td><td>Shaker</td><td>Water</td></tr>
<tr><th scope="row">What you carry</th><td>One vial</td><td>Tub, scoop</td><td>Pill bottle</td></tr></tbody></table>`;
const facts = (p) => `<dl class="facts">${p.a.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${p.o ? `<p class="note">${p.o}</p>` : ''}`;
/* reviews */
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const SRC = { buyer: 'Verified buyer on xparadigm.us', imp: 'Imported review', amz: 'Amazon review, imported', list: 'Verified purchase on Amazon' };
const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" aria-hidden="true" ${i > Math.round(n) ? 'class="no"' : ''}><path d="M12 1.8l3.1 6.7 7.3.9-5.4 5 1.4 7.2L12 18l-6.4 3.6L7 14.4l-5.4-5 7.3-.9z"/></svg>`).join('')}</span>`;
const day = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const what = v => `${P[v.k].n}, ${v.f.toLowerCase()}`;
const revCard = v => { const i = RV.indexOf(v);
  const th = v.k === 'collagen' ? 't-' + SH[v.f.toLowerCase()] : 't-' + v.k, href = `#p/${v.k}${v.k === 'collagen' ? '/' + v.f.toLowerCase() : ''}`;
  return `<li class="rc"><div class="rp">${v.p ? `<button type="button" data-photo="${i}" aria-label="View photo from ${esc(v.n)}">${img(v.p[0])}${v.p.length > 1 ? `<span>${v.p.length} photos</span>` : ''}</button>` : `<div>${img(th)}</div>`}<a href="${href}">${img(th)}<span><b>${P[v.k].n}</b>${v.f}</span></a></div><div class="rx">${v.t && v.t !== v.b ? `<h3>${esc(v.t)}</h3>` : ''}${v.b ? `<p class="body">${esc(v.b)}</p><button class="text rm" type="button" data-more hidden>Read more</button>` : v.t ? '' : '<p class="body">Rating without a comment.</p>'}<div class="who">${stars(v.r)}<b>${esc(v.n)}</b><p class="meta">${day(v.d)}. ${SRC[v.s]}</p></div></div></li>`; };
const rail = (id, L, t) => `<div class="railw"><ul class="rail" id="${id}" tabindex="0" aria-label="${t}">${L.map(revCard).join('')}</ul><div class="rnav"><i data-prog="${id}"><b></b></i><button class="icon" type="button" data-rail="${id},-1" aria-label="Previous reviews"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="icon" type="button" data-rail="${id},1" aria-label="Next reviews"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
function prog() { $$('[data-prog]').forEach(i => { const u = document.getElementById(i.dataset.prog), w = u.clientWidth / u.scrollWidth; i.hidden = w > .99; i.firstChild.style.cssText = `width:${w * 100}%;margin-left:${u.scrollLeft / u.scrollWidth * 100}%`; }); }
const store = id => RV.filter(v => v.s !== 'list' && (!id || v.k === id));
const HOME = ['Nicole K.', 'Ana G.', 'Pierangely D.', 'Yenifer M.', 'Priscilla', 'Annette', 'Thiêssa K.', 'Cleise', 'Monique C.E.', 'Isa P.'];
let RF = '';
const first = id => !id && RF ? store('collagen').filter(v => !v.x && v.b && v.f === FL[RF].n).sort((a, b) => !!b.p - !!a.p).slice(0, 10) : id ? store(id).filter(v => !v.x && v.b && (v.p || v.b.length > 150)).sort((a, b) => (id === 'collagen' ? (b.f === FL[S.flavor].n) - (a.f === FL[S.flavor].n) : 0) || !!b.p - !!a.p).slice(0, 10) : HOME.map(n => store().find(v => v.n === n));
let R = {};
function reviews(id) {
  const all = store(id), n = all.length, own = all.filter(v => v.s === 'buyer').length; R = { id, photo: false, k: '', f: '', sort: 'photo', n: 9 };
  if (!n) { const L = RV.filter(v => v.k === id && !v.x); return L.length ? `<section class="sec rvs" id="reviews"><div class="wrap"><div class="rhead"><h2><b>What buyers</b> say</h2><p>Selected reviews. <a class="text" href="${amz(id)}" target="_blank" rel="noopener">Read all on Amazon</a></p></div><ul class="rlist n${L.length}">${L.map(revCard).join('')}</ul></div></section>` : ''; }
  const opts = (k, t, L) => `<label><span class="vh">${t}</span><select data-rf="${k}">${L.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
  return `<section class="sec rvs" id="reviews"><div class="wrap"><div class="rhead"><div>${id ? `<h2><b>${n} reviews</b> on xparadigm.us</h2><p class="note">${own ? `${n - own} were imported from other sites, ${own} are from verified buyers here.` : 'All imported from other sites.'}</p>` : `<h2><b>Rated by buyers</b> on Amazon</h2><div class="amz3">${Object.keys(FL).map(k => `<a href="${amz(k)}" target="_blank" rel="noopener"><strong>${FL[k].r}</strong><span><b>${FL[k].n}</b>${FL[k].c} ratings</span></a>`).join('')}</div><p class="note">Collagen + Biotin Shots, out of 5, as of November 20, 2026.</p>`}</div>${id ? '' : `<div class="chips3" role="group" aria-label="Reviews by flavor">${Object.keys(FL).map(k => `<button type="button" data-rfl="${k}" aria-pressed="false"><span>${img('t-' + SH[k])}</span>${FL[k].n}</button>`).join('')}</div>`}</div>
${id ? '' : `<h3 class="rh">Reviews from xparadigm.us</h3><p class="own"><b>4.9 out of 5</b> is the average of 91 reviews on xparadigm.us. 89 were imported from other sites, 29 of them from Amazon. 2 are from verified buyers here.</p>`}
${rail('rail', first(id), 'Selected reviews')}
<button class="btn line allbtn" type="button" data-all aria-expanded="false" aria-controls="rall">Show all ${n} reviews</button>
<div id="rall" hidden><div class="rf"><button type="button" data-rphoto aria-pressed="false">With photos (${all.filter(v => v.p).length})</button>${id ? '' : opts('k', 'Product', [['', 'All products'], ['collagen', 'Shots'], ['bottle', 'Bottle']])}${opts('f', 'Flavor', [['', 'All flavors'], ...Object.values(FL).map(f => [f.n, f.n])])}${opts('sort', 'Sort by', [['photo', 'Photos first'], ['new', 'Most recent'], ['low', 'Lowest rated'], ['high', 'Highest rated']])}</div><p class="note" data-rcount aria-live="polite"></p><ul class="rlist" data-rlist></ul><button class="btn line allbtn" type="button" data-rmore>Show more</button></div>${id ? '' : `<h3 class="rh">Selected reviews from Amazon</h3>${rail('rail2', RV.filter(v => v.s === 'list' && v.k !== 'bottle' && !v.x && v.n !== 'Mollie'), 'Selected reviews from Amazon')}<p class="allrev"><a class="text" href="${amz('mango')}" target="_blank" rel="noopener">Read all mango reviews there</a></p>`}</div></section>`;
}
function drawList() {
  const L = store(R.id).filter(v => (!R.photo || v.p) && (!R.k || v.k === R.k) && (!R.f || v.f === R.f)).sort((a, b) => ({ photo: !!b.p - !!a.p, new: 0, low: a.r - b.r, high: b.r - a.r })[R.sort] || b.d.localeCompare(a.d));
  const u = $('[data-rlist]'); u.innerHTML = L.slice(0, R.n).map(revCard).join(''); fix(u); clamp(u);
  $('[data-rcount]').textContent = L.length ? `Showing ${Math.min(R.n, L.length)} of ${L.length} reviews` : 'No reviews match. Try another flavor.'; $('[data-rmore]').hidden = R.n >= L.length; $('[data-rphoto]').setAttribute('aria-pressed', R.photo);
}
function clamp(root = document) { $$('.rc .body', root).forEach(b => { const m = b.nextElementSibling; if (m?.matches('.rm') && !b.classList.contains('open')) m.hidden = b.scrollHeight <= b.clientHeight + 2; }); }
function photo(i) { const v = RV[i], d = $('#photo'); $('.pics', d).innerHTML = v.p.map((x, k) => img(x, `Photo ${k + 1} from the review by ${esc(v.n)}`)).join(''); $('p', d).textContent = `${v.n}, ${what(v)}`; fix(d); open('#photo'); }
const TASTE = { strawberry: [['Saumya R.', 'The strawberry flavor is actually delicious — not medicinal or artificial like many other collagen drinks.'], ['Diana s.', 'These have a slight strawberry flavor and smell are easy to swallow, no sticky residue and aftertaste.']], orange: [['Anonymous', 'The taste is refreshing without being too sweet, and it’s become my new favorite.'], ['Lurdi', 'The taste is really pleasant—not too sweet or artificial—and it’s very easy to drink.']], mango: [['Danny', 'Goes down like water. A tad sour, but everything was great and dissolved'], ['Diana sibble', 'Delicious flavor with little to no odor.']] };
function drawTaste() { const t = $('[data-taste]'); if (t) t.innerHTML = TASTE[S.flavor].map(([n, q]) => { const v = RV.find(v => v.n === n && v.b?.includes(q)); return quote(q, `${n}, ${v.r} stars, ${what(v)}. ${SRC[v.s]}`); }).join(''); }
const PANEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16" stroke-width="4"/><path d="M4 11h9M18 11h2M4 15.5h7M18 15.5h2M4 20h9M18 20h2"/></svg>';
function shots(id) {
  const p = P[id], c = id === 'collagen', unit = p.one ? 'serving' : 'shot', L = [{ t: p.one ? p.qty : 'One 20 ml shot', i: tile(id), k: 'full' }];
  if (c) L.push({ t: 'Box of 30 shots', i: 'g-box-' + S.flavor, k: 'box' }, { t: 'The shot in hand', i: 'g-hand-' + S.flavor, k: 'full' });
  L.push({ t: c ? FL[S.flavor].n + ' flavor' : p.n, i: mood(id), k: 'full' });
  L.push({ t: `What is in one ${unit}`, facts: facts(id === 'bottle' ? P.collagen : p) });
  return L;
}
function drawMedia() { const m = $('[data-media]'); if (!m || m.dataset.f === route[1] + S.flavor) return; m.dataset.f = route[1] + S.flavor; m.innerHTML = shots(route[1]).map((s, n) => s.facts ? '' : `<button type="button" class="${s.k}" data-shot="${n}" aria-label="${s.t}. Open picture">${img(s.i)}</button>`).join(''); m.scrollLeft = 0; fix(m); }
function gallery(n) {
  const L = shots(route[1]), g = $('#gal'), tr = $('.track', g);
  tr.innerHTML = L.map(s => `<figure class="${s.k || 'txt'}" tabindex="-1">${s.facts ? `<div><h2>${s.t}</h2>${s.facts}</div>` : img(s.i, `${P[route[1]].n}${route[1] === 'collagen' ? ', ' + FL[S.flavor].n.toLowerCase() : ''}. ${s.t}`)}</figure>`).join('');
  $('nav', g).innerHTML = L.map((s, k) => `<button type="button" data-slide="${k}" aria-label="${s.t}">${s.facts ? PANEL : img(s.i, '', `class="${s.k}"`)}</button>`).join('');
  fix(g); open('#gal'); tr.scrollLeft = n * tr.clientWidth; mark(n);
}
let at = 0;
function mark(n) { at = n; const L = shots(route[1]); $('#gal .dh p').textContent = L[n].t; $$('#gal [data-slide]').forEach((b, k) => b.setAttribute('aria-current', k === n)); $('[data-step="-1"]').disabled = !n; $('[data-step="1"]').disabled = n === L.length - 1; }
function slide(n) { const tr = $('#gal .track'); if (n >= 0 && n < tr.children.length) tr.scrollTo({ left: n * tr.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
const IC = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICO = { truck: IC('M2 6h12v10H2zM14 10h4l4 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4'), box: IC('M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9'), back: IC('M4 12a8 8 0 1 0 3-6.2M7 2v4h4'), zero: IC('M12 4c3 0 4 3.5 4 8s-1 8-4 8-4-3.5-4-8 1-8 4-8zM5 20L19 4') };
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3 15.2 3 8.9A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 9 2.7c0 6.3-9 11.6-9 11.6z"/></svg>';
const fav = id => `<button class="icon fav" type="button" data-fav="${id}"></button>`;
const SH = { strawberry: 'straw', orange: 'orange', mango: 'mango' };
const tile = (id, f) => 't-' + (id === 'collagen' ? SH[f || S.flavor] : id), mood = (id, f) => 'm-' + (id === 'collagen' ? SH[f || S.flavor] : id);
const link = id => `#p/${id}${id === 'collagen' ? '/' + S.flavor : ''}`;
const star = id => id === 'collagen' ? `<p class="rt"><span aria-hidden="true">★</span> ${FL[S.flavor].r} (${FL[S.flavor].c} ratings on Amazon)</p>` : '';
const CLAIM = ['collagen', 'skin', 'hair', 'bottle', 'sport', 'booster', 'metab', 'caps'];
const label = id => `<p class="lb">${P[id].f}${CLAIM.includes(id) ? '*' : ''}</p>`;
const acts = id => `<div class="acts"><a class="btn line" href="${link(id)}">View product</a><button class="btn" type="button" data-quick="${id}">Add to cart</button></div>`;
const card = id => `<article class="pc" data-r><div class="tw"><a class="tile" href="${link(id)}" tabindex="-1" aria-hidden="true" ${id === 'collagen' ? 'data-ct' : ''}>${img(tile(id), '', 'loading="lazy"')}</a>${fav(id)}</div>${label(id)}<h3><a href="${link(id)}">${P[id].n}</a></h3><p class="pr"><b>${usd(P[id].p)}</b> once <span>or ${usd(P[id].m)} a month</span></p>${star(id) || `<p class="rt">${P[id].fl}</p>`}${acts(id)}</article>`;
const spec = L => `<dl class="spec">${L.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const row = id => `<article class="pw" data-r><div class="tw"><a class="tile" href="${link(id)}" tabindex="-1" aria-hidden="true">${img(tile(id), '', 'loading="lazy"')}</a>${fav(id)}</div><a class="tile mood" href="${link(id)}" tabindex="-1" aria-hidden="true">${img(mood(id), '', 'loading="lazy"')}</a><div>${label(id)}<h3><a href="${link(id)}">${P[id].n}</a></h3><p class="pr"><b>${usd(P[id].p)}</b> once <span>or ${usd(P[id].m)} a month</span></p>${star(id)}${spec([['Formula', P[id].src], ['Flavor', P[id].fl], ['Good to know', P[id].al]])}${acts(id)}</div></article>`;
const HERO = ['morning', 'skin', 'hair', 'strawberry', 'orange', 'mango', 'multivit', 'night', 'sport'];

const views = {
  home: () => `<section class="hero"><p class="word" aria-hidden="true">COLLAGEN</p><div class="line" role="group" aria-label="Products">${HERO.map((k, i) => `<a style="--i:${Math.abs(i - 4)}" class="${i > 1 && i < 7 ? '' : 'wide'}" href="#p/${FL[k] ? 'collagen/' + k : k}" aria-label="${FL[k] ? 'Collagen + Biotin, ' + k : P[k].n}">${img('h-' + (SH[k] || k))}</a>`).join('')}</div>
<div class="htext"><h1><b>Daily collagen.</b> <span>No powder. No mixing.</span></h1><p>One 20 ml shot a day for hair, skin and nails.* Twist, drink, done.</p><a class="btn" href="#p/collagen">Shop Collagen + Biotin</a><p class="hp"><b>$60.19 a month</b> <span class="save">Save 30%</span><span>or $85.99 once, 30 shots</span></p></div></section>
<ul class="strip"><li>${ICO.truck}Free shipping on subscriptions</li><li>${ICO.box}Ships in 1 to 2 business days</li><li>${ICO.back}30-day money-back guarantee</li><li>${ICO.zero}0 g sugar in Collagen + Biotin</li></ul>
<section class="say" id="how"><h2 data-r>Each shot is already measured. Keep the box by the coffee, put one in your bag.</h2></section>
<div class="duo"><figure data-r="zoom">${img('twist', 'Two hands twist the cap off a 20 ml shot', 'loading="lazy"')}<figcaption><b>Twist.</b> Drink. Done.</figcaption></figure><figure data-r="zoom">${img('g-hand-orange', 'A hand holds one orange shot', 'loading="lazy"')}<figcaption><b>One vial</b> in your bag</figcaption></figure></div>
<section class="wrap split pad"><h2><b>A shot</b> or powder or pills</h2>${compare}</section>
<section class="wrap" id="best"><h2 class="mid" data-r>Three best sellers</h2><div class="trio">${BEST.map(card).join('')}</div><p class="ctr"><a class="text" href="#shop">See all products</a></p></section>
<section class="cine light">${img('s-three', 'Strawberry, orange and mango shots with fruit', 'loading="lazy"')}<div><h2><b>Three flavors,</b> <br class="sm">one formula</h2></div></section>
<section class="wrap flavs"><div class="chips3" role="group" aria-label="Flavor">${Object.keys(FL).map(k => `<button type="button" data-flavor="${k}"><span>${img('t-' + SH[k])}</span>${FL[k].n}</button>`).join('')}</div>
<div class="ftri"><div class="tile" data-ct>${img(tile('collagen'), '')}</div><div class="tile" data-cm>${img(mood('collagen'), '')}</div><div class="fq"><h2><b>What buyers say</b> about the taste</h2><div class="quotes" data-taste></div>${allrev}</div></div></section>
<section class="wrap split pad"><div><h2><b>What is</b> in one shot</h2><p class="note">The label lists no dairy, egg, soy, wheat, nuts, fish or shellfish.</p></div><div>${facts(P.collagen)}</div></section>
<section class="wrap buy2"><h2 class="mid" data-r>Two ways to buy a box</h2><div class="two"><div><h3>One-time</h3><p class="big">$85.99</p><p>Plus $8 shipping. One payment, no renewal.</p></div><div><h3>Monthly <span class="save">Save 30%</span></h3><p class="big">$60.19</p><p>Free shipping. Charged every month until you cancel. Pause, skip or cancel anytime.</p></div></div><p class="ctr"><a class="btn" href="#p/collagen">Shop Collagen + Biotin</a></p></section>
${reviews()}
${faq([Q.taste, Q.sub, Q.back, Q.med], '<b>Questions</b> before the first box')}
<section class="cine warm">${img('s-warm', '', 'loading="lazy"')}<div><h2><b>One shot</b> a day.<br>30 in a box.</h2><a class="btn" href="#p/collagen">Shop Collagen + Biotin</a></div></section>`,

  shop: () => {
    const on = g => S.filter === 'all' || S.filter === g, rest = g => Object.keys(P).filter(i => P[i].g === g && !BEST.includes(i)), big = S.view === 'rows', list = L => big || L.length < 2 ? `<div class="rows2">${L.map(row).join('')}</div>` : `<div class="grid">${L.map(card).join('')}</div>`;
    return `<section class="wrap shop"><div class="sh"><h1>Find your daily shot</h1><div class="vw" role="group" aria-label="View"><button type="button" data-view="rows" aria-pressed="${big}" aria-label="Large view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v6H5zM5 13h14v6H5z"/></svg></button><button type="button" data-view="grid" aria-pressed="${!big}" aria-label="Grid view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z"/></svg></button></div></div>
<nav class="filters" aria-label="Product groups">${[['all', 'All'], ['hsn', G.hsn], ['day', G.day], ['msp', G.msp]].map(([k, t]) => `<a href="#shop${k === 'all' ? '' : '/' + k}" ${S.filter === k ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav>
${on('hsn') ? `<p class="hint">Not sure? Start with Collagen + Biotin.</p>${list(BEST)}
<section class="cmp"><h2><b>Compare</b> the best sellers</h2><div class="scroll" tabindex="0" role="region" aria-label="Best seller comparison"><table><thead><tr><td></td>${BEST.map(i => `<th scope="col"><a href="#p/${i}">${P[i].n}</a></th>`).join('')}</tr></thead><tbody>${[['Made for', 'f'], ['Collagen', 'src'], ['Flavor', 'fl'], ['Also inside', 'plus'], ['Good to know', 'al']].map(([t, k]) => `<tr><th scope="row">${t}</th>${BEST.map(i => `<td>${P[i][k]}${k === 'f' ? '*' : ''}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">One-time</th>${BEST.map(i => `<td><b>${usd(P[i].p)}</b> + $8 shipping<br>${usd(P[i].p / 30)} a shot</td>`).join('')}</tr><tr><th scope="row">Monthly</th>${BEST.map(i => `<td><b>${usd(P[i].m)}</b>, ships free<br>${usd(P[i].m / 30)} a shot</td>`).join('')}</tr></tbody></table></div></section>` : ''}
${Object.keys(G).filter(on).map(g => `<section class="grp"><h2>${g === 'hsn' ? 'Same formula, in a bottle' : G[g]}</h2>${list(rest(g))}</section>`).join('')}</section>
${faq([Q.which, Q.fish, Q.back, Q.ship], '<b>Help</b> choosing')}`;
  },

  p: id => {
    const p = P[id], L = plans(id), x = cur(id), c = id === 'collagen', three = L.find(o => o.k === 's3'), main = S.offer ? [three, L[0], L[1]] : L.slice(0, 2), more = L.slice(2).filter(o => o !== three), unit = p.one ? 'serving' : 'shot';
    const opt = o => `<label class="plan"><input type="radio" name="plan" value="${o.k}" ${o.k === x.k ? 'checked' : ''}><span><b>${o.t}${o.save ? ` <span class="save">${o.save}</span>` : ''}</b><strong>${usd(o.p)}</strong><span>${o.d}</span></span></label>`;
    return `<section class="pdp"><div class="media" data-media tabindex="0" aria-label="Product pictures"></div>
<div class="panel"><div class="stick"><div class="ttl">${label(id)}<h1>${p.h1}</h1><p>${p.qty || '30 ready-to-drink shots, one a day'}</p>${c ? '<p data-rating></p>' : `<p>${p.src}. ${p.fl}.</p>`}</div>
${c ? `<div class="chips3" role="group" aria-label="Flavor">${Object.keys(FL).map(k => `<a href="#p/collagen/${k}${S.offer ? '/3-boxes' : ''}" data-chip="${k}"><span>${img('t-' + SH[k])}</span>${FL[k].n}</a>`).join('')}</div>` : ''}
<fieldset class="plans ${S.offer ? 'off' : ''}"><legend class="vh">How to buy</legend>${main.map(opt).join('')}</fieldset>
<p class="terms" aria-live="polite" data-terms>${x.terms}</p><button class="btn" type="button" data-buy>${cta(x)}</button>
<div class="two2"><button class="btn line" type="button" data-add>Add to cart</button><button class="btn line favt" type="button" data-fav="${id}" data-label></button></div>
${three && !S.offer ? `<div class="plans wide1">${opt(three)}</div>` : ''}
${more.length ? `<details class="more" ${more.some(o => o.k === x.k) ? 'open' : ''}><summary>${three ? 'More prices' : 'Prices'} for 2 and 3 boxes</summary><div class="plans wide1">${more.map(opt).join('')}</div></details>` : ''}
<div class="tabs" role="tablist" aria-label="About the product">${['Details', 'Shipping and returns', 'How to take'].map((t, i) => `<button type="button" role="tab" id="tb${i}" aria-controls="tp${i}" aria-selected="${!i}" data-tab="${i}">${t}</button>`).join('')}</div>
<div role="tabpanel" id="tp0" aria-labelledby="tb0">${spec([['Formula', p.src], ['Flavor', p.fl], ['Good to know', p.al], ['In the box', p.qty || '30 shots, 20 ml each']])}</div>
<div role="tabpanel" id="tp1" aria-labelledby="tb1" hidden><p>${Q.ship[1]}</p><p>30-day money-back guarantee from delivery.</p></div>
<div role="tabpanel" id="tp2" aria-labelledby="tb2" hidden><p>${id === 'bottle' ? 'Measure 20 ml a day, with or without food.' : id === 'caps' ? 'Two capsules a day.' : 'Twist the cap and drink one shot a day, with or without food.'}</p></div></div></div></section>
${p.one ? '' : `<section class="wrap split pad"><div><h2><b>One shot,</b> already measured</h2><p class="note">Twist the cap and drink it, with or without food. A 20 ml vial fits in a pocket or a carry-on.</p></div>${c ? compare : `<div class="tile boxed">${img(p.img, 'Box of 30 ' + p.n, 'loading="lazy"')}</div>`}</section>`}
<section class="wrap split pad"><div><h2><b>What is</b> in one ${unit}</h2><p class="note">${c ? 'The label lists no dairy, egg, soy, wheat, nuts, fish or shellfish.' : p.al + '.'}</p><h3 class="bt">Before you take it</h3><p class="note">${c || id === 'bottle' || id === 'hair' ? Q.med[1] : 'Ask your doctor first if you take medication, are pregnant or are nursing.'}</p><p class="note">${FDA}</p></div><div>${facts(id === 'bottle' ? P.collagen : p)}</div></section>
${reviews(id)}
${faq([...(c ? [Q.taste] : []), Q.sub, Q.back, Q.ship], '<b>Delivery</b> and refunds')}
<div class="bar" data-bar><p data-barterms></p><span><b>${c ? 'Collagen + Biotin' : p.n}</b><span data-barplan></span></span><button class="btn" type="button" data-buy>${cta(x)}</button></div>`;
  }
};

let route = ['home'];
function theme() {
  const [v, id] = route, p = v === 'p' && id !== 'collagen' ? P[id] : null, f = FL[S.flavor];
document.documentElement.dataset.v = v;
  $$('[data-flavor]').forEach(b => b.setAttribute('aria-pressed', b.dataset.flavor === S.flavor));
  $$('[data-chip]').forEach(a => a.dataset.chip === S.flavor ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const rt = $('[data-rating]'); if (rt) rt.innerHTML = `<b>${f.r} out of 5</b> on Amazon, ${f.c} ratings`;
  const src = n => document.getElementById('i-' + n)?.src || `img/${n}.webp`, swap = (q, n) => $$(q + ' img').forEach(i => { if (i.dataset.n !== n) { i.dataset.n = n; i.src = src(n); i.getAnimations?.().forEach(a => a.cancel()); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) i.animate([{ opacity: .2, transform: 'scale(1.05)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' }); } });
  swap('[data-ct]', tile('collagen')); swap('[data-cm]', mood('collagen'));
  drawMedia(); drawTaste();
  const ra = $('#rail'); if (ra && id === 'collagen' && ra.dataset.f !== S.flavor) { ra.innerHTML = first(id).map(revCard).join(''); ra.dataset.f = S.flavor; ra.scrollLeft = 0; fix(ra); clamp(ra); }
}
function pour(k) { if (k !== S.flavor) { S.flavor = k; theme(); } }
let ro;
function reveal() { ro?.disconnect(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; ro = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('[data-r]').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('wait'); ro.observe(e); } }); }
let io;
function render() {
  const raw = (location.hash.slice(1) || 'home').split('/'), offer = raw[1] === 'collagen' && raw[3] === '3-boxes', same = offer === S.offer && raw[0] === 'p' && route[0] === 'p' && raw[1] === route[1] && $('#main').children.length;
  let [v, id, sub] = raw; if (!views[v] || (v === 'p' && !P[id])) [v, id] = ['home'];
  if (same) { closeAll(); if (id === 'collagen') pour(FL[sub] ? sub : 'strawberry'); return; }
  const stay = v === 'home' && route[0] === 'home' && $('#main').children.length;
  if (v === 'p' && FL[sub]) S.flavor = sub;
  if (v === 'p' && id === 'collagen' && !sub && S.flavor !== 'strawberry') history.replaceState(null, '', '#p/collagen/' + S.flavor);
  if (v === 'shop' && G[id]) S.filter = id; else if (v === 'shop') S.filter = 'all';
  S.offer = offer; if (v === 'p') S.plan = offer ? 's3' : 'once';
  RF = ''; route = [v, id]; closeAll();
  if (!stay) { $('#main').innerHTML = views[v](id); fix($('#main')); document.title = (v === 'p' ? P[id].n : v === 'shop' ? 'Shop all' : 'Daily liquid collagen shots') + ' | XParadigm'; watch(); }
  theme(); clamp(); syncPlan(); drawFavs(); reveal(); prog();
  const t = v === 'home' && id && document.getElementById(id);
  if (t) t.scrollIntoView(); else scrollTo(0, 0);
}
function fix(root) { $$('img[src^="img/"]', root).forEach(i => { const e = document.getElementById('i-' + i.getAttribute('src').slice(4).replace(/\.\w+$/, '')); if (e) i.src = e.src; }); }
function watch() {
  io?.disconnect(); const b = $('.panel [data-buy]'), bar = $('[data-bar]'); if (!b) return;
  io = new IntersectionObserver(([e]) => bar.classList.toggle('on', !e.isIntersecting), { threshold: .9 }); io.observe(b);
}
function syncPlan() {
  if (route[0] !== 'p') return; const x = cur(route[1]);
  $('[data-terms]').textContent = x.terms; $$('[data-buy]').forEach(b => b.textContent = cta(x)); $('[data-barplan]').textContent = x.t; const bt = $('[data-barterms]'); bt.hidden = !x.every; bt.textContent = x.every ? x.terms : '';
}

/* favorites */
let favs = []; try { favs = JSON.parse(localStorage.getItem('xp-favs') || '[]').filter(i => P[i]); } catch {}
function drawFavs() {
  const n = favs.length, h = $('.heart'), b = $('b', h); b.textContent = n; b.hidden = !n; h.classList.toggle('on', !!n); h.setAttribute('aria-label', n ? `Open favorites, ${n} item${n > 1 ? 's' : ''}` : 'Open favorites, empty');
  $$('[data-fav]').forEach(t => { const on = favs.includes(t.dataset.fav); t.innerHTML = HEART + ('label' in t.dataset ? (on ? 'Saved' : 'Save') : ''); t.setAttribute('aria-pressed', on); if (!('label' in t.dataset)) t.setAttribute('aria-label', `Save ${P[t.dataset.fav].n} to favorites`); });
  $('#favs .lines').innerHTML = n ? favs.map(i => `<div class="line"><a class="pic" href="#p/${i}" tabindex="-1" aria-hidden="true">${img(tile(i))}</a><div><a href="#p/${i}" style="text-decoration:none"><b>${P[i].n}</b></a><br>${price(P[i])}<div class="qty" style="margin-left:0"><a class="text" style="margin:0" href="#p/${i}">See product</a><button class="text" type="button" data-unfav="${i}" aria-label="Remove ${P[i].n}">Remove</button></div></div></div>`).join('') : '<p style="padding-block:12px 20px">Nothing saved yet. Tap the heart on a product to keep it here.</p><a class="btn" href="#shop">Shop all</a>';
  fix($('#favs'));
}
function toggleFav(i) { favs = favs.includes(i) ? favs.filter(x => x !== i) : [...favs, i]; try { localStorage.setItem('xp-favs', JSON.stringify(favs)); } catch {} drawFavs(); }

/* cart */
const line = (id, x) => ({ id, fl: id === 'collagen' ? S.flavor : null, k: x.k, t: x.t, every: x.every, unit: x.every ? x.p : P[id].p, boxes: x.every ? x.q : 1, n: x.every ? 1 : x.q });
function add(l) { const e = S.cart.find(i => i.id === l.id && i.fl === l.fl && (i.every || '') === (l.every || '') && i.unit === l.unit); e ? e.n += l.n : S.cart.push(l); drawCart(); }
function totals(c) { const once = c.filter(i => !i.every).reduce((a, i) => a + i.n, 0), sub = c.reduce((a, i) => a + i.unit * i.n, 0), ship = [0, 8, 12][once] ?? 0; return { sub, ship, total: sub + ship }; }
function drawCart() {
  const n = S.cart.reduce((a, i) => a + i.n, 0), b = $('.bag b'), t = totals(S.cart); b.textContent = n; $('.bag').setAttribute('aria-label', n ? `Open cart, ${n} item${n > 1 ? 's' : ''}` : 'Open cart, empty');
  $('#cart .lines').innerHTML = n ? S.cart.map((i, k) => `<div class="line"><span class="pic">${img(tile(i.id, i.fl))}</span><div><b>${P[i.id].n}</b><br>${i.fl ? FL[i.fl].n + ', ' : ''}${i.every ? (i.boxes > 1 ? i.boxes + ' boxes ' : '') + i.every + ' until you cancel' : 'one-time'}<br>${usd(i.unit * i.n)}<div class="qty"><button type="button" data-q="${k},-1" aria-label="One less">&minus;</button><span>${i.n}</span><button type="button" data-q="${k},1" aria-label="One more">+</button><button class="text" type="button" data-q="${k},0">Remove</button></div></div></div>`).join('') : '<p style="padding-block:12px 20px">Your cart is empty.</p><a class="btn" href="#p/collagen">Shop Collagen + Biotin</a>';
  fix($('#cart'));
  $('#cart .sum').innerHTML = n ? `<div><span>Subtotal</span><span>${usd(t.sub)}</span></div><div><span>US shipping</span><span>${t.ship ? usd(t.ship) : 'Free'}</span></div><div class="tot"><span>Total before tax</span><span>${usd(t.total)}</span></div>${S.cart.some(i => i.every) ? '<p>Subscriptions renew at the price shown until you cancel.</p>' : ''}<button class="btn" type="button" data-checkout>Check out, ${usd(t.total)}</button>` : '';
}
const open = id => { const d = $(id); if (!d.open) d.showModal(); };
function closeAll() { $$('dialog[open]').forEach(d => d.close()); mega(false); }
function mega(on) { $('.mega').hidden = !on; $('.shopbtn').setAttribute('aria-expanded', on); }
function proto(t) { closeAll(); $('#proto p').textContent = t; open('#proto'); }
function checkout(c) { proto(`Shopify checkout opens here. Total before tax: ${usd(totals(c).total)}.`); }

document.addEventListener('click', e => {
  const t = e.target.closest('button,a'), d = t?.dataset;
  if (e.target.matches('dialog')) return e.target.close();
  if (!e.target.closest('.head')) mega(false);
  if (!t) return;
  if (t.matches('.shopbtn')) return mega($('.mega').hidden);
  if (t.matches('a[href^="#"]') && t.getAttribute('href') === '#' + location.hash.slice(1)) { closeAll(); const id = route[0] === 'home' && route[1] && document.getElementById(route[1]); id ? id.scrollIntoView() : scrollTo(0, 0); }
  if (d.fav || d.unfav) { toggleFav(d.fav || d.unfav); if (d.unfav) $('#favs [data-close]').focus(); return; }
  if (d.flavor) return pour(d.flavor);
  if ('add' in d) { add(line(route[1], cur(route[1]))); return open('#cart'); }
  if ('buy' in d) { const x = cur(route[1]); if (x.k === 'once' && !S.tipSeen) { S.tipSeen = true; const p = P[route[1]], u = p.one || 'box'; $('#tip h2').textContent = `One ${u} is a good way to start.`; $('#tip p').textContent = `Already know you will take it daily? Monthly delivery is ${usd(p.m)} a ${u} with free shipping. Pause, skip or cancel anytime.`; $('#tip .btn').textContent = `Continue with one ${u}, ${usd(p.p + 8)}`; return open('#tip'); } return checkout([line(route[1], x)]); }
  if ('go' in d) return checkout([line(route[1], cur(route[1]))]);
  if ('monthly' in d) { closeAll(); const r = $('input[value=sub]'); r.checked = true; S.plan = 'sub'; syncPlan(); r.closest('.plans').scrollIntoView({ block: 'center' }); return r.focus({ preventScroll: true }); }
  if ('checkout' in d) return checkout(S.cart);
  if (d.q) { const [k, n] = d.q.split(',').map(Number); n ? S.cart[k].n += n : S.cart[k].n = 0; S.cart = S.cart.filter(i => i.n > 0); return drawCart(); }
  if (d.view) { S.view = d.view; const y = scrollY; $('#main').innerHTML = views.shop(); fix($('#main')); theme(); drawFavs(); reveal(); scrollTo(0, y); return $(`[data-view=${d.view}]`).focus({ preventScroll: true }); }
  if (d.quick) { add(line(d.quick, plans(d.quick)[0])); return open('#cart'); }
  if (d.tab) { $$('[data-tab]').forEach((b, i) => { b.setAttribute('aria-selected', b === t); $('#tp' + i).hidden = b !== t; }); return; }
  if (d.rfl) { RF = RF === d.rfl ? '' : d.rfl; $$('[data-rfl]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rfl === RF)); const u = $('#rail'); u.innerHTML = first().map(revCard).join(''); u.scrollLeft = 0; fix(u); clamp(u); return prog(); }
  if (d.photo) return photo(+d.photo);
  if ('more' in d) { const b = t.previousElementSibling, on = b.classList.toggle('open'); t.textContent = on ? 'Read less' : 'Read more'; return; }
  if (d.rail) { const [k, n] = d.rail.split(','), u = document.getElementById(k), w = u.children[1].offsetLeft - u.children[0].offsetLeft; return u.scrollBy({ left: n * w * Math.max(1, Math.floor(u.clientWidth / w)), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  if ('all' in d) { const a = $('#rall'), on = a.hidden; a.hidden = !on; t.setAttribute('aria-expanded', on); t.textContent = on ? 'Hide the full list' : `Show all ${store(R.id).length} reviews`; if (on) drawList(); return; }
  if ('rphoto' in d) { R.photo = !R.photo; R.n = 9; return drawList(); }
  if ('rmore' in d) { const k = R.n; R.n += 9; drawList(); return $$('[data-rlist] .rc')[k]?.querySelector('button:not([hidden]),a')?.focus({ preventScroll: true }); }
  if (d.shot) return gallery(+d.shot);
  if (d.slide) return slide(+d.slide);
  if (d.step) return slide(at + +d.step);
  if (d.open) return open(d.open);
  if (d.proto) return proto(d.proto);
  if ('close' in d) t.closest('dialog').close();
});
document.addEventListener('change', e => { const k = e.target.dataset.rf; if (k) { R[k] = e.target.value; R.n = 9; return drawList(); } if (e.target.name === 'plan') { S.plan = e.target.value; syncPlan(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('.mega').hidden) { mega(false); $('.shopbtn').focus(); } });
$('#gal .track').addEventListener('scroll', e => { const n = Math.round(e.target.scrollLeft / e.target.clientWidth); if (n !== at && $('#gal').open) mark(n); }, { passive: true });
$('#gal').addEventListener('keydown', e => { const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (n) { e.preventDefault(); slide(at + n); } });
addEventListener('resize', () => { clamp(); prog(); });
document.addEventListener('scroll', e => { if (e.target.classList?.contains('rail')) prog(); }, { capture: true, passive: true });
const glass = () => $('.head').classList.toggle('on', scrollY > 30); addEventListener('scroll', glass, { passive: true }); glass();
document.fonts?.ready.then(() => clamp());
addEventListener('hashchange', render);
$('.mega .best').innerHTML = BEST.map(i => `<a class="mini" href="#p/${i}"><span>${img(tile(i))}</span><strong>${P[i].n}</strong><span>${P[i].f}*</span><span>${price(P[i])}</span></a>`).join('');
$('#menu .rows').innerHTML = BEST.map(i => `<a class="mrow" href="#p/${i}"><span class="pic">${img(tile(i))}</span><span><b>${P[i].n}</b>${P[i].f}*<br>${price(P[i])}</span></a>`).join('');
fix(document); drawCart(); render();
if (!$('[id^="i-"]')) addEventListener('load', () => { const PRE = Object.values(SH).flatMap(k => ['t-' + k, 'm-' + k]); PRE.forEach(n => { new Image().src = `img/${n}.webp`; }); });
