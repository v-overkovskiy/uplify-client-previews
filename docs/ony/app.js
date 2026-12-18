/* ONY Textile: storefront concept, a static prototype of a Shopify (Dwell / Horizon) build.
   Values in .ph are placeholders to confirm with ONY. Products with demo:true are invented
   example categories for the concept (no photos yet, CSS fabric art instead). */
(function () {
  'use strict';
  const qs = new URLSearchParams(location.search);
  const EMBED = qs.has('embed');
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const I = 'img/';
  const lei = n => n.toLocaleString('ro-RO') + ' lei';
  const ph = t => `<span class="ph">${t}</span>`;
  const strip = s => String(s).replace(/<[^>]+>/g, '');

  /* ---------------- icons ---------------- */
  const P_ = {
    bed: 'M3 18V8M3 14h18v4M21 14v-1a3 3 0 00-3-3h-7v4M7 12.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    pillow: 'M4 8c3-2.2 13-2.2 16 0 1 2.7 1 5.3 0 8-3 2.2-13 2.2-16 0-1-2.7-1-5.3 0-8z',
    towel: 'M7 3h10v18H7zM7 15h10M7 17.5h10',
    bath: 'M3 12h18v2a5 5 0 01-5 5H8a5 5 0 01-5-5v-2zM6 12V6a2 2 0 014 0M7 19l-1 2M17 19l1 2',
    kitchen: 'M4 10h16v6a4 4 0 01-4 4H8a4 4 0 01-4-4v-6zM2 10h2M20 10h2M9 7c0-1 1-1.2 1-2.5M14 7c0-1 1-1.2 1-2.5',
    living: 'M5 11V8a2 2 0 012-2h10a2 2 0 012 2v3M3 12a2 2 0 012 2v1h14v-1a2 2 0 014 0v5H1v-5a2 2 0 012-2zM5 19v2M19 19v2',
    outdoor: 'M3 11a9 9 0 0118 0zM12 11v9M8.5 20h7',
    gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',
    balcony: 'M7 14h10l-1.5 6h-7zM12 14V9M12 11c-3 0-4-2-4-4 2 0 4 1 4 4zM12 10c0-3 2-4 4-4 0 2-1 4-4 4z',
    kids: 'M8 6.5a2 2 0 11-.01 0M16 6.5a2 2 0 11-.01 0M12 20a6 6 0 100-12 6 6 0 000 12zM10 13.2h.01M14 13.2h.01M10.5 16.2h3',
    key: 'M15 13a4 4 0 100-8 4 4 0 000 8zM12 11.5L4 19.5M7 16.5l2 2M5 18.5l1.5 1.5',
    apron: 'M8 3h8M8 3v4L5 9v12h14V9l-3-2V3M9 13h6',
    truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19.2a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4zM17 19.2a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4z',
    cash: 'M3 6h18v12H3zM12 14.6a2.6 2.6 0 100-5.2 2.6 2.6 0 000 5.2zM6.5 9.5v5M17.5 9.5v5',
    ret: 'M4 12a8 8 0 108-8H8M10 1.5L7.5 4 10 6.5',
    leaf: 'M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6', close: 'M6 6l12 12M18 6L6 18'
  };
  const ic = (k, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}><path d="${P_[k]}"/></svg>`;

  /* ---------------- data ---------------- */
  const COLORS = {
    white: ['White', '#FFFFFF'], ivory: ['Ivory', '#F4EFE3'], cream: ['Cream', '#EEE5D0'], sand: ['Sand', '#D9C7AE'],
    grey: ['Grey', '#9C9C98'], charcoal: ['Charcoal', '#4A4A48'], blue: ['Blue', '#4F6B94'], sky: ['Sky', '#A9C3DB'],
    navy: ['Navy', '#1F2D57'], turquoise: ['Turquoise', '#5DB8B1'], sage: ['Sage', '#A9B9A0'], olive: ['Olive', '#7A7D4A'],
    lilac: ['Lilac', '#B062B5'], blush: ['Blush', '#E9C4BC'], terracotta: ['Terracotta', '#C47A5A'], burgundy: ['Burgundy', '#8E1F2B'],
    caramel: ['Caramel', '#AB7A4C'], beige: ['Beige', '#B29979'], mink: ['Mink', '#766251'], khaki: ['Khaki', '#5A642D'], ecru: ['Ecru', '#DDCBC2'],
    vanilla: ['Vanilla', '#C6B797'], royal: ['Royal blue', '#14205F'], anthracite: ['Anthracite', '#464852'], chocolate: ['Chocolate', '#4B3127'], black: ['Black', '#1D1C20'],
    lightgrey: ['Light grey', '#9E9E9E'], emerald: ['Emerald', '#11503C'], red: ['Red', '#A6112F'],
    mixed: ['Mixed', 'conic-gradient(#9C9C98 0 33%,#4F6B94 0 66%,#B062B5 0)']
  };
  const cname = c => COLORS[c][0];
  const sw = c => `background:${COLORS[c][1]}`;

  const CATS = {
    bedding: { title: 'Bedding', icon: 'bed', img: 'satin-crem-bed.jpg', lead: 'Cotton Shine satin sets in single and double sizes, plus pillowcases and kids bedding.', subs: [['satin-sets', 'Satin bedding sets'], ['pillowcases', 'Pillowcases'], ['kids-bedding', 'Kids bedding']] },
    'sofa-covers': { title: 'Sofa covers', icon: 'living', img: 'covers/caramel-01.jpg', lead: 'Stretch covers with an embossed square texture for sofas, corner sofas and armchairs. 13 colours in stock; chair covers and custom colours on request.', subs: [['sets', 'Sofa and armchair sets'], ['3-seater', '3-seater sofa'], ['2-seater', '2-seater sofa'], ['corner', 'Corner sofa'], ['armchairs', 'Armchairs']], subSize: { sets: 'Set 3+1+1', '3-seater': '3-seater', '2-seater': '2-seater', corner: 'Corner sofa', armchairs: 'Armchairs, pair' } },
    pillows: { title: 'Pillows and duvets', icon: 'pillow', demo: true, art: ['plain', '#EDEAE3'], lead: 'Hotel pillows, all-season duvets and mattress protectors.', subs: [['pillows', 'Pillows'], ['duvets', 'Duvets'], ['protectors', 'Mattress protectors']] },
    towels: { title: 'Towels', icon: 'towel', img: 'towel-albastru.jpg', lead: 'Hotel white and soft colour towels in hand and bath sizes. 100% cotton terry.', subs: [['hotel-white', 'Hotel white'], ['colour', 'Colour towels'], ['sets', 'Towel sets'], ['beach', 'Beach towels']] },
    bath: { title: 'Bath', icon: 'bath', img: 'hero-bath.jpg', lead: 'Bath mats, bathrobes and hooded towels for a hotel-style bathroom at home.', subs: [['mats', 'Bath mats'], ['robes', 'Bathrobes'], ['kids', 'Kids hooded towels']] },
    kitchen: { title: 'Kitchen', icon: 'kitchen', demo: true, art: ['waffle', '#A9B9A0'], lead: 'Tea towels, aprons, oven mitts and easy-care tablecloths.', subs: [['tea-towels', 'Tea towels'], ['aprons', 'Aprons'], ['oven-mitts', 'Oven mitts'], ['tablecloths', 'Tablecloths']] },
    living: { title: 'Living', icon: 'living', demo: true, art: ['waffle', '#D9C7AE'], lead: 'Cotton throws and cushion covers to soften a sofa or a reading chair.', subs: [['throws', 'Throws'], ['cushions', 'Cushion covers']] },
    outdoor: { title: 'Terrace and garden', icon: 'outdoor', demo: true, art: ['stripe', '#A9C3DB'], lead: 'Seat cushions, water-repellent tablecloths and peshtemal towels for outdoor days.', subs: [['seat-cushions', 'Seat cushions'], ['tablecloths', 'Outdoor tablecloths'], ['beach', 'Beach towels'], ['balcony', 'Balcony textiles']] },
    sets: { title: 'Gift sets', icon: 'gift', img: 'satin-bordo-box.jpg', lead: 'Boxed bedding and towel sets that are ready to give.', subs: [] }
  };
  const ROOMS = {
    bedroom: { title: 'Bedroom', icon: 'bed', lead: 'Satin bedding, pillows, duvets and throws for a calm bedroom.' },
    living: { title: 'Living room', icon: 'living', lead: 'Throws, cushion covers and tablecloths.' },
    kitchen: { title: 'Kitchen', icon: 'kitchen', lead: 'Tea towels, aprons, oven mitts and tablecloths.' },
    bathroom: { title: 'Bathroom', icon: 'bath', lead: 'Towels, bath mats and bathrobes.' },
    terrace: { title: 'Terrace and garden', icon: 'outdoor', lead: 'Seat cushions, outdoor tablecloths and beach towels.' },
    balcony: { title: 'Balcony', icon: 'balcony', lead: 'Chair pads and cushion covers for a small outdoor corner.' },
    kids: { title: 'Kids room', icon: 'kids', lead: 'Kids bedding, hooded towels and mattress protectors.' },
    guest: { title: 'Guest room and Airbnb', icon: 'key', lead: 'Hotel-grade white towels, pillows and bedding that survive frequent washing.' }
  };

  const SATIN_INCL = {
    Single: [['Duvet cover', '160 × 220 cm'], ['Flat sheet', '180 × 240 cm'], ['Pillowcase × 1', '50 × 70 cm']],
    Double: [['Duvet cover', '200 × 220 cm'], ['Flat sheet', '240 × 260 cm'], ['Pillowcases × 2', '50 × 70 cm']]
  };
  const P = [];
  const add = o => P.push(Object.assign({ facts: [], tag: '', fabric: [], care: 'Wash at 40 °C. Tumble dry low.', rooms: [] }, o));

  /* real assortment (from the ONY catalogue) */
  [['burgundy', 'bordo', 'Bestseller'], ['cream', 'crem', ''], ['turquoise', 'turcoaz', ''], ['navy', 'bleumarin', 'New']].forEach(([color, f, tag]) => add({
    id: 'cotton-shine-' + color, group: 'cotton-shine', color, tag, type: 'Bedding set',
    title: `Cotton Shine striped satin bedding, ${cname(color).toLowerCase()}`, short: 'Cotton Shine satin bedding',
    cats: ['bedding:satin-sets', 'sets:'], rooms: ['bedroom', 'guest'],
    imgs: [[`satin-${f}-bed.jpg`, 'On the bed'], [`satin-${f}-macro.jpg`, 'Stripe close-up'], [`satin-${f}-box.jpg`, 'Gift box']],
    facts: ['100% cotton satin', 'Woven stripe', 'Gift box'],
    variants: [{ size: 'Single', note: 'for 1 person', price: 249 }, { size: 'Double', note: 'for 2 people', price: 329 }],
    incl: v => SATIN_INCL[v.size], inclPh: true,
    desc: 'Satin weave cotton with a tone-on-tone woven stripe. Smooth and slightly lustrous, it stays cool in summer and drapes softly. Comes boxed, ready to gift.',
    fabric: [['Fabric', '100% cotton, satin weave'], ['Finish', 'Woven tone-on-tone stripe'], ['Origin', 'Made in Türkiye']],
    care: 'Wash at 40 °C inside out, similar colours. Low tumble dry. Iron at medium heat.'
  }));
  add({
    id: 'hotel-white-towel', group: 'hotel-white', color: 'white', tag: 'Hotel grade', type: 'Towel',
    title: 'Hotel white towel', short: 'Hotel white towel', cats: ['towels:hotel-white', 'bath:'], rooms: ['bathroom', 'guest'],
    imgs: [['white-bath.jpg', 'In the bathroom'], ['white-closeup.jpg', 'Terry close-up'], ['hero-bath.jpg', 'With the bath mat']],
    facts: ['100% cotton terry', 'Hotel weight', 'Bleach-white'],
    variants: [{ size: '50 × 90 cm', note: 'Hand and face', price: 29 }, { size: '70 × 140 cm', note: 'Bath', price: 59 }],
    incl: v => [['Towel × 1', v.size]],
    desc: 'The same white towels we supply to hotels and apartments. Thick terry, a clean dobby border and a white that stays bright wash after wash.',
    fabric: [['Fabric', '100% cotton terry'], ['Weight', ph('g/m², to confirm')], ['Origin', 'Made in Türkiye']],
    care: 'Wash at up to 60 °C. Suitable for frequent laundering. Tumble dry low.'
  });
  [['grey', 'gri', 'Bestseller'], ['blue', 'albastru', ''], ['lilac', 'lila', '']].forEach(([color, f, tag]) => add({
    id: 'soft-towel-' + color, group: 'soft-towel', color, tag, type: 'Towel',
    title: `Soft cotton towel, ${cname(color).toLowerCase()}`, short: 'Soft cotton towel', cats: ['towels:colour', 'bath:'], rooms: ['bathroom'],
    imgs: [[`towel-${f}.jpg`, 'Towel'], [`towel-${f}-macro.jpg`, 'Terry and border close-up']],
    facts: ['100% cotton terry', 'Woven border'],
    variants: [{ size: ph('50 × 90 cm'), note: 'Hand and face', price: 35 }, { size: ph('70 × 140 cm'), note: 'Bath', price: 65 }],
    incl: v => [['Towel × 1', v.size]],
    desc: 'Dense cotton terry with a woven border. Soft from the first wash and absorbent. A good everyday towel for home, guest bathrooms and gifts.',
    fabric: [['Fabric', '100% cotton terry'], ['Detail', 'Woven striped border'], ['Origin', 'Made in Türkiye']],
    care: 'Wash at 40–60 °C. Use fabric softener rarely, it reduces absorbency. Tumble dry low.'
  }));
  add({
    id: 'colour-towel-set-4', group: 'towel-set', color: 'mixed', tag: 'Gift idea', type: 'Towel set',
    title: 'Colour towel set, 4 pieces', short: 'Colour towel set', cats: ['towels:sets', 'sets:'], rooms: ['bathroom'],
    imgs: [['towel-albastru.jpg', 'Blue'], ['towel-gri.jpg', 'Grey'], ['towel-lila.jpg', 'Lilac']],
    facts: ['100% cotton terry', '4 pieces', 'Gift-ready'],
    variants: [{ size: 'Set of 4', note: 'Mixed sizes', price: 139 }],
    incl: () => [['Hand towel × 2', '50 × 90 cm'], ['Bath towel × 2', '70 × 140 cm']], inclPh: true,
    desc: 'Four soft cotton towels in one set. An easy gift, or a quick refresh for the whole bathroom.',
    fabric: [['Fabric', '100% cotton terry'], ['Colours', ph('Colour mix to confirm')], ['Origin', 'Made in Türkiye']]
  });
  add({
    id: 'hotel-bath-mat', group: 'bath-mat', color: 'white', type: 'Bath mat',
    title: 'Hotel bath mat, white', short: 'Hotel bath mat', cats: ['bath:mats'], rooms: ['bathroom', 'guest'],
    imgs: [['white-closeup.jpg', 'Embossed pattern'], ['hero-bath.jpg', 'In the bathroom']],
    facts: ['100% cotton', 'Embossed pattern', 'Hotel grade'],
    variants: [{ size: ph('50 × 70 cm'), note: '1 piece', price: 39 }],
    incl: () => [['Bath mat × 1', ph('size to confirm')]],
    desc: 'A heavy cotton bath mat with an embossed border pattern. Pairs with the hotel white towels for a matching set.',
    fabric: [['Fabric', '100% cotton'], ['Pattern', 'Embossed border'], ['Origin', 'Made in Türkiye']],
    care: 'Wash at up to 60 °C. Tumble dry low.'
  });

  /* sofa covers (photos from the supplier, 13 colours) */
  const COVER_V = [
    { size: 'Set 3+1+1', note: 'Sofa + 2 armchairs', price: 379, img: 0, incl: [['3-seater sofa cover × 1', 'Sofa'], ['Armchair cover × 2', 'Armchairs']] },
    { size: '3-seater', note: '3-seat sofa', price: 189, img: 1, incl: [['3-seater sofa cover × 1', 'Sofa']] },
    { size: '2-seater', note: '2-seat sofa', price: 159, img: 2, incl: [['2-seater sofa cover × 1', 'Sofa']] },
    { size: 'Armchairs, pair', note: '2 armchairs', price: 179, img: 3, incl: [['Armchair cover × 2', 'Armchairs']] },
    { size: 'Corner sofa', note: 'L-shaped', price: 299, img: 4, incl: [['Corner sofa cover × 1', 'Corner sofa']] }
  ];
  [['caramel', 'Bestseller'], ['beige', ''], ['mink', ''], ['khaki', ''], ['ecru', 'New'], ['vanilla', ''], ['royal', ''], ['anthracite', ''], ['chocolate', ''], ['black', ''], ['lightgrey', ''], ['emerald', 'New'], ['red', '']].forEach(([c, tag]) => add({
    id: 'sofa-cover-' + c, group: 'sofa-cover', color: c, tag, type: 'Sofa cover', white: true,
    title: `Stretch sofa cover, ${cname(c).toLowerCase()}`, short: 'Stretch sofa cover', cats: ['sofa-covers:'], rooms: ['living'],
    imgs: [[`covers/${c}-01.jpg`, 'Sofa and armchairs'], [`covers/${c}-02.jpg`, '3-seater sofa'], [`covers/${c}-03.jpg`, '2-seater sofa'], [`covers/${c}-04.jpg`, 'Two armchairs'], [`covers/${c}-05.jpg`, 'Corner sofa'], [`covers/${c}-06.jpg`, 'Fabric stretch and texture']],
    facts: ['Stretch fabric', 'Embossed squares', '13 colours'],
    variants: COVER_V, incl: v => v.incl.map(r => [r[0], ph('fit size to confirm')]),
    desc: 'A stretch cover with a small embossed square texture. It pulls over the sofa or armchair and hides worn or stained upholstery without buying new furniture. Choose the cover for your furniture shape; sets cover a sofa and two armchairs in one colour.',
    fabric: [['Fabric', ph('Composition to confirm')], ['Texture', 'Embossed square pattern, stretches to fit'], ['Colours', '13 in stock, more from a 48-swatch palette on request']],
    care: ph('Care instructions to confirm with the supplier.')
  }));

  /* demo assortment: invented for the concept */
  const demo = (id, o) => add(Object.assign({ id, demo: true, short: o.title, incl: v => [[o.unit || 'Item × 1', v.size]] }, o, {
    desc: o.desc || ph('Example product for the concept. Final description, sizes and price come from the ONY assortment file.'),
    fabric: o.fabric || [['Fabric', ph('Composition to confirm')], ['Origin', 'Made in Türkiye']]
  }));
  demo('hotel-pillow', { group: 'hotel-pillow', color: 'white', type: 'Pillow', title: 'Hotel pillow, microfibre', cats: ['pillows:pillows'], rooms: ['bedroom', 'guest'], art: ['plain', 'pillow'], facts: ['Hotel grade', 'Washable'], variants: [{ size: '50 × 70 cm', note: 'Standard', price: 69 }, { size: '70 × 70 cm', note: 'Square', price: 89 }] });
  demo('all-season-duvet', { group: 'duvet', color: 'white', type: 'Duvet', title: 'All-season duvet', cats: ['pillows:duvets'], rooms: ['bedroom', 'guest'], art: ['plain', 'bed'], facts: ['All-season', 'Washable'], variants: [{ size: '155 × 215 cm', note: 'Single', price: 199 }, { size: '200 × 220 cm', note: 'Double', price: 259 }] });
  demo('mattress-protector', { group: 'protector', color: 'white', type: 'Mattress protector', title: 'Waterproof mattress protector', cats: ['pillows:protectors'], rooms: ['bedroom', 'kids', 'guest'], art: ['terry', 'bed'], facts: ['Waterproof', 'Fitted'], variants: [{ size: '90 × 200 cm', note: 'Single', price: 89 }, { size: '160 × 200 cm', note: 'Double', price: 129 }] });
  demo('satin-pillowcase-pair', { group: 'pillowcase', color: 'cream', type: 'Pillowcases', title: 'Satin pillowcases, pair', cats: ['bedding:pillowcases'], rooms: ['bedroom'], art: ['stripe', 'pillow'], facts: ['Cotton satin', 'Pair'], variants: [{ size: '50 × 70 cm', note: '2 pieces', price: 79 }], unit: 'Pillowcases × 2' });
  demo('kids-bedding-set', { group: 'kids-bedding', color: 'sky', type: 'Bedding set', title: 'Kids bedding set, ranforce', cats: ['bedding:kids-bedding'], rooms: ['kids'], art: ['stripe', 'kids'], facts: ['100% cotton', 'Junior size'], variants: [{ size: 'Junior', note: '100 × 150 cm duvet', price: 179 }], unit: 'Set' });
  demo('peshtemal-beach-towel', { group: 'pesh', color: 'sky', type: 'Beach towel', title: 'Peshtemal beach towel', cats: ['towels:beach', 'outdoor:beach'], rooms: ['terrace', 'bathroom'], art: ['pesh', 'outdoor'], facts: ['Quick-dry', 'Lightweight'], variants: [{ size: '90 × 170 cm', note: '1 piece', price: 79 }] });
  [['white', 'Bestseller'], ['grey', '']].forEach(([c, tag]) => demo('waffle-bathrobe-' + c, { group: 'robe', color: c, tag, type: 'Bathrobe', title: `Waffle bathrobe, ${cname(c).toLowerCase()}`, cats: ['bath:robes'], rooms: ['bathroom', 'guest'], art: ['waffle', 'towel'], facts: ['Cotton waffle', 'Unisex'], variants: [{ size: 'S/M', note: 'Unisex', price: 219 }, { size: 'L/XL', note: 'Unisex', price: 219 }] }));
  demo('kids-hooded-towel', { group: 'kids-towel', color: 'blush', type: 'Hooded towel', title: 'Kids hooded towel', cats: ['bath:kids'], rooms: ['kids', 'bathroom'], art: ['terry', 'kids'], facts: ['Soft terry', 'With hood'], variants: [{ size: '75 × 75 cm', note: '1 piece', price: 69 }] });
  [['sage', 'New'], ['terracotta', '']].forEach(([c, tag]) => demo('waffle-tea-towels-' + c, { group: 'tea', color: c, tag, type: 'Tea towels', title: `Waffle tea towels, set of 3, ${cname(c).toLowerCase()}`, cats: ['kitchen:tea-towels'], rooms: ['kitchen'], art: ['waffle', 'towel'], facts: ['Cotton waffle', '3 pieces'], variants: [{ size: '50 × 70 cm', note: 'Set of 3', price: 59 }], unit: 'Tea towels × 3' }));
  demo('cotton-apron', { group: 'apron', color: 'sand', type: 'Apron', title: 'Cotton kitchen apron', cats: ['kitchen:aprons'], rooms: ['kitchen'], art: ['plain', 'apron'], facts: ['Cotton canvas', 'Front pocket'], variants: [{ size: 'One size', note: 'Adjustable', price: 79 }] });
  demo('oven-mitt-set', { group: 'mitt', color: 'olive', type: 'Oven mitts', title: 'Oven mitt and pot holder set', cats: ['kitchen:oven-mitts'], rooms: ['kitchen'], art: ['check', 'kitchen'], facts: ['Heat-resistant', '2 pieces'], variants: [{ size: 'Set of 2', note: 'Mitt + holder', price: 69 }], unit: 'Mitt and holder' });
  demo('easy-care-tablecloth', { group: 'tablecloth', color: 'ivory', type: 'Tablecloth', title: 'Stain-resistant tablecloth', cats: ['kitchen:tablecloths'], rooms: ['kitchen', 'living'], art: ['check', 'kitchen'], facts: ['Stain-resistant', 'Easy iron'], variants: [{ size: '140 × 180 cm', note: '4 seats', price: 129 }, { size: '140 × 240 cm', note: '6–8 seats', price: 159 }] });
  [['sand', ''], ['sage', 'New']].forEach(([c, tag]) => demo('waffle-throw-' + c, { group: 'throw', color: c, tag, type: 'Throw', title: `Waffle cotton throw, ${cname(c).toLowerCase()}`, cats: ['living:throws'], rooms: ['living', 'bedroom'], art: ['waffle', 'living'], facts: ['100% cotton', 'Waffle weave'], variants: [{ size: '130 × 170 cm', note: 'Sofa size', price: 179 }] }));
  [['terracotta', ''], ['sage', ''], ['sand', '']].forEach(([c, tag]) => demo('cushion-cover-' + c, { group: 'cushion', color: c, tag, type: 'Cushion cover', title: `Linen-look cushion cover, ${cname(c).toLowerCase()}`, cats: ['living:cushions'], rooms: ['living', 'balcony', 'terrace'], art: ['plain', 'living'], facts: ['Hidden zip', 'Washable'], variants: [{ size: '45 × 45 cm', note: 'Cover only', price: 49 }] }));
  demo('outdoor-seat-cushion', { group: 'seat', color: 'olive', type: 'Seat cushion', title: 'Outdoor seat cushion', cats: ['outdoor:seat-cushions'], rooms: ['terrace', 'balcony'], art: ['plain', 'outdoor'], facts: ['Water-repellent', 'Ties'], variants: [{ size: '40 × 40 cm', note: '1 piece', price: 59 }] });
  demo('terrace-tablecloth', { group: 'otable', color: 'sky', type: 'Tablecloth', title: 'Water-repellent terrace tablecloth', cats: ['outdoor:tablecloths'], rooms: ['terrace'], art: ['stripe', 'outdoor'], facts: ['Water-repellent', 'Wipe clean'], variants: [{ size: '140 × 180 cm', note: '4 seats', price: 139 }] });
  demo('balcony-chair-pads', { group: 'pads', color: 'sand', type: 'Chair pads', title: 'Balcony chair pads, set of 2', cats: ['outdoor:balcony'], rooms: ['balcony'], art: ['check', 'balcony'], facts: ['Water-repellent', '2 pieces'], variants: [{ size: '38 × 38 cm', note: 'Set of 2', price: 89 }], unit: 'Chair pads × 2' });

  /* illustrative photos for demo items, generated with Codex image_gen (img/gen) */
  const GEN = { 'hotel-pillow': 'pillow', 'all-season-duvet': 'duvet', 'mattress-protector': 'protector', 'satin-pillowcase-pair': 'pillowcase-pair', 'kids-bedding-set': 'kids-bedding', 'peshtemal-beach-towel': 'peshtemal', 'waffle-bathrobe-white': 'robe-white', 'waffle-bathrobe-grey': 'robe-grey', 'kids-hooded-towel': 'kids-hooded', 'waffle-tea-towels-sage': 'tea-sage', 'waffle-tea-towels-terracotta': 'tea-terracotta', 'cotton-apron': 'apron', 'oven-mitt-set': 'oven-mitt', 'easy-care-tablecloth': 'tablecloth', 'waffle-throw-sand': 'throw-sand', 'waffle-throw-sage': 'throw-sage', 'cushion-cover-terracotta': 'cushion-terracotta', 'cushion-cover-sage': 'cushion-sage', 'cushion-cover-sand': 'cushion-sand', 'outdoor-seat-cushion': 'seat-cushion', 'terrace-tablecloth': 'terrace-tablecloth', 'balcony-chair-pads': 'chair-pads' };
  P.forEach(p => { if (GEN[p.id]) p.imgs = [[`gen/${GEN[p.id]}.jpg`, 'Illustrative photo']]; });
  Object.assign(CATS.pillows, { img: 'gen/pillow.jpg' }); Object.assign(CATS.kitchen, { img: 'gen/tea-sage.jpg' });
  Object.assign(CATS.living, { img: 'gen/throw-sand.jpg' }); Object.assign(CATS.outdoor, { img: 'gen/seat-cushion.jpg' });
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const minPrice = p => Math.min(...p.variants.map(v => v.price));
  const inCat = (p, c, sub) => p.cats.some(x => { const [a, b] = x.split(':'); return a === c && (!sub || b === sub); });
  const catOf = p => p.cats[0].split(':')[0];

  /* media: photo or CSS fabric art for demo items */
  const art = (p, cls = '') => `<div class="art art--${p.art[0]} ${cls}" style="--c:${p.color === 'white' ? '#E9E4DA' : COLORS[p.color][1].startsWith('conic') ? '#ccc' : COLORS[p.color][1]}"><span class="art__ico">${ic(p.art[1])}</span></div>`;
  const media = (p, i = 0, alt = '') => p.imgs ? `<img src="${I + p.imgs[i][0]}" alt="${alt}" loading="lazy">` : art(p);
  const catArt = c => c.img ? `<img src="${I + c.img}" alt="" loading="lazy">` : `<div class="art art--${c.art[0]}" style="--c:${c.art[1]}"><span class="art__ico">${ic(c.icon)}</span></div>`;

  /* ---------------- palette + concept toolbar ---------------- */
  const setPal = (p, broadcast = true) => {
    root.dataset.palette = p;
    try { localStorage.setItem('ony-pal', p); } catch (e) {}
    $$('.cbar__pal button').forEach(b => { b.classList.toggle('on', b.dataset.pal === p); b.setAttribute('aria-checked', b.dataset.pal === p); });
    const f = $('#phoneFrame');
    if (broadcast && f && f.contentWindow) f.contentWindow.postMessage({ pal: p, ph: document.body.classList.contains('show-ph') }, '*');
  };
  let saved = qs.get('pal');
  try { saved = saved || localStorage.getItem('ony-pal'); } catch (e) {}
  setPal(saved || 'A', false);
  if (EMBED) {
    document.body.classList.add('embed');
    if (qs.has('ph')) document.body.classList.add('show-ph');
    addEventListener('message', e => { if (e.data && e.data.pal) { root.dataset.palette = e.data.pal; document.body.classList.toggle('show-ph', !!e.data.ph); } });
  }
  $$('.cbar__pal button').forEach(b => { b.setAttribute('role', 'radio'); b.onclick = () => setPal(b.dataset.pal); });
  $('#phBtn').onclick = () => { const on = document.body.classList.toggle('show-ph'); $('#phBtn').classList.toggle('on', on); setPal(root.dataset.palette); };
  $('#mobBtn').onclick = () => {
    $('#phoneFrame').src = `index.html?embed=1&pal=${root.dataset.palette}${document.body.classList.contains('show-ph') ? '&ph=1' : ''}${location.hash || '#/'}`;
    open('phone');
  };

  /* ---------------- overlays ---------------- */
  function open(id) { const el = $('#' + id); el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); }
  function close(id) { const el = $('#' + id); if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); } }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-close]'); if (c) close(c.dataset.close);
    ['cart', 'mnav', 'phone'].forEach(id => { if (e.target.id === id) close(id); });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { ['cart', 'mnav', 'phone'].forEach(close); megaClose(); closeFilters(); } });
  $('#menuBtn').onclick = () => open('mnav');
  $('#cartBtn').onclick = () => { renderCart(); open('cart'); };
  $('#searchInput').oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    $('#hsearch').classList.toggle('has-res', !!q);
    $('#searchRes').innerHTML = !q ? '' : P.filter(p => (p.title + ' ' + p.type + ' ' + cname(p.color) + ' ' + p.cats.join(' ') + ' ' + p.rooms.join(' ')).toLowerCase().includes(q)).slice(0, 6)
      .map(p => `<a href="#/products/${p.id}"><span class="thumb">${media(p)}</span><span>${p.title}<br><small class="muted">from ${lei(minPrice(p))}</small></span></a>`).join('') || '<p class="muted">No matches. Try "towel" or "kitchen".</p>';
  };
  addEventListener('scroll', () => $('#header').classList.toggle('scrolled', scrollY > 4), { passive: true });

  let tt;
  function toast(t) { const el = $('#toast'); el.innerHTML = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2000); }

  /* ---------------- segmented control with sliding thumb ---------------- */
  function seg(el, onChange) {
    const thumb = $('.seg__thumb', el), btns = $$('button', el);
    const place = () => { const b = btns.find(x => x.getAttribute('aria-selected') === 'true'); if (!b) return; thumb.style.width = b.offsetWidth + 'px'; thumb.style.transform = `translateX(${b.offsetLeft}px)`; };
    btns.forEach(b => b.addEventListener('pointerdown', () => {
      if (b.getAttribute('aria-selected') === 'true') return;
      btns.forEach(x => x.setAttribute('aria-selected', x === b));
      place(); onChange(b.dataset.tab);
    }));
    btns.forEach(b => b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.dispatchEvent(new Event('pointerdown')); } }));
    requestAnimationFrame(place); addEventListener('resize', place);
    return place;
  }

  /* ---------------- tiles ---------------- */
  const countCat = k => P.filter(p => inCat(p, k)).length;
  const countRoom = k => P.filter(p => p.rooms.includes(k)).length;
  const PASTEL = ['#F7E1D3', '#DFEBDD', '#DEE6F3', '#F2E0EA', '#F1E8D2', '#DAECE9', '#E7E0F3', '#F5E6D6', '#E6E9E3'];
  const TILE_IMG = { bedding: 'gen/hero-bedroom.jpg', 'sofa-covers': 'gen/hero-living.jpg', pillows: 'gen/pillow.jpg', towels: 'gen/hero-towels.jpg', bath: 'gen/hero-bathroom.jpg', kitchen: 'gen/tea-sage.jpg', living: 'gen/throw-sand.jpg', outdoor: 'gen/seat-cushion.jpg', sets: 'satin-turcoaz-box.jpg' };
  const ROOM_IMG = { bedroom: 'gen/hero-bedroom.jpg', living: 'gen/hero-living.jpg', kitchen: 'gen/tea-sage.jpg', bathroom: 'gen/hero-bathroom.jpg', terrace: 'gen/terrace-tablecloth.jpg', balcony: 'gen/chair-pads.jpg', kids: 'gen/kids-bedding.jpg', guest: 'gen/hero-guest.jpg' };
  const tile = (href, icon, title, n, i, img) => `<a class="tile" href="${href}" style="--tbg:${PASTEL[i % PASTEL.length]}"><span class="tile__img"><img src="${I + img}" alt="" loading="lazy"></span><span class="tile__body"><span class="ico">${ic(icon)}</span><span class="tile__txt"><b>${title}</b><small>${n} products</small></span></span><span class="tile__go" aria-hidden="true">${ic('right')}</span></a>`;
  const catTiles = () => Object.entries(CATS).map(([k, c], i) => tile('#/collections/' + k, c.icon, c.title, countCat(k), i, TILE_IMG[k])).join('');
  const roomTiles = () => Object.entries(ROOMS).map(([k, r], i) => tile('#/rooms/' + k, r.icon, r.title, countRoom(k), i + 3, ROOM_IMG[k])).join('');

  /* ---------------- mega menu ---------------- */
  $('#mega-products').innerHTML = `<div class="mega__in"><div class="mega__cols">${Object.entries(CATS).map(([k, c]) => `
    <div class="mega__col"><h4><a href="#/collections/${k}"><span class="ico">${ic(c.icon)}</span>${c.title}</a></h4>
    ${c.subs.map(([s, n]) => `<a class="sub" href="#/collections/${k}/${s}">${n}</a>`).join('')}
    <a class="sub" href="#/collections/${k}">View all</a></div>`).join('')}</div>
    <a class="mega__feat" href="#/collections/bedding/satin-sets"><img src="${I}satin-crem-bed.jpg" alt=""><div><b>Cotton Shine satin</b><span>4 colours, single and double</span></div></a></div>`;
  $('#mega-rooms').innerHTML = `<div class="mega__in"><div class="mega__rooms">${roomTiles()}</div>
    <a class="mega__feat" href="#/" data-scroll="bundle"><img src="${I}hero-bath.jpg" alt=""><div><b>Build a hotel bathroom</b><span>Towels and mat in one click</span></div></a></div>`;
  let megaT, megaOpen = null;
  function megaShow(k) {
    clearTimeout(megaT);
    $$('.mega').forEach(m => m.classList.toggle('open', m.id === 'mega-' + k));
    $$('[data-mega]').forEach(b => b.setAttribute('aria-expanded', b.dataset.mega === k));
    $('#scrim').classList.toggle('open', !!k); megaOpen = k;
  }
  function megaClose() { megaShow(null); }
  $$('[data-mega]').forEach(b => {
    b.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(megaT); megaT = setTimeout(() => megaShow(b.dataset.mega), megaOpen ? 0 : 90); });
    b.addEventListener('click', () => megaShow(megaOpen === b.dataset.mega ? null : b.dataset.mega));
  });
  $('#header').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(megaT); megaT = setTimeout(megaClose, 160); } });
  $('#header').addEventListener('pointerenter', () => { if (megaOpen) clearTimeout(megaT); });
  $$('.nav > a').forEach(a => a.addEventListener('pointerenter', () => { clearTimeout(megaT); megaT = setTimeout(megaClose, 90); }));
  $('#scrim').onclick = megaClose;

  /* mobile menu with product / room tabs */
  const mnavList = t => {
    $('#mnavList').innerHTML = t === 'rooms'
      ? Object.entries(ROOMS).map(([k, r]) => `<a href="#/rooms/${k}"><span class="ico">${ic(r.icon)}</span>${r.title}</a>`).join('')
      : Object.entries(CATS).map(([k, c]) => `<a href="#/collections/${k}"><span class="ico">${ic(c.icon)}</span>${c.title}</a>`).join('');
  };
  mnavList('products');
  const placeMnav = seg($('#mnavSeg'), mnavList);
  $('#menuBtn').addEventListener('click', () => requestAnimationFrame(placeMnav));

  /* footer */
  $('#footer').innerHTML = `
    <div><a href="#/" class="logo">ONY<span>TEXTILE</span></a><p class="muted">Home and hotel textiles from Türkiye. Shipped from our warehouse in Bucharest.</p></div>
    <div><h4>Products</h4>${Object.entries(CATS).map(([k, c]) => `<a href="#/collections/${k}">${c.title}</a>`).join('')}</div>
    <div><h4>Rooms</h4>${Object.entries(ROOMS).map(([k, r]) => `<a href="#/rooms/${k}">${r.title}</a>`).join('')}</div>
    <div><h4>Help</h4><a href="#/" data-scroll="delivery">Delivery and payment</a><a href="#/" data-scroll="faq">Returns</a><a href="#/" data-scroll="faq">FAQ</a><a href="#/" data-scroll="b2b">Hotels and wholesale</a></div>
    <div><h4>Legal</h4><a href="#/">Terms and conditions</a><a href="#/">Privacy policy</a><a href="#/">ANPC / SOL</a></div>`;

  /* ---------------- shared parts ---------------- */
  const swatches = p => {
    const sib = P.filter(x => x.group === p.group);
    return sib.length < 2 ? '<div class="dots"></div>' : `<div class="dots" aria-label="${sib.length} colours">${sib.slice(0, 6).map(s => `<span class="dot-sw ${s.id === p.id ? 'on' : ''}" style="${sw(s.color)}" title="${cname(s.color)}"></span>`).join('')}${sib.length > 6 ? `<small>+${sib.length - 6}</small>` : ''}</div>`;
  };
  const card = (p, vi) => { const href = `#/products/${p.id}${vi != null ? '?v=' + vi : ''}`; return `
    <div class="card">
      <a class="card__media ${p.white ? 'card__media--white' : ''}" href="${href}" aria-label="${p.title}">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ''}
        ${(() => { const m0 = vi != null && p.variants[vi].img != null ? p.variants[vi].img : 0; const m1 = p.white ? (m0 ? 0 : 1) : 1; return media(p, m0, p.title).replace('<img', `<img class="${p.white && m0 === 0 ? 'fill' : ''}"`) + (p.imgs && p.imgs[m1] ? media(p, m1).replace('<img', `<img class="${p.white && m1 === 0 ? 'fill' : ''}"`) : ''); })()}
        <button class="card__quick" data-quick="${p.id}" tabindex="-1">${p.variants.length > 1 ? 'Choose size' : 'Add to cart'}</button>
      </a>
      ${swatches(p)}
      <a href="${href}" class="card__title ${p.demo ? 'ph' : ''}">${p.title}</a>
      <div class="card__meta">${p.variants.length > 3 ? p.variants.length + ' sizes' : p.variants.map(v => strip(v.size)).join(' · ')}</div>
      <div class="card__price ph">${vi != null ? lei(p.variants[vi].price) : (p.variants.length > 1 ? 'from ' : '') + lei(minPrice(p))}</div>
    </div>`; };
  const rail = (id, list) => `<div class="rail" id="${id}">${list.map(p => card(p)).join('')}</div>`;
  const railBtns = id => `<div class="head-actions"><button class="rail-btn" data-rail="${id}" data-dir="-1" aria-label="Previous">${ic('left')}</button><button class="rail-btn" data-rail="${id}" data-dir="1" aria-label="Next">${ic('right')}</button></div>`;
  function bindRails() {
    $$('.rail').forEach(r => {
      const btns = $$(`[data-rail="${r.id}"]`);
      const upd = () => { if (!btns.length) return; btns[0].disabled = r.scrollLeft < 4; btns[1].disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 4; };
      r.addEventListener('scroll', upd, { passive: true }); upd();
      btns.forEach(b => b.onclick = () => r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth' }));
    });
  }
  const trust = () => `
    <section class="trust"><div class="wrap">
      <div>${ic('truck')}<span><b>Delivery in ${ph('1–3 working days')}</b>From our Bucharest warehouse</span></div>
      <div>${ic('cash')}<span><b>Cash on delivery</b>Or pay by card online</span></div>
      <div>${ic('ret')}<span><b>14-day returns</b>Unused, in original packaging</span></div>
      <div>${ic('leaf')}<span><b>Cotton from Türkiye</b>Home and hotel quality</span></div>
    </div></section>`;

  /* ---------------- home ---------------- */
  const BUNDLE = [['hotel-white-towel', 0, 2], ['hotel-white-towel', 1, 2], ['hotel-bath-mat', 0, 1]];
  function home() {
    const best = ['cotton-shine-burgundy', 'hotel-white-towel', 'sofa-cover-caramel', 'soft-towel-grey', 'waffle-bathrobe-white', 'cotton-shine-cream', 'colour-towel-set-4', 'waffle-tea-towels-sage', 'cotton-shine-navy', 'hotel-pillow', 'soft-towel-lilac'].map(id => byId[id]);
    const outdoor = P.filter(p => p.rooms.includes('terrace') || p.rooms.includes('balcony'));
    const colours = [...new Set(P.map(p => p.color))].filter(c => c !== 'mixed').sort((a, b) => P.filter(p => p.color === b).length - P.filter(p => p.color === a).length).slice(0, 10);
    return `
    <section class="hz" id="hz" aria-label="ONY textiles in the home">
      <div class="hz__stage"><div class="hz__slides" id="hzSlides"></div><div class="hz__shade" aria-hidden="true"></div><ul class="hz__nav" id="hzNav" aria-label="Rooms"></ul></div>
      <div class="hz__copy">
        <p class="hz__eyebrow">Home and hotel textiles · Bucharest warehouse</p>
        <h1 class="hz__title"><span>Cotton for every room,</span> <em>hotel quality at home</em></h1>
        <p class="hz__lead">Satin bedding, hotel-grade towels and stretch sofa covers. Delivered across Romania, pay the courier when it arrives.</p>
        <div class="hz__cta"><a class="hz__btn" href="#/collections/bedding">Shop the collection</a><a class="hz__link" href="#/" data-scroll="finder">Find by room →</a></div>
      </div>
    </section>

    <section class="finder" id="finder"><div class="wrap">
      <div class="finder__head"><div><span class="eyebrow">Start here</span><h2>Let's find what you need</h2></div>
        <div class="seg" id="finderSeg" role="tablist" aria-label="Browse by"><span class="seg__thumb"></span>
          <button role="tab" aria-selected="true" data-tab="products">What do you need?</button>
          <button role="tab" aria-selected="false" data-tab="rooms">For which room?</button></div></div>
      <div class="tiles" id="finderTiles" style="--cols:5">${catTiles()}</div>
    </div></section>

    ${trust()}

    <section class="section section--alt"><div class="wrap">
      <div class="section__head"><div><span class="eyebrow">Most loved</span><h2>Bestsellers</h2></div>${railBtns('railBest')}</div>
      ${rail('railBest', best)}
    </div></section>

    <section class="section"><div class="wrap story">
      <div class="story__media"><img src="${I}satin-crem-bed.jpg" alt="Cotton Shine cream bedding"><img src="${I}satin-crem-macro.jpg" alt="Satin stripe close-up"></div>
      <div class="story__copy">
        <span class="eyebrow">Cotton Shine collection</span>
        <h2>Satin that feels cool and smooth</h2>
        <p class="muted">Satin-weave cotton with a woven stripe. It has a soft sheen, breathes well and comes boxed, so it works as a gift too.</p>
        <ul class="ticks"><li>100% cotton satin, made in Türkiye</li><li>Single and double sets with the duvet cover, sheet and pillowcases</li><li>Four colours that pair with white and natural interiors</li></ul>
        <div class="swatch-row">${P.filter(p => p.group === 'cotton-shine').map(p => `<a href="#/products/${p.id}"><i style="${sw(p.color)}"></i>${cname(p.color)}</a>`).join('')}</div>
      </div>
    </div></section>

    <section class="section section--tight" id="bundle"><div class="wrap">
      <div class="bundle">
        <div class="bundle__img"><img src="${I}white-bath.jpg" alt="Hotel white towels in a bathroom" loading="lazy"></div>
        <div class="bundle__body">
          <span class="eyebrow">Complete the room</span>
          <h2>Build a hotel bathroom</h2>
          <p class="muted">Pick the quantities, we add everything to your cart in one go.</p>
          <div class="bundle__list" id="bundleList">${BUNDLE.map(([id, vi, q], i) => { const p = byId[id], v = p.variants[vi]; return `
            <div class="bline"><img src="${I + p.imgs[0][0]}" alt=""><div><b>${p.short}</b><small>${v.size} · <span class="ph">${lei(v.price)}</span></small></div>
            <div class="qty"><button data-bq="${i}|-1" aria-label="Less">−</button><span id="bq${i}">${q}</span><button data-bq="${i}|1" aria-label="More">+</button></div>
            <span class="price ph" id="bp${i}">${lei(v.price * q)}</span></div>`; }).join('')}</div>
          <div class="bundle__total"><span>Set total</span><b class="ph" id="bTotal"></b></div>
          <button class="btn btn--block" id="bAdd">Add the set to cart</button>
        </div>
      </div>
    </div></section>

    <section class="section section--alt"><div class="wrap">
      <div class="section__head"><div><span class="eyebrow">Sofa covers</span><h2>A new look for the sofa you already have</h2><p>Stretch covers with an embossed square texture. 13 colours for 3-seat, 2-seat and corner sofas and armchairs.</p></div>${railBtns('railCovers')}</div>
      <div class="subnav" style="margin-bottom:1.5rem">${CATS['sofa-covers'].subs.map(([k, n]) => `<a href="#/collections/sofa-covers/${k}">${n}</a>`).join('')}</div>
      ${rail('railCovers', P.filter(p => p.group === 'sofa-cover'))}
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section__head"><div><span class="eyebrow">Shop by colour</span><h2>Start with a colour you love</h2></div>${railBtns('railColour')}</div>
      <div class="swatch-row" id="colourRow" style="margin-bottom:1.5rem">${colours.map((c, i) => `<button aria-pressed="${i === 0}" data-colour="${c}"><i style="${sw(c)}"></i>${cname(c)}</button>`).join('')}</div>
      <div class="rail" id="railColour"></div>
    </div></section>

    <section class="band section"><div class="wrap">
      <div class="band__copy"><span class="eyebrow">Hotel collection</span><h2>The white towels hotels order from us</h2>
        <p class="muted">Thick white terry with a clean border, made to last through frequent washing. Choose a size or build a full bathroom set with the mat.</p>
        <div class="sizes"><span><b>50 × 90</b>Hand and face</span><span><b>70 × 140</b>Bath</span><span><b>Bath mat</b>Embossed</span></div>
        <a class="btn" href="#/products/hotel-white-towel">Shop hotel white</a></div>
      <img src="${I}white-closeup.jpg" alt="White towel and bath mat close-up" loading="lazy">
    </div></section>

    <section class="section section--alt"><div class="wrap">
      <div class="section__head"><div><span class="eyebrow">Outdoor season</span><h2>Terrace, balcony and garden</h2><p>Water-repellent cushions, tablecloths and quick-dry peshtemal towels.</p></div>${railBtns('railOut')}</div>
      ${rail('railOut', outdoor)}
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section__head"><div><span class="eyebrow">Fabric guide</span><h2>Know what you're buying</h2></div></div>
      <div class="fabrics">
        <article class="fabric"><div class="fabric__img"><img src="${I}satin-bordo-macro.jpg" alt="Satin weave" loading="lazy"></div><div class="fabric__body"><h3>Cotton satin</h3><p>A tight weave with a soft sheen. Feels cool and smooth, ideal for bedding.</p><dl><dt>Feel</dt><dd>Smooth, cool</dd><dt>Best for</dt><dd>Bedding sets</dd><dt>Care</dt><dd>40 °C, inside out</dd></dl><a class="link" href="#/collections/bedding">Shop satin</a></div></article>
        <article class="fabric"><div class="fabric__img"><img src="${I}towel-gri-macro.jpg" alt="Cotton terry" loading="lazy"></div><div class="fabric__body"><h3>Cotton terry</h3><p>Looped pile that soaks up water. Denser terry means a heavier, softer towel.</p><dl><dt>Feel</dt><dd>Plush, absorbent</dd><dt>Best for</dt><dd>Towels, bath mats</dd><dt>Care</dt><dd>40–60 °C</dd></dl><a class="link" href="#/collections/towels">Shop towels</a></div></article>
        <article class="fabric"><div class="fabric__img"><img src="${I}gen/tea-sage.jpg" alt="Cotton waffle tea towels" loading="lazy"></div><div class="fabric__body"><h3>Cotton waffle</h3><p>A light honeycomb weave that dries fast and does not leave lint on glass.</p><dl><dt>Feel</dt><dd>Light, textured</dd><dt>Best for</dt><dd>Tea towels, robes, throws</dd><dt>Care</dt><dd>40 °C</dd></dl><a class="link" href="#/collections/kitchen">Shop kitchen</a></div></article>
      </div>
    </div></section>

    <section class="section section--tight" id="delivery"><div class="wrap">
      <div class="section__head"><div><span class="eyebrow">Delivery and payment</span><h2>Order today, pay when it arrives</h2></div></div>
      <div class="steps">
        <div class="step"><div class="step__n">01</div><h3>Choose size and colour</h3><p>Every product page shows what is in the set, the fabric and close-up photos.</p></div>
        <div class="step"><div class="step__n">02</div><h3>Pay your way</h3><p>Card online or cash on delivery to the courier.</p></div>
        <div class="step"><div class="step__n">03</div><h3>Delivered from Bucharest</h3><p>Courier delivery across Romania in ${ph('1–3 working days')}. Free from ${ph('250 lei')}.</p></div>
      </div>
    </div></section>

    <section class="section section--tight" id="b2b"><div class="wrap"><div class="b2b">
      <div><span class="eyebrow" style="color:inherit;opacity:.6">Hotels, guesthouses, Airbnb</span><h2>Furnishing a hotel or rental?</h2>
        <p>We supply hotel textiles from our Bucharest warehouse. Ask for volume pricing on towels, bedding and bath mats.</p>
        <button class="btn btn--light" data-toast="Concept: opens a short quote request form">Request a wholesale quote</button></div>
      <ul><li>${ic('check')}Volume pricing for hotels and rentals</li><li>${ic('check')}Stock in Bucharest, fast restocks</li><li>${ic('check')}Invoice for companies</li></ul>
    </div></div></section>

    <section class="section section--tight" id="faq"><div class="wrap faq-wrap">
      <div><span class="eyebrow">Questions</span><h2 style="font-size:clamp(2.125rem,3.4vw,3.25rem)">Good to know</h2></div>
      <div>${faq()}</div>
    </div></section>

    <section class="section section--tight"><div class="wrap"><div class="news">
      <div><h2>New colours and restocks, first</h2><p>One short email when something new arrives. No spam.</p></div>
      <form id="newsForm" novalidate><input type="email" placeholder="name@email.ro" aria-label="Email" required><button class="btn" type="submit">Subscribe</button></form>
    </div></div></section>`;
  }
  const faq = () => [
    ['Can I pay cash on delivery?', 'Yes. Choose cash on delivery at checkout and pay the courier when the parcel arrives. You can also pay by card online.'],
    ['How long does delivery take?', `We ship from our Bucharest warehouse. Delivery across Romania usually takes ${ph('1–3 working days')}.`],
    ['What is in a double bedding set?', 'A duvet cover, a flat sheet and two pillowcases. Exact sizes are listed on each product page under "What\'s in the set".'],
    ['Can I return an item?', 'You have 14 days to return unused items in their original packaging.'],
    ['Do you sell to hotels and businesses?', 'Yes. For hotel and wholesale orders, request a quote and we will send volume pricing.']
  ].map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('');

  /* hero "living frame", adapted from the Hearthwood banner: room scenes, a buy point on the product, room bar */
  const HZ = [
    ['Bathroom', 'gen/hero-bathroom.jpg', 1536, 1024, .76, .3, '70% 40%', 'hotel-white-towel', 'cover'],
    ['Bedroom', 'gen/hero-bedroom.jpg', 1536, 1024, .72, .58, '70% 50%', 'cotton-shine-cream', 'cover'],
    ['Guest room', 'gen/hero-guest.jpg', 1536, 1024, .78, .4, '65% 55%', 'hotel-pillow', 'cover'],
    ['Towels', 'gen/hero-towels.jpg', 1536, 1024, .8, .42, '70% 50%', 'soft-towel-grey', 'cover'],
    ['Living room', 'gen/hero-living.jpg', 1536, 1024, .82, .4, '70% 50%', 'sofa-cover-emerald', 'cover']
  ];
  function bindHero() {
    const root = $('#hz'), slides = $('#hzSlides'), nav = $('#hzNav');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    slides.innerHTML = HZ.map((s, i) => { const p = byId[s[7]]; return `<div class="hz__slide ${i ? '' : 'is-on'} ${s[8] === 'contain' ? 'is-contain' : ''}" aria-hidden="${i ? 'true' : 'false'}"><div class="hz__layer" style="--ox:${s[6].split(' ')[0]};--oy:${s[6].split(' ')[1]}">
      <img class="hz__img" src="${I + s[1]}" alt="${p.title}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <a class="hz__spot" href="#/products/${p.id}" ${i ? 'tabindex="-1"' : ''}><span class="hz__dot" aria-hidden="true"></span><span class="hz__card"><b>${p.short}</b><span><span class="ph">from ${lei(minPrice(p))}</span><em>View →</em></span></span></a></div></div>`; }).join('');
    nav.innerHTML = HZ.map((s, i) => `<li><button type="button" ${i ? '' : 'aria-current="true"'}>${s[0]}<i></i></button></li>`).join('');
    const els = slides.children, btns = $$('button', nav); let cur = 0, timer = null, holdT = null, hover = false;
    const place = () => [...els].forEach((el, i) => {
      const img = $('.hz__img', el), s = HZ[i], L = img.offsetLeft, W = img.clientWidth, H = el.clientHeight;
      const k = s[8] === 'contain' ? Math.min(W / s[2], H / s[3]) : Math.max(W / s[2], H / s[3]);
      const dw = s[2] * k, dh = s[3] * k, spot = $('.hz__spot', el), x = L + (W - dw) / 2 + s[4] * dw;
      spot.style.left = x + 'px'; spot.style.top = Math.max(96, Math.min(H - 130, (H - dh) / 2 + s[5] * dh)) + 'px';
      spot.classList.toggle('is-left', x + 260 > el.clientWidth);
    });
    const go = i => {
      cur = (i + HZ.length) % HZ.length;
      [...els].forEach((el, k) => { el.classList.toggle('is-on', k === cur); el.setAttribute('aria-hidden', k !== cur); $('.hz__spot', el).tabIndex = k === cur ? 0 : -1; if (k === cur) { const l = el.firstElementChild; l.style.animation = 'none'; void l.offsetWidth; l.style.animation = ''; } });
      btns.forEach((b, k) => { if (k === cur) { b.setAttribute('aria-current', 'true'); const bar = $('i', b); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; } else b.removeAttribute('aria-current'); });
    };
    const play = () => { clearInterval(timer); if (!reduce && root.isConnected) timer = setInterval(() => root.isConnected ? go(cur + 1) : clearInterval(timer), 6500); };
    const hold = () => { clearInterval(timer); clearTimeout(holdT); root.classList.add('is-paused'); holdT = setTimeout(() => { holdT = null; if (!hover) { root.classList.remove('is-paused'); play(); } }, 20000); };
    btns.forEach((b, k) => b.addEventListener('click', () => { go(k); hold(); }));
    root.addEventListener('mouseenter', () => { hover = true; clearInterval(timer); root.classList.add('is-paused'); });
    root.addEventListener('mouseleave', () => { hover = false; if (!holdT) { root.classList.remove('is-paused'); play(); } });
    /* swipe: frame follows the finger, decision by distance + projected velocity */
    let drag = null, moved = false;
    const EASE = 'cubic-bezier(.2,.9,.25,1)';
    const setX = (el, x, t) => { el.style.transition = t ? `transform ${t} ${EASE},opacity 1.2s cubic-bezier(.16,1,.3,1)` : 'none'; el.style.transform = x ? `translateX(${x}px)` : ''; };
    slides.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || reduce) return; drag = { x: e.clientX, y: e.clientY, dx: 0, on: false, hist: [[e.timeStamp, e.clientX]], el: els[cur] }; moved = false; });
    slides.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } if (Math.abs(dx) < 10) return; drag.on = moved = true; hold(); try { slides.setPointerCapture(e.pointerId); } catch (err) {} }
      drag.dx = dx * .85; drag.hist.push([e.timeStamp, e.clientX]); if (drag.hist.length > 5) drag.hist.shift(); setX(drag.el, drag.dx);
    });
    const release = () => {
      if (!drag) return; const d = drag; drag = null; if (!d.on) return;
      const a = d.hist[0], b = d.hist[d.hist.length - 1], v = (b[1] - a[1]) / Math.max(1, b[0] - a[0]);
      const pr = d.dx + v * 99, W = slides.clientWidth, dir = pr < 0 ? 1 : -1;
      if (Math.abs(pr) > W * .25) { const old = d.el; setX(old, -dir * W * .3, '.45s'); go(cur + dir); const nw = els[cur]; setX(nw, dir * W * .3); void nw.offsetWidth; setX(nw, 0, '.6s'); setTimeout(() => { setX(old, 0); old.style.transition = ''; nw.style.transition = ''; }, 1250); }
      else setX(d.el, 0, '.4s');
    };
    slides.addEventListener('pointerup', release); slides.addEventListener('pointercancel', release);
    slides.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    addEventListener('resize', place); $$('.hz__img', slides).forEach(im => im.complete ? place() : im.addEventListener('load', place));
    place(); play();
  }

  function bindHome() {
    bindHero();
    seg($('#finderSeg'), t => { const el = $('#finderTiles'); el.innerHTML = t === 'rooms' ? roomTiles() : catTiles(); el.style.setProperty('--cols', t === 'rooms' ? 4 : 5); el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); });
    const qty = BUNDLE.map(b => b[2]);
    const upd = () => {
      let total = 0;
      BUNDLE.forEach(([id, vi], i) => { const v = byId[id].variants[vi]; total += v.price * qty[i]; $('#bq' + i).textContent = qty[i]; $('#bp' + i).textContent = lei(v.price * qty[i]); });
      $('#bTotal').textContent = lei(total); $('#bAdd').disabled = !total;
    };
    $$('[data-bq]').forEach(b => b.onclick = () => { const [i, d] = b.dataset.bq.split('|').map(Number); qty[i] = Math.max(0, Math.min(9, qty[i] + d)); upd(); });
    $('#bAdd').onclick = () => { BUNDLE.forEach(([id, vi], i) => qty[i] && addToCart(byId[id], byId[id].variants[vi], qty[i], true)); renderCart(); open('cart'); };
    upd();
    const showColour = c => { $('#railColour').innerHTML = P.filter(p => p.color === c).map(p => card(p)).join(''); $('#railColour').scrollLeft = 0; bindQuick(); bindRails(); };
    $$('#colourRow button').forEach(b => b.onclick = () => { $$('#colourRow button').forEach(x => x.setAttribute('aria-pressed', x === b)); showColour(b.dataset.colour); });
    showColour($('#colourRow button').dataset.colour);
    $('#newsForm').onsubmit = e => { e.preventDefault(); const i = $('#newsForm input'); if (!i.checkValidity() || !i.value) { i.focus(); toast('Enter a valid email address'); return; } toast('Concept: subscription would be saved to Shopify customers'); i.value = ''; };
    bindRails();
  }

  /* ---------------- listing: category or room ---------------- */
  const state = { color: new Set(), size: new Set(), type: new Set(), sort: 'featured' };
  function listing(kind, key, sub) {
    const isRoom = kind === 'rooms';
    const c = isRoom ? ROOMS[key] : CATS[key]; if (!c) return notFound();
    const all = isRoom ? P.filter(p => p.rooms.includes(key)) : P.filter(p => inCat(p, key, c.subSize ? '' : sub));
    const colors = [...new Set(all.map(p => p.color))];
    const sizes = [...new Set(all.flatMap(p => p.variants.map(v => strip(v.size))))];
    const types = [...new Set(all.map(p => p.type))];
    const subName = sub && (c.subs || []).find(s => s[0] === sub);
    const hasDemo = all.some(p => p.demo);
    const heroImg = isRoom ? `<img src="${I + ROOM_IMG[key]}" alt="">` : catArt(c);
    return `
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span>${isRoom ? '<span>Rooms</span><span>/</span>' : ''}${subName ? `<a href="#/${kind}/${key}">${c.title}</a><span>/</span><span>${subName[1]}</span>` : `<span>${c.title}</span>`}</nav>
      <div class="chero"><div><h1>${subName ? subName[1] : c.title}</h1><p>${c.lead}</p></div><div class="chero__img">${heroImg}</div></div>
      ${hasDemo ? '<div class="ph-note">Demo category for the concept: products, sizes, prices and visuals are placeholders until ONY confirms the assortment.</div>' : ''}
      <div class="subnav">${isRoom
        ? Object.entries(ROOMS).map(([k, r]) => `<a href="#/rooms/${k}" class="${k === key ? 'on' : ''}">${r.title}</a>`).join('')
        : `<a href="#/collections/${key}" class="${!sub ? 'on' : ''}">All</a>` + c.subs.map(([s, n]) => `<a href="#/collections/${key}/${s}" class="${s === sub ? 'on' : ''}">${n}</a>`).join('')}</div>
      <div class="clayout">
        <div class="fbackdrop" id="fback"></div>
        <aside class="filters" id="filters" aria-label="Filters">
          <div class="grabber" aria-hidden="true"></div>
          <div class="fdrawer-head"><h3>Filter</h3><button class="icon-btn" id="fclose" aria-label="Close filters">${ic('close')}</button></div>
          ${isRoom && types.length > 1 ? `<div class="fgroup"><h4>Product type</h4><div class="fgroup__body">${types.map(t => `<label class="fcheck"><input type="checkbox" data-ft="${t}">${t}<span class="n" data-tn="${t}"></span></label>`).join('')}</div></div>` : ''}
          <div class="fgroup"><h4>Colour</h4><div class="fcolors">${colors.map(k => `<button class="fcolor" data-fc="${k}" aria-pressed="false"><i style="${sw(k)}"></i>${cname(k)}</button>`).join('')}</div></div>
          <div class="fgroup"><h4>Size</h4><div class="fgroup__body">${sizes.map(s => `<label class="fcheck"><input type="checkbox" data-fs="${s}">${s}<span class="n" data-fn="${s}"></span></label>`).join('')}</div></div>
          <div class="fgroup"><h4>Availability</h4><div class="fgroup__body"><label class="fcheck"><input type="checkbox" checked disabled>In stock<span class="n">${all.length}</span></label></div></div>
          <div class="fdrawer-foot"><button class="btn btn--ghost" id="fclear">Clear</button><button class="btn" id="fapply">Show results</button></div>
        </aside>
        <div>
          <div class="toolbar">
            <button class="btn btn--ghost only-m" id="fopen" style="height:2.5rem;padding:0 1rem"><svg viewBox="0 0 24 24" style="width:1.125rem" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>Filter</button>
            <span class="count-d muted" id="count" aria-live="polite"></span>
            <select id="sort" aria-label="Sort"><option value="featured">Featured</option><option value="asc">Price, low to high</option><option value="desc">Price, high to low</option></select>
          </div>
          <div class="chips" id="chips"></div>
          <div class="grid" id="cgrid"></div>
        </div>
      </div>
    </div>`;
  }
  let closeFilters = () => {};
  function bindListing(kind, key, sub) {
    const C = kind === 'rooms' ? null : CATS[key];
    const all = kind === 'rooms' ? P.filter(p => p.rooms.includes(key)) : P.filter(p => inCat(p, key, C.subSize ? '' : sub));
    ['color', 'size', 'type'].forEach(k => state[k].clear()); state.sort = 'featured';
    if (C && C.subSize && sub && C.subSize[sub]) { state.size.add(C.subSize[sub]); const i = $(`[data-fs="${C.subSize[sub]}"]`); if (i) i.checked = true; }
    const match = (p, ig) => (ig === 'color' || !state.color.size || state.color.has(p.color)) &&
      (ig === 'size' || !state.size.size || p.variants.some(v => state.size.has(strip(v.size)))) &&
      (ig === 'type' || !state.type.size || state.type.has(p.type));
    const oneSize = p => { if (state.size.size !== 1) return null; const i = p.variants.findIndex(v => state.size.has(strip(v.size))); return i < 0 ? null : i; };
    const draw = () => {
      let list = all.filter(p => match(p));
      if (state.sort === 'asc') list.sort((a, b) => minPrice(a) - minPrice(b));
      if (state.sort === 'desc') list.sort((a, b) => minPrice(b) - minPrice(a));
      $('#cgrid').innerHTML = list.map(p => card(p, oneSize(p))).join('') || '<div class="empty">No products match these filters. <button class="link" id="fclear2">Clear filters</button></div>';
      const n = `${list.length} product${list.length === 1 ? '' : 's'}`;
      $('#count').textContent = n; $('#fapply').textContent = `Show ${n}`;
      $$('.fcolor').forEach(b => { const on = state.color.has(b.dataset.fc); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.classList.toggle('dis', !all.some(p => p.color === b.dataset.fc && match(p, 'color'))); });
      $$('[data-fn]').forEach(x => x.textContent = all.filter(p => match(p, 'size') && p.variants.some(v => strip(v.size) === x.dataset.fn)).length);
      $$('[data-tn]').forEach(x => x.textContent = all.filter(p => match(p, 'type') && p.type === x.dataset.tn).length);
      $('#chips').innerHTML = [...[...state.type].map(v => ['type', v, v]), ...[...state.color].map(c => ['color', c, cname(c)]), ...[...state.size].map(s => ['size', s, s])]
        .map(([t, v, l]) => `<span class="chip">${l}<button data-rm="${t}|${v}" aria-label="Remove ${l}">×</button></span>`).join('');
      const c2 = $('#fclear2'); if (c2) c2.onclick = clear;
      bindQuick();
    };
    const clear = () => { ['color', 'size', 'type'].forEach(k => state[k].clear()); $$('[data-fs],[data-ft]').forEach(i => i.checked = false); draw(); };
    $$('.fcolor').forEach(b => b.onclick = () => { const k = b.dataset.fc; state.color.has(k) ? state.color.delete(k) : state.color.add(k); draw(); });
    $$('[data-fs]').forEach(i => i.onchange = () => { i.checked ? state.size.add(i.dataset.fs) : state.size.delete(i.dataset.fs); draw(); });
    $$('[data-ft]').forEach(i => i.onchange = () => { i.checked ? state.type.add(i.dataset.ft) : state.type.delete(i.dataset.ft); draw(); });
    $('#chips').onclick = e => { const b = e.target.closest('[data-rm]'); if (!b) return; const [t, v] = b.dataset.rm.split('|'); state[t].delete(v); $$(`[data-fs="${v}"],[data-ft="${v}"]`).forEach(i => i.checked = false); draw(); };
    $('#sort').onchange = e => { state.sort = e.target.value; draw(); };
    const sheet = $('#filters'), back = $('#fback');
    const openF = () => { sheet.style.transform = ''; sheet.classList.add('open'); back.classList.add('open'); };
    closeFilters = () => { if (!sheet.isConnected) return; sheet.style.transform = ''; sheet.classList.remove('open'); back.classList.remove('open'); };
    $('#fopen').onclick = openF; $('#fclose').onclick = closeFilters; back.onclick = closeFilters; $('#fapply').onclick = closeFilters; $('#fclear').onclick = clear;
    dragSheet(sheet, [$('.grabber', sheet), $('.fdrawer-head', sheet)], closeFilters);
    draw();
  }

  /* bottom sheet: 1:1 drag, rubber-band upwards, momentum projection decides close/stay */
  const project = (v, d = .998) => (v / 1000) * d / (1 - d);
  const rubber = (x, dim, c = .55) => (x * dim * c) / (dim + c * Math.abs(x));
  function dragSheet(sheet, handles, onClose) {
    handles.forEach(h => h.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      if (getComputedStyle(sheet).position !== 'fixed') return;
      h.setPointerCapture(e.pointerId);
      const y0 = e.clientY, H = sheet.offsetHeight; let hist = [[y0, e.timeStamp]], dy = 0;
      sheet.classList.add('dragging');
      const move = ev => { dy = ev.clientY - y0; hist.push([ev.clientY, ev.timeStamp]); if (hist.length > 5) hist.shift(); sheet.style.transform = `translateY(${dy < 0 ? rubber(dy, H) : dy}px)`; };
      const up = () => {
        h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
        sheet.classList.remove('dragging');
        const [a, b] = [hist[0], hist[hist.length - 1]]; const v = b[1] > a[1] ? (b[0] - a[0]) / (b[1] - a[1]) * 1000 : 0;
        if (dy + project(v) > H * .4) onClose(); else sheet.style.transform = '';
      };
      h.addEventListener('pointermove', move); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
    }));
  }

  /* ---------------- product page ---------------- */
  let cur = null;
  function product(id) {
    const p = byId[id]; if (!p) return notFound();
    const vq = +(new URLSearchParams(location.hash.split('?')[1] || '').get('v'));
    cur = { p, v: p.variants[vq >= 0 && vq < p.variants.length ? vq : 0], qty: 1 };
    const ck = catOf(p), cat = CATS[ck];
    const sib = P.filter(x => x.group === p.group);
    const others = P.filter(x => x.group !== p.group);
    const related = [...new Set([...others.filter(x => catOf(x) === ck), ...others.filter(x => x.rooms[0] === p.rooms[0])])].slice(0, 8);
    const gal = p.imgs || [[null, 'Photo coming soon']];
    const m = i => p.imgs ? `<img src="${I + p.imgs[i][0]}" alt="${p.imgs[i][1]}">` : art(p);
    return `
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/collections/${ck}">${cat.title}</a><span>/</span><span>${p.short}</span></nav>
      ${p.demo ? '<div class="ph-note">Demo product for the concept: title, sizes, price and visual are placeholders.</div>' : ''}
      <div class="pdp">
        <div>
          <div class="gallery">
            <div class="thumbs">${gal.map((g, i) => `<button data-img="${i}" class="${i ? '' : 'on'}" aria-label="Show ${g[1]}">${m(i)}</button>`).join('')}</div>
            <div class="main-img ${p.white ? 'main-img--white' : ''}" id="mainImg">${m(0)}<span class="main-img__cap" id="cap">${gal[0][1]}</span></div>
          </div>
          <div class="slider"><div class="slider__track" id="track">${gal.map((g, i) => `<div>${m(i)}</div>`).join('')}</div>
            <div class="slider__dots" id="sdots">${gal.map((g, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
        </div>
        <div class="pinfo">
          <span class="eyebrow">${p.type}</span>
          <h1 class="${p.demo ? 'ph' : ''}">${p.title}</h1>
          <div class="pprice"><b class="ph" id="price"></b><small>VAT included</small></div>
          <div class="pmeta"><span class="stock">In stock in Bucharest</span><span>${ic('truck')}Delivery ${ph('1–3 days')}</span><span>${ic('cash')}Cash on delivery</span></div>
          <div class="facts">${p.facts.map(f => `<span>${f}</span>`).join('')}</div>
          ${sib.length > 1 ? `<div class="opt"><div class="opt__head"><span>Colour: <b>${cname(p.color)}</b></span></div>
            <div class="colors">${sib.map(s => `<a href="#/products/${s.id}" class="${s.id === p.id ? 'on' : ''}" style="${sw(s.color)}" title="${cname(s.color)}" aria-label="${cname(s.color)}"></a>`).join('')}</div></div>` : ''}
          <div class="opt"><div class="opt__head"><span>Size: <b id="sizeName"></b></span>${p.variants.length > 1 ? '<button id="sizeGuide">Size guide</button>' : ''}</div>
            <div class="pills" role="radiogroup" aria-label="Size">${p.variants.map((v, i) => `<button class="pill" role="radio" data-v="${i}"><b>${v.size}</b><span>${v.note} · <span class="ph">${lei(v.price)}</span></span></button>`).join('')}</div></div>
          <div class="incl"><h3>What's in the set <span>For the selected size</span></h3><ul id="incl"></ul></div>
          <div class="cod">${ic('cash')}<span><b>Pay the courier <span class="ph" id="codSum"></span> at your door</b>Cash on delivery across Romania. Card online also available.</span></div>
          <div class="buy"><div class="qty"><button data-q="-1" aria-label="Less">−</button><span id="qty" aria-live="polite">1</span><button data-q="1" aria-label="More">+</button></div>
            <button class="btn" id="add">Add to cart · <span id="addPrice"></span></button></div>
          <div class="assure">
            <div>${ic('truck')}<span><b>Delivery in ${ph('1–3 working days')}</b>Courier across Romania. Free from ${ph('250 lei')}, otherwise ${ph('19 lei')}.</span></div>
            <div>${ic('cash')}<span><b>Cash on delivery available</b>Pay the courier on arrival, or by card online.</span></div>
            <div>${ic('ret')}<span><b>14-day returns</b>Unused, in the original packaging.</span></div>
          </div>
          ${p.group === 'hotel-white' || p.group === 'bath-mat' ? `<a class="b2b-note" href="#/" data-scroll="b2b">${ic('key')}<span><b>Buying for a hotel or rental?</b> Get volume pricing from ${ph('20+ pieces')}</span>${ic('right')}</a>` : ''}
          <details open><summary>Description</summary><div><p>${p.desc}</p></div></details>
          <details><summary>Fabric and care</summary><div><table class="table">${p.fabric.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}<tr><th>Care</th><td>${p.care}</td></tr></table></div></details>
          <details id="sgDetails"><summary>Size guide</summary><div>${sizeGuide(p)}</div></details>
          <details><summary>Delivery and returns</summary><div><p>Shipped from our warehouse in Bucharest by courier. Cash on delivery or card payment. Returns within 14 days for unused items in original packaging.</p></div></details>
        </div>
      </div>
      <section class="related"><div class="section__head"><div><span class="eyebrow">Same room</span><h2>Complete the look</h2></div>${railBtns('railRel')}</div>${rail('railRel', related)}</section>
    </div>
    <div class="sticky-buy" id="sticky"><div><span>${p.short}</span><b class="ph" id="stPrice"></b></div><button class="btn" id="stAdd">Add to cart</button></div>`;
  }
  const sizeGuide = p => p.group === 'cotton-shine'
    ? `<table class="table"><tr><th></th><th>Single</th><th>Double</th></tr>
       <tr><td>Duvet cover</td><td class="ph">160 × 220</td><td class="ph">200 × 220</td></tr>
       <tr><td>Flat sheet</td><td class="ph">180 × 240</td><td class="ph">240 × 260</td></tr>
       <tr><td>Pillowcases</td><td class="ph">1 × 50 × 70</td><td class="ph">2 × 50 × 70</td></tr>
       <tr><td>Fits mattress</td><td class="ph">up to 100 × 200</td><td class="ph">up to 160 × 200</td></tr></table><p style="margin-top:.625rem">Sizes in cm.</p>`
    : `<table class="table"><tr><th>Size</th><th>Use</th></tr>${p.variants.map(v => `<tr><td>${v.size}</td><td>${v.note}</td></tr>`).join('')}</table>`;

  function bindProduct() {
    const { p } = cur;
    const setImg = i => { if (!p.imgs) return; $('#mainImg img').src = I + p.imgs[i][0]; $('#mainImg img').alt = p.imgs[i][1]; $('#cap').textContent = p.imgs[i][1]; $$('.thumbs button').forEach((b, j) => b.classList.toggle('on', i === j)); $('#mainImg').classList.remove('zoom'); const tr = $('#track'); if (tr && tr.clientWidth) tr.scrollTo({ left: tr.clientWidth * i, behavior: 'smooth' }); };
    const upd = (fromVariant) => {
      const v = cur.v;
      if (fromVariant && v.img != null) setImg(v.img);
      $$('.colors a').forEach(x => x.href = x.getAttribute('href').split('?')[0] + '?v=' + p.variants.indexOf(v));
      $$('.pill').forEach((b, i) => { const on = p.variants[i] === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
      $('#sizeName').innerHTML = v.size;
      $('#price').textContent = lei(v.price);
      $('#addPrice').textContent = lei(v.price * cur.qty);
      $('#codSum').textContent = lei(v.price * cur.qty);
      $('#stPrice').textContent = lei(v.price) + ' · ' + strip(v.size);
      $('#qty').textContent = cur.qty;
      $('#incl').innerHTML = p.incl(v).map(r => `<li><span>${r[0]}</span><span class="${p.inclPh ? 'ph' : ''}">${r[1]}</span></li>`).join('');
    };
    $$('.pill').forEach(b => b.addEventListener('pointerdown', () => { cur.v = p.variants[+b.dataset.v]; upd(true); }));
    $$('.pill').forEach(b => b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { cur.v = p.variants[+b.dataset.v]; upd(true); } }));
    $$('[data-q]').forEach(b => b.onclick = () => { cur.qty = Math.max(1, cur.qty + +b.dataset.q); upd(); });
    if (p.imgs) {
      $$('[data-img]').forEach(b => b.addEventListener('pointerdown', () => setImg(+b.dataset.img)));
      $('#mainImg').onclick = () => $('#mainImg').classList.toggle('zoom');
      $('#mainImg').onmousemove = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.querySelector('img').style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
    }
    const tr = $('#track');
    tr.onscroll = () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); $$('#sdots i').forEach((d, j) => d.classList.toggle('on', i === j)); };
    const addIt = () => addToCart(p, cur.v, cur.qty);
    $('#add').onclick = addIt; $('#stAdd').onclick = addIt;
    const sg = $('#sizeGuide'); if (sg) sg.onclick = () => { const d = $('#sgDetails'); d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    const st = $('#sticky');
    const addBtn = $('#add');
    const stick = () => { if (!addBtn.isConnected) return removeEventListener('scroll', stick); const on = addBtn.getBoundingClientRect().bottom < 0; st.classList.toggle('show', on); document.body.classList.toggle('has-sticky', on); };
    addEventListener('scroll', stick, { passive: true });
    upd(true); bindQuick(); bindRails();
  }

  function notFound() { return `<div class="wrap section"><h1>Page not found</h1><p><a class="link" href="#/">Back to home</a></p></div>`; }

  /* ---------------- cart ---------------- */
  let cart = [];
  try { cart = JSON.parse(sessionStorage.getItem('ony-cart') || '[]').filter(l => byId[l.id]); } catch (e) {}
  const FREE = 250;
  const saveCart = (bump) => {
    try { sessionStorage.setItem('ony-cart', JSON.stringify(cart)); } catch (e) {}
    const c = $('#cartCount'); c.textContent = cart.reduce((a, l) => a + l.qty, 0);
    if (bump) { c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 220); }
  };
  function addToCart(p, v, qty, silent) {
    const k = p.id + '|' + strip(v.size);
    const ex = cart.find(l => l.k === k);
    ex ? ex.qty += qty : cart.push({ k, id: p.id, size: strip(v.size), price: v.price, qty });
    saveCart(true);
    if (!silent) { renderCart(); open('cart'); }
  }
  function renderCart() {
    const sub = cart.reduce((a, l) => a + l.price * l.qty, 0);
    $('#cartBody').innerHTML = cart.length ? cart.map((l, i) => {
      const p = byId[l.id];
      return `<div class="line"><span class="thumb">${media(p)}</span><div><div class="line__t">${p.title}</div><div class="line__v">${l.size}</div>
        <div class="qty"><button data-cq="${i}|-1" aria-label="Less">−</button><span>${l.qty}</span><button data-cq="${i}|1" aria-label="More">+</button></div></div><div class="line__side"><span class="line__p">${lei(l.price * l.qty)}</span><button class="line__rm" data-rm-line="${i}">Remove</button></div></div>`;
    }).join('') : `<div class="empty"><p>Your cart is empty</p><a class="btn" href="#/collections/bedding" data-close="cart">Shop bedding</a></div>`;
    const left = FREE - sub;
    $('#cartFoot').innerHTML = cart.length ? `
      <div class="ship-bar ph">${left > 0 ? `Add <b>${lei(left)}</b> for free delivery` : '<b>Free delivery</b> unlocked'}<i><b style="transform:scaleX(${Math.min(1, sub / FREE)})"></b></i></div>
      <div class="sum"><span>Subtotal</span><b>${lei(sub)}</b></div>
      <div class="pay-note">${ic('cash')}<span>Pay the courier in cash on delivery, or by card. Delivery ${ph('19 lei')}, free from ${ph('250 lei')}.</span></div>
      <button class="btn btn--block" id="checkout">Checkout</button>` : '';
    $$('[data-cq]').forEach(b => b.onclick = () => { const [i, d] = b.dataset.cq.split('|').map(Number); cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); saveCart(); renderCart(); });
    $$('[data-rm-line]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rmLine, 1); saveCart(); renderCart(); });
    const co = $('#checkout'); if (co) co.onclick = () => toast('Concept: this opens the native Shopify checkout');
  }
  function bindQuick() {
    $$('[data-quick]').forEach(b => b.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      const p = byId[b.dataset.quick];
      if (p.variants.length > 1) location.hash = '#/products/' + p.id; else addToCart(p, p.variants[0], 1);
    });
  }
  document.addEventListener('click', e => { const t = e.target.closest('[data-toast]'); if (t) toast(t.dataset.toast); });

  /* ---------------- router ---------------- */
  let pendingScroll = null;
  function route() {
    const [, a, b, c] = (location.hash.replace(/^#/, '').split('?')[0] || '/').split('/');
    let html, after;
    if (a === 'collections' || a === 'rooms') { html = listing(a, b, c); after = (a === 'rooms' ? ROOMS[b] : CATS[b]) ? () => bindListing(a, b, c) : null; }
    else if (a === 'products') { html = product(b); after = byId[b] ? bindProduct : null; }
    else { html = home(); after = bindHome; }
    document.body.classList.remove('has-sticky');
    closeFilters = () => {};
    $('#app').innerHTML = html;
    $$('.nav > a').forEach(n => n.classList.toggle('on', location.hash.startsWith(n.getAttribute('href'))));
    close('mnav'); megaClose(); $('#searchInput').value = ''; $('#searchRes').innerHTML = ''; $('#hsearch').classList.remove('has-res');
    after && after();
    if (pendingScroll) { const el = $('#' + pendingScroll); pendingScroll = null; if (el) { el.scrollIntoView(); return; } }
    scrollTo({ top: 0, behavior: 'instant' });
  }
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-scroll]'); if (!s) return;
    e.preventDefault(); megaClose();
    const id = s.dataset.scroll;
    if (location.hash && location.hash !== '#/') { pendingScroll = id; location.hash = '#/'; }
    else { const el = $('#' + id); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });
  addEventListener('hashchange', route);
  saveCart(); route();
})();
