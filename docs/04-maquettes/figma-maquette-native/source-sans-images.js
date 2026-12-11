// @ts-nocheck
// ============================================================================
// SENTIVO · Maquette Figma native (charte v0.3)
// À coller dans le plugin Scripter, dans un fichier Figma NEUF, puis ▶.
// Construit : styles de couleur, de texte et d'ombre ; composants interactifs ;
// 19 écrans mobiles + 3 superpositions, 18 écrans desktop (dont 10 de back-office)
// + 1 superposition, 4 e-mails transactionnels ; prototype animé.
// ============================================================================

const say = (m) => { try { print(m); } catch (e) { console.log(m); } };
say('Sentivo · construction de la maquette native… (1 à 2 minutes)');
const FAILS = [];
let LINKS = 0;

/*IMAGES*/

// ---------------------------------------------------------------------------
// 1. Couleurs, textes, ombres
// ---------------------------------------------------------------------------
const C = {
  teal: ['Marque/Sarcelle', '#0B6B6B'], tealDark: ['Marque/Sarcelle foncé', '#075353'], tealPress: ['Marque/Sarcelle pressé', '#054545'],
  teal50: ['Marque/Sarcelle 50', '#E6F2F1'], tealLight: ['Marque/Sarcelle clair', '#3BB3AE'],
  night: ['Marque/Nuit', '#0B1620'], night2: ['Marque/Nuit 2', '#132430'],
  amber: ['Marque/Ambre', '#E3A32B'], amberDark: ['Marque/Ambre foncé', '#C98A16'],
  ink: ['Neutres/Encre', '#0F1B26'], slate: ['Neutres/Ardoise', '#55636E'], line: ['Neutres/Filet', '#DCE4E6'],
  track: ['Neutres/Piste', '#E8EEEF'], disabled: ['Neutres/Désactivé', '#E4E9EB'], disabledText: ['Neutres/Désactivé texte', '#6B7780'],
  mist: ['Neutres/Brume', '#F5F7F7'], white: ['Neutres/Blanc', '#FFFFFF'], onDark: ['Neutres/Texte sur nuit', '#C5D2D7'],
  ok: ['Statuts/Disponible', '#1D7A4D'], okBg: ['Statuts/Disponible fond', '#E5F3EC'],
  warn: ['Statuts/Maintenance', '#8A5A00'], warnBg: ['Statuts/Maintenance fond', '#FBF0D9'],
  err: ['Statuts/Indisponible', '#A8361F'], errBg: ['Statuts/Indisponible fond', '#F8E6E1'],
  cSoc: ['Données/SOC', '#009A90'], cEdr: ['Données/EDR', '#D9961A'], cXdr: ['Données/XDR', '#5A4FA8'], cCloud: ['Données/Cloud', '#C2547A']
};
const TSD = {
  display: ['Titre/Display', 'cond', 'Bold', 44, 48, 0, false],
  h1: ['Titre/H1', 'cond', 'Bold', 28, 31, 0, false],
  h2: ['Titre/H2', 'cond', 'Bold', 20, 24, 0, false],
  h3: ['Titre/H3', 'sans', 'SemiBold', 17, 24, 0, false],
  body: ['Texte/Corps', 'sans', 'Regular', 15, 23, 0, false],
  small: ['Texte/Petit', 'sans', 'Regular', 13, 19, 0, false],
  caption: ['Texte/Légende', 'sans', 'Regular', 12, 16, 0, false],
  medium: ['Texte/Moyen', 'sans', 'Medium', 14, 20, 0, false],
  bold: ['Texte/Gras', 'sans', 'SemiBold', 14, 20, 0, false],
  button: ['Interface/Bouton', 'sans', 'SemiBold', 14, 16, 2, true],
  label: ['Interface/Étiquette', 'mono', 'Medium', 11, 14, 8, true],
  price: ['Données/Prix', 'mono', 'SemiBold', 28, 32, -2, false],
  priceS: ['Données/Prix petit', 'mono', 'Medium', 14, 18, 0, false],
  logo: ['Marque/Logo', 'sans', 'SemiBold', 22, 24, -2, false]
};
const FAM = { sans: 'IBM Plex Sans', cond: 'IBM Plex Sans Condensed', mono: 'IBM Plex Mono' };
const INTER = { Regular: 'Regular', Medium: 'Medium', SemiBold: 'Semi Bold', Bold: 'Bold' };
const FN = {};
async function loadFont(fam, style) {
  const k = fam + '|' + style;
  if (FN[k]) return FN[k];
  const tries = [{ family: FAM[fam], style }, { family: FAM[fam], style: INTER[style] || style }, { family: 'IBM Plex Sans', style }, { family: 'IBM Plex Sans', style: INTER[style] || style }, { family: 'Inter', style: INTER[style] || 'Regular' }, { family: 'Inter', style: 'Regular' }];
  for (const f of tries) { try { await figma.loadFontAsync(f); FN[k] = f; return f; } catch (e) {} }
  throw new Error('Aucune police disponible pour ' + fam + ' ' + style);
}
function rgb(h) { const n = parseInt(h.slice(1), 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; }

const PS = {}, TS = {}, ES = {};
async function setupStyles() {
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  const paints = await figma.getLocalPaintStylesAsync();
  for (const k in C) {
    let s = paints.find(x => x.name === C[k][0]);
    if (!s) { s = figma.createPaintStyle(); s.name = C[k][0]; }
    s.paints = [{ type: 'SOLID', color: rgb(C[k][1]) }];
    PS[k] = s;
  }
  const texts = await figma.getLocalTextStylesAsync();
  for (const k in TSD) {
    const d = TSD[k];
    let s = texts.find(x => x.name === d[0]);
    if (!s) { s = figma.createTextStyle(); s.name = d[0]; }
    s.fontName = await loadFont(d[1], d[2]);
    s.fontSize = d[3];
    s.lineHeight = { value: d[4], unit: 'PIXELS' };
    s.letterSpacing = { value: d[5], unit: 'PERCENT' };
    s.textCase = d[6] ? 'UPPER' : 'ORIGINAL';
    TS[k] = s;
  }
  const effects = await figma.getLocalEffectStylesAsync();
  const EFF = {
    card: ['Ombre/Carte', [{ type: 'DROP_SHADOW', color: { r: 0.06, g: 0.11, b: 0.15, a: 0.06 }, offset: { x: 0, y: 1 }, radius: 3, spread: 0, visible: true, blendMode: 'NORMAL' }]],
    hover: ['Ombre/Survol', [{ type: 'DROP_SHADOW', color: { r: 0.04, g: 0.09, b: 0.13, a: 0.16 }, offset: { x: 0, y: 10 }, radius: 24, spread: -4, visible: true, blendMode: 'NORMAL' }]],
    focus: ['Ombre/Focus', [{ type: 'DROP_SHADOW', color: { r: 0.9, g: 0.95, b: 0.945, a: 1 }, offset: { x: 0, y: 0 }, radius: 0, spread: 3, visible: true, blendMode: 'NORMAL' }]],
    seg: ['Ombre/Sélection', [{ type: 'DROP_SHADOW', color: { r: 0.06, g: 0.11, b: 0.15, a: 0.14 }, offset: { x: 0, y: 1 }, radius: 2, spread: 0, visible: true, blendMode: 'NORMAL' }]]
  };
  for (const k in EFF) {
    let s = effects.find(x => x.name === EFF[k][0]);
    if (!s) { s = figma.createEffectStyle(); s.name = EFF[k][0]; }
    s.effects = EFF[k][1];
    ES[k] = s;
  }
  for (const k in TSD) await loadFont(TSD[k][1], TSD[k][2]);
}
async function fill(n, k, op) {
  const o = op === undefined ? 1 : op;
  n.fills = [{ type: 'SOLID', color: rgb(C[k][1]), opacity: o }];
  if (o === 1) { try { await n.setFillStyleIdAsync(PS[k].id); } catch (e) {} }
}
async function stroke(n, k, w, sides) {
  n.strokes = [{ type: 'SOLID', color: rgb(C[k][1]) }];
  n.strokeAlign = 'INSIDE';
  n.strokeWeight = w || 1;
  if (sides) { n.strokeTopWeight = sides[0]; n.strokeRightWeight = sides[1]; n.strokeBottomWeight = sides[2]; n.strokeLeftWeight = sides[3]; }
  try { await n.setStrokeStyleIdAsync(PS[k].id); } catch (e) {}
}
async function effect(n, k) { try { await n.setEffectStyleIdAsync(ES[k].id); } catch (e) {} }
async function txt(chars, sk, ck, name) {
  const d = TSD[sk];
  const t = figma.createText();
  t.fontName = await loadFont(d[1], d[2]);
  t.characters = chars;
  t.fontSize = d[3];
  t.lineHeight = { value: d[4], unit: 'PIXELS' };
  if (d[5]) t.letterSpacing = { value: d[5], unit: 'PERCENT' };
  if (d[6]) t.textCase = 'UPPER';
  try { await t.setTextStyleIdAsync(TS[sk].id); } catch (e) {}
  await fill(t, ck || 'ink');
  t.name = name || chars.slice(0, 32);
  return t;
}

// ---------------------------------------------------------------------------
// 2. Outils de mise en page
// ---------------------------------------------------------------------------
function F(name, dir, o) {
  o = o || {};
  const f = figma.createFrame();
  f.name = name;
  f.fills = [];
  f.clipsContent = !!o.clip;
  if (dir) {
    f.layoutMode = dir;
    f.primaryAxisSizingMode = 'AUTO';
    f.counterAxisSizingMode = 'AUTO';
    f.itemSpacing = o.gap || 0;
    const p = o.pad || [0, 0];
    const q = p.length === 2 ? [p[0], p[1], p[0], p[1]] : p;
    f.paddingTop = q[0]; f.paddingRight = q[1]; f.paddingBottom = q[2]; f.paddingLeft = q[3];
    if (o.align) f.counterAxisAlignItems = o.align;
    if (o.justify) f.primaryAxisAlignItems = o.justify;
  }
  if (o.r !== undefined) f.cornerRadius = o.r;
  return f;
}
function fixW(f, w) {
  f.resize(w, Math.max(1, f.height));
  if (f.layoutMode === 'HORIZONTAL') { f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'AUTO'; }
  else if (f.layoutMode === 'VERTICAL') { f.counterAxisSizingMode = 'FIXED'; f.primaryAxisSizingMode = 'AUTO'; }
  return f;
}
function fixWH(f, w, h) {
  f.resize(w, h);
  if (f.layoutMode !== 'NONE') { f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; }
  return f;
}
function add(parent, child, h, v) {
  parent.appendChild(child);
  if (h) child.layoutSizingHorizontal = h;
  if (v) child.layoutSizingVertical = v;
  return child;
}
function grow(parent) { const s = F('Espace', 'HORIZONTAL'); add(parent, s, 'FILL'); return s; }
// Calque positionné librement dans un cadre en auto-layout
function absolute(parent, child, x, y) { parent.appendChild(child); child.layoutPositioning = 'ABSOLUTE'; child.x = x; child.y = y; return child; }
// Dégradé vertical (haut → bas) entre deux opacités d'une même couleur
function grad(n, k, a0, a1) {
  const c = rgb(C[k][1]);
  n.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: { r: c.r, g: c.g, b: c.b, a: a0 } }, { position: 1, color: { r: c.r, g: c.g, b: c.b, a: a1 } }] }];
}
function rect(name, w, h, r) { const x = figma.createRectangle(); x.name = name; x.resize(w, h); if (r) x.cornerRadius = r; return x; }
const IMGH = {};
function setupImages() { for (const k in IMG) IMGH[k] = figma.createImage(figma.base64Decode(IMG[k])).hash; }
function imgFill(k) { return [{ type: 'IMAGE', imageHash: IMGH[k], scaleMode: 'FILL' }]; }
function pic(name, k, w, h, r) { const x = rect(name, w, h, r); x.fills = imgFill(k); return x; }
function money(v) {
  const s = v.toFixed(2).split('.');
  return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + s[1] + ' €';
}
function variant(set, props) {
  return set.children.find(c => c.variantProperties && Object.keys(props).every(k => c.variantProperties[k] === props[k]));
}
function gridVariants(set, cols, gap) {
  gap = gap || 24;
  const ch = set.children;
  const cw = Math.max.apply(null, ch.map(c => c.width)), rh = Math.max.apply(null, ch.map(c => c.height));
  ch.forEach((c, i) => { c.x = gap + (i % cols) * (cw + gap); c.y = gap + Math.floor(i / cols) * (rh + gap); });
  const rows = Math.ceil(ch.length / cols);
  set.resize(gap + Math.min(cols, ch.length) * (cw + gap), gap + rows * (rh + gap));
}
// Propriétés de texte : relie les calques texte du même nom dans toutes les variantes
function textProps(setOrComp, names) {
  const keys = {};
  const comps = setOrComp.type === 'COMPONENT_SET' ? setOrComp.children : [setOrComp];
  for (const nm of names) {
    const first = comps[0].findOne(n => n.type === 'TEXT' && n.name === nm);
    if (!first) continue;
    try {
      const key = setOrComp.addComponentProperty(nm, 'TEXT', first.characters);
      for (const c of comps) { const t = c.findOne(n => n.type === 'TEXT' && n.name === nm); if (t) t.componentPropertyReferences = { characters: key }; }
      keys[nm] = key;
    } catch (e) { FAILS.push('Propriété ' + nm + ' : ' + e.message); }
  }
  return keys;
}
function setTexts(inst, keys, values) {
  const props = {};
  for (const nm in values) {
    if (keys && keys[nm]) props[keys[nm]] = values[nm];
    else { const t = inst.findOne(n => n.type === 'TEXT' && n.name === nm); if (t) t.characters = values[nm]; }
  }
  if (Object.keys(props).length) {
    try { inst.setProperties(props); }
    catch (e) { for (const nm in values) { const t = inst.findOne(n => n.type === 'TEXT' && n.name === nm); if (t) t.characters = values[nm]; } }
  }
}

// ---------------------------------------------------------------------------
// 3. Interactions
// ---------------------------------------------------------------------------
const TR = {
  smart: (d) => ({ type: 'SMART_ANIMATE', easing: { type: 'EASE_IN_AND_OUT' }, duration: d || 0.3 }),
  push: () => ({ type: 'PUSH', direction: 'LEFT', matchLayers: false, easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.35 }),
  pushBack: () => ({ type: 'PUSH', direction: 'RIGHT', matchLayers: false, easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.35 }),
  up: () => ({ type: 'MOVE_IN', direction: 'TOP', matchLayers: false, easing: { type: 'EASE_OUT' }, duration: 0.3 }),
  fromLeft: () => ({ type: 'MOVE_IN', direction: 'RIGHT', matchLayers: false, easing: { type: 'EASE_OUT' }, duration: 0.3 }),
  fade: () => ({ type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.25 })
};
const CLICK = { type: 'ON_CLICK' }, HOVER = { type: 'ON_HOVER' }, PRESS = { type: 'ON_PRESS' };
const AFTER = (t) => ({ type: 'AFTER_TIMEOUT', timeout: t });
function clean(r) { return { trigger: r.trigger, actions: r.actions ? r.actions : (r.action ? [r.action] : []) }; }
async function on(node, trigger, action) {
  if (!node) { FAILS.push('Lien vers un calque introuvable'); return; }
  try {
    const base = (node.reactions || []).map(clean).filter(r => !r.trigger || r.trigger.type !== trigger.type);
    base.push({ trigger, actions: [action] });
    await node.setReactionsAsync(base);
    LINKS++;
  } catch (e) { FAILS.push((node.name || '?') + ' : ' + e.message); }
}
const nav = (dest, tr) => ({ type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition: tr || TR.push(), preserveScrollPosition: false });
const ovl = (dest, tr) => ({ type: 'NODE', destinationId: dest.id, navigation: 'OVERLAY', transition: tr || TR.up(), preserveScrollPosition: false });
const chg = (dest, tr) => ({ type: 'NODE', destinationId: dest.id, navigation: 'CHANGE_TO', transition: tr === undefined ? TR.smart(0.2) : tr, preserveScrollPosition: false });
const go = (n, dest, tr) => on(n, CLICK, nav(dest, tr));
const back = (n) => on(n, CLICK, { type: 'BACK' });
const close = (n) => on(n, CLICK, { type: 'CLOSE' });
const find = (root, name) => root.findOne(n => n.name === name);
const findAll = (root, name) => root.findAll(n => n.name === name);

// ---------------------------------------------------------------------------
// 4. Pages
// ---------------------------------------------------------------------------
await figma.loadAllPagesAsync();
function getPage(name, i) {
  let p = figma.root.children.find(x => x.name === name);
  if (!p && i === 0) { p = figma.root.children[0]; p.name = name; }
  if (!p) { p = figma.createPage(); p.name = name; }
  return p;
}
const DSP = getPage('Design system', 0), MP = getPage('Mobile', 1), DP = getPage('Desktop', 2);
const already = DSP.children.find(n => n.name === 'Design system Sentivo');
if (already) { throw new Error('La maquette existe déjà dans ce fichier. Lance le script dans un fichier Figma neuf.'); }

await setupStyles();
setupImages();
say('Styles créés : ' + Object.keys(PS).length + ' couleurs, ' + Object.keys(TS).length + ' textes, ' + Object.keys(ES).length + ' ombres.');

// ---------------------------------------------------------------------------
// 5. Planche du design system
// ---------------------------------------------------------------------------
await figma.setCurrentPageAsync(DSP);
const BOARD = F('Design system Sentivo', 'VERTICAL', { gap: 64, pad: [64, 64] });
await fill(BOARD, 'white');
DSP.appendChild(BOARD);
add(BOARD, await txt('Sentivo · Design system', 'display'));
add(BOARD, await txt('Charte v0.3, proposition à valider au cadrage du 05/02/2027. Composants interactifs : survolez-les et cliquez-les en mode présentation.', 'body', 'slate'));
async function section(title) {
  const s = F(title, 'VERTICAL', { gap: 20 });
  add(BOARD, s);
  add(s, await txt(title, 'label', 'slate'));
  const row = F('Contenu', 'HORIZONTAL', { gap: 32, align: 'MIN' });
  add(s, row);
  return row;
}

// Couleurs
{
  const row = await section('Couleurs');
  row.layoutWrap = 'WRAP'; row.counterAxisSpacing = 24; fixW(row, 1400);
  for (const k in C) {
    const sw = F(C[k][0], 'VERTICAL', { gap: 8 });
    const chip = rect('Pastille', 150, 72, 8); await fill(chip, k);
    if (k === 'white' || k === 'mist') await stroke(chip, 'line', 1);
    add(sw, chip);
    add(sw, await txt(C[k][0].split('/')[1], 'bold'));
    add(sw, await txt(C[k][1], 'caption', 'slate'));
    add(row, sw);
  }
}
// Typographie
{
  const row = await section('Typographie · IBM Plex');
  row.layoutMode = 'VERTICAL'; row.itemSpacing = 14;
  const ex = { display: 'Sentivo XDR Enterprise', h1: 'Sentivo EDR Pro', h2: 'Les Top Produits du moment', h3: 'Caractéristiques techniques', body: 'Détection comportementale et isolement automatique des machines compromises.', small: 'Compte entreprise requis avant l’achat.', caption: 'HT / appareil / mois', medium: 'Nombre d’appareils', bold: 'Sentivo SOC 24/7', button: "S'abonner maintenant", label: 'EDR · Protection des terminaux', price: '7,57 €', priceS: '4 542,00 €', logo: 'sentivo' };
  for (const k in TSD) {
    const line = F(TSD[k][0], 'HORIZONTAL', { gap: 24, align: 'CENTER' });
    const n = await txt(TSD[k][0] + ' · ' + TSD[k][3] + '/' + TSD[k][4], 'caption', 'slate'); n.resize(220, n.height); n.textAutoResize = 'HEIGHT';
    add(line, n);
    add(line, await txt(ex[k], k));
    add(row, line);
  }
}

// ---------------------------------------------------------------------------
// 6. Composants
// ---------------------------------------------------------------------------
const COMP = {}, SET = {}, KEY = {};
const SVG = {
  search: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="#0F1B26" stroke-width="2"/><path d="M16.5 16.5 L21 21" stroke="#0F1B26" stroke-width="2" stroke-linecap="round"/></svg>',
  cart: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H7" fill="none" stroke="#0F1B26" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9.5" cy="19" r="1.6" fill="#0F1B26"/><circle cx="17" cy="19" r="1.6" fill="#0F1B26"/></svg>',
  user: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8" fill="none" stroke="#0F1B26" stroke-width="2"/><path d="M4.5 20c1.3-3.6 4.2-5.3 7.5-5.3s6.2 1.7 7.5 5.3" fill="none" stroke="#0F1B26" stroke-width="2" stroke-linecap="round"/></svg>',
  menu: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="#0F1B26" stroke-width="2" stroke-linecap="round"/></svg>',
  close: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#0F1B26" stroke-width="2" stroke-linecap="round"/></svg>',
  back: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="#0F1B26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="#0F1B26" stroke-width="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#0F1B26" stroke-width="2"/></svg>',
  check: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chat: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/><circle cx="8.5" cy="9.5" r="1.2" fill="#FFFFFF"/><circle cx="12" cy="9.5" r="1.2" fill="#FFFFFF"/><circle cx="15.5" cy="9.5" r="1.2" fill="#FFFFFF"/></svg>',
  chevron: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="#0B6B6B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="#E3A32B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  okw: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#3BB3AE"/><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="#0B1620" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shield: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.4-7.5 9.8-4.4-1.4-7.5-5.2-7.5-9.8V5.8z" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/><path d="M8.6 12.2l2.4 2.4 4.5-4.7" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mark: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0B6B6B"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#FFFFFF" stroke-width="2.6"/><circle cx="20" cy="20" r="6" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2.6"/><path d="M20 20 L20 7.5 A12.5 12.5 0 0 1 30.8 13.75 Z" fill="#E3A32B"/><circle cx="20" cy="20" r="2.4" fill="#FFFFFF"/></svg>'
};
function svgNode(name, svg, size) {
  const n = figma.createNodeFromSvg(svg);
  n.name = name;
  if (size && size !== n.width) n.rescale(size / n.width);
  n.fills = [];
  return n;
}

// --- Icônes
{
  const row = await section('Icônes');
  const names = { search: 'Recherche', cart: 'Panier', user: 'Compte', menu: 'Menu', close: 'Fermer', back: 'Retour', lock: 'Cadenas', chevron: 'Chevron', arrow: 'Flèche', chat: 'Assistant', shield: 'Bouclier', okw: 'Validé' };
  for (const k in names) {
    const n = svgNode('Icône/' + names[k], SVG[k], 24);
    const c = figma.createComponentFromNode(n);
    c.name = 'Icône/' + names[k];
    add(row, c);
    COMP['i_' + k] = c;
  }
  await fill(row, 'night'); row.paddingTop = row.paddingBottom = row.paddingLeft = row.paddingRight = 16; row.cornerRadius = 8;
}
// --- Logo
{
  const row = await section('Logo');
  for (const dark of [false, true]) {
    const c = figma.createComponent();
    c.name = dark ? 'Logo/Sur fond sombre' : 'Logo/Sur fond clair';
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO'; c.itemSpacing = 8; c.counterAxisAlignItems = 'CENTER'; c.fills = [];
    add(c, svgNode('Symbole', SVG.mark, 30));
    add(c, await txt('sentivo', 'logo', dark ? 'white' : 'ink', 'Nom'));
    if (dark) { const bg = F('Fond', 'HORIZONTAL', { pad: [16, 16], r: 8 }); await fill(bg, 'night'); add(row, bg); add(bg, c); }
    else add(row, c);
    COMP[dark ? 'logoDark' : 'logo'] = c;
  }
}
// --- Boutons
{
  const row = await section('Boutons · survol et appui animés');
  const TYPES = {
    'Principal': { bg: 'teal', fg: 'white', hov: 'tealDark', prs: 'tealPress' },
    'Secondaire': { bg: 'white', fg: 'teal', line: 'teal', hov: 'teal50', prs: 'line' },
    'Accent': { bg: 'amber', fg: 'night', hov: 'amberDark', prs: 'amberDark' },
    'Fantôme': { bg: null, fg: 'teal', hov: 'teal50', prs: 'line' }
  };
  const comps = [];
  for (const type in TYPES) {
    for (const state of ['Défaut', 'Survol', 'Pressé', 'Désactivé']) {
      const T = TYPES[type];
      const c = figma.createComponent();
      c.name = 'Type=' + type + ', État=' + state;
      c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
      c.paddingTop = c.paddingBottom = 14; c.paddingLeft = c.paddingRight = 20; c.itemSpacing = 8;
      c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = 6; c.fills = [];
      const fg = state === 'Désactivé' ? 'disabledText' : T.fg;
      add(c, await txt("S'abonner maintenant", 'button', fg, 'Libellé'));
      const bg = state === 'Désactivé' ? 'disabled' : state === 'Survol' ? T.hov : state === 'Pressé' ? T.prs : T.bg;
      if (bg) await fill(c, bg);
      if (T.line && state !== 'Désactivé') await stroke(c, 'teal', 1.5);
      comps.push(c); add(row, c);
    }
  }
  const set = figma.combineAsVariants(comps, row);
  set.name = 'Bouton';
  gridVariants(set, 4);
  KEY.btn = textProps(set, ['Libellé']);
  for (const type in TYPES) {
    await on(variant(set, { Type: type, 'État': 'Défaut' }), HOVER, chg(variant(set, { Type: type, 'État': 'Survol' }), TR.smart(0.15)));
    await on(variant(set, { Type: type, 'État': 'Survol' }), PRESS, chg(variant(set, { Type: type, 'État': 'Pressé' }), TR.smart(0.08)));
  }
  SET.btn = set;
}
async function button(label, type, state) {
  const i = variant(SET.btn, { Type: type || 'Principal', 'État': state || 'Défaut' }).createInstance();
  setTexts(i, KEY.btn, { 'Libellé': label });
  i.name = 'Bouton · ' + label;
  return i;
}
// --- Badges de statut
{
  const row = await section('Statut du service');
  const comps = [];
  const D = { Disponible: ['ok', 'okBg', 'Disponible immédiatement'], Maintenance: ['warn', 'warnBg', 'En maintenance'], Indisponible: ['err', 'errBg', 'Indisponible'] };
  for (const st in D) {
    const c = figma.createComponent();
    c.name = 'Statut=' + st;
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 5; c.paddingLeft = 8; c.paddingRight = 10; c.itemSpacing = 6; c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = 999;
    await fill(c, D[st][1]);
    let dot;
    if (st === 'Disponible') { dot = figma.createEllipse(); dot.resize(8, 8); }
    else if (st === 'Maintenance') { dot = rect('Repère', 7, 7, 1); dot.rotation = 45; }
    else { dot = rect('Repère', 9, 2, 0); }
    dot.name = 'Repère'; await fill(dot, D[st][0]);
    add(c, dot);
    add(c, await txt(D[st][2], 'caption', D[st][0], 'Libellé'));
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row);
  set.name = 'Badge statut';
  gridVariants(set, 3, 16);
  KEY.badge = textProps(set, ['Libellé']);
  SET.badge = set;
}
function badge(st, label) {
  const i = variant(SET.badge, { Statut: st }).createInstance();
  i.name = 'Badge';
  if (label) setTexts(i, KEY.badge, { 'Libellé': label });
  return i;
}
// --- Alertes
{
  const row = await section('Alertes');
  const comps = [];
  for (const type of ['Info', 'Attention', 'Erreur']) {
    const c = figma.createComponent();
    c.name = 'Type=' + type;
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
    c.resize(358, 40); c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 12; c.paddingLeft = c.paddingRight = 14; c.itemSpacing = 10; c.cornerRadius = 8;
    await fill(c, type === 'Info' ? 'teal50' : type === 'Attention' ? 'warnBg' : 'errBg');
    const ic = F('Pictogramme', 'HORIZONTAL', { r: 10, align: 'CENTER', justify: 'CENTER' }); fixWH(ic, 20, 20);
    await fill(ic, type === 'Info' ? 'teal' : type === 'Attention' ? 'warn' : 'err');
    add(ic, await txt(type === 'Info' ? 'i' : '!', 'bold', 'white', 'Signe'));
    add(c, ic);
    add(c, await txt(type === 'Info' ? 'Un compte entreprise est nécessaire pour payer. Votre panier sera conservé.' : type === 'Attention' ? 'Les modifications ne sont pas encore publiées.' : 'Ce service est momentanément indisponible.', 'small', 'ink', 'Message'), 'FILL');
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row);
  set.name = 'Alerte';
  gridVariants(set, 3, 16);
  KEY.alert = textProps(set, ['Message']);
  SET.alert = set;
}
function alertBox(type, msg) { const i = variant(SET.alert, { Type: type }).createInstance(); setTexts(i, KEY.alert, { Message: msg }); i.name = 'Alerte'; return i; }
// --- Champ de formulaire
{
  const row = await section('Champ de formulaire · clic = focus');
  const comps = [];
  for (const st of ['Défaut', 'Focus', 'Erreur']) {
    const c = figma.createComponent();
    c.name = 'État=' + st;
    c.layoutMode = 'VERTICAL'; c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
    c.resize(358, 60); c.primaryAxisSizingMode = 'AUTO'; c.itemSpacing = 6; c.fills = [];
    add(c, await txt('Adresse e-mail professionnelle', 'medium', 'ink', 'Étiquette'), 'FILL');
    const box = F('Champ', 'HORIZONTAL', { pad: [12, 14], r: 6, align: 'CENTER' });
    await fill(box, 'white');
    await stroke(box, st === 'Focus' ? 'teal' : st === 'Erreur' ? 'err' : 'line', st === 'Défaut' ? 1.5 : 2);
    if (st === 'Focus') await effect(box, 'focus');
    add(c, box, 'FILL');
    add(box, await txt('claire.martin@exemple-industrie.fr', 'body', 'ink', 'Valeur'), 'FILL');
    add(c, await txt(st === 'Erreur' ? 'Ajoutez la fin de l’adresse, par exemple @entreprise.fr' : 'Elle servira d’identifiant de connexion.', 'caption', st === 'Erreur' ? 'err' : 'slate', 'Aide'), 'FILL');
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row);
  set.name = 'Champ';
  gridVariants(set, 3);
  KEY.field = textProps(set, ['Étiquette', 'Valeur', 'Aide']);
  await on(variant(set, { 'État': 'Défaut' }), CLICK, chg(variant(set, { 'État': 'Focus' }), TR.smart(0.15)));
  SET.field = set;
}
function field(label, value, help, st) {
  const i = variant(SET.field, { 'État': st || 'Défaut' }).createInstance();
  setTexts(i, KEY.field, { 'Étiquette': label, 'Valeur': value, 'Aide': help || '' });
  if (!help) { const a = i.findOne(n => n.name === 'Aide'); if (a) a.visible = false; }
  i.name = 'Champ · ' + label;
  return i;
}
// --- Case à cocher, interrupteur, puce
{
  const row = await section('Sélecteurs · clic = bascule');
  // Case à cocher
  let comps = [];
  for (const on_ of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Coché=' + on_;
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO'; c.itemSpacing = 10; c.counterAxisAlignItems = 'CENTER'; c.fills = [];
    const box = F('Case', 'HORIZONTAL', { r: 4, align: 'CENTER', justify: 'CENTER' }); fixWH(box, 20, 20);
    if (on_ === 'Oui') { await fill(box, 'teal'); add(box, svgNode('Coche', SVG.check, 16)); }
    else { await fill(box, 'white'); await stroke(box, 'slate', 1.5); }
    add(c, box);
    add(c, await txt('EDR', 'medium', 'ink', 'Libellé'));
    comps.push(c); add(row, c);
  }
  let set = figma.combineAsVariants(comps, row); set.name = 'Case à cocher'; gridVariants(set, 2, 16);
  KEY.check = textProps(set, ['Libellé']);
  await on(variant(set, { 'Coché': 'Non' }), CLICK, chg(variant(set, { 'Coché': 'Oui' }), TR.smart(0.12)));
  await on(variant(set, { 'Coché': 'Oui' }), CLICK, chg(variant(set, { 'Coché': 'Non' }), TR.smart(0.12)));
  SET.check = set;
  // Interrupteur
  comps = [];
  for (const on_ of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Actif=' + on_;
    c.resize(40, 24); c.cornerRadius = 12;
    await fill(c, on_ === 'Oui' ? 'teal' : 'disabledText');
    const k = figma.createEllipse(); k.name = 'Bouton'; k.resize(20, 20); k.x = on_ === 'Oui' ? 18 : 2; k.y = 2; await fill(k, 'white');
    c.appendChild(k);
    comps.push(c); add(row, c);
  }
  set = figma.combineAsVariants(comps, row); set.name = 'Interrupteur'; gridVariants(set, 2, 16);
  await on(variant(set, { Actif: 'Non' }), CLICK, chg(variant(set, { Actif: 'Oui' }), TR.smart(0.2)));
  await on(variant(set, { Actif: 'Oui' }), CLICK, chg(variant(set, { Actif: 'Non' }), TR.smart(0.2)));
  SET.toggle = set;
  // Puce
  comps = [];
  for (const on_ of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Active=' + on_;
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 8; c.paddingLeft = c.paddingRight = 12; c.cornerRadius = 999;
    await fill(c, on_ === 'Oui' ? 'teal50' : 'white'); await stroke(c, on_ === 'Oui' ? 'teal' : 'line', 1.5);
    add(c, await txt('Description', 'medium', on_ === 'Oui' ? 'tealDark' : 'ink', 'Libellé'));
    comps.push(c); add(row, c);
  }
  set = figma.combineAsVariants(comps, row); set.name = 'Puce'; gridVariants(set, 2, 16);
  KEY.chip = textProps(set, ['Libellé']);
  await on(variant(set, { Active: 'Non' }), CLICK, chg(variant(set, { Active: 'Oui' }), TR.smart(0.12)));
  await on(variant(set, { Active: 'Oui' }), CLICK, chg(variant(set, { Active: 'Non' }), TR.smart(0.12)));
  SET.chip = set;
}
function checkbox(label, on_) { const i = variant(SET.check, { 'Coché': on_ ? 'Oui' : 'Non' }).createInstance(); setTexts(i, KEY.check, { 'Libellé': label }); i.name = 'Case · ' + label; return i; }
function chip(label, on_) { const i = variant(SET.chip, { Active: on_ ? 'Oui' : 'Non' }).createInstance(); setTexts(i, KEY.chip, { 'Libellé': label }); i.name = 'Puce · ' + label; return i; }
function toggle(on_) { const i = variant(SET.toggle, { Actif: on_ ? 'Oui' : 'Non' }).createInstance(); i.name = 'Interrupteur'; return i; }
// --- Carte produit (survol)
{
  const row = await section('Carte produit · survol');
  const comps = [];
  for (const size of ['Mobile', 'Desktop']) {
    for (const hov of ['Non', 'Oui']) {
      const W = size === 'Mobile' ? 171 : 262, H = size === 'Mobile' ? 107 : 164;
      const c = figma.createComponent(); c.name = 'Taille=' + size + ', Survol=' + hov;
      c.layoutMode = 'VERTICAL'; c.resize(W, 200); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
      c.cornerRadius = 10; c.clipsContent = true;
      await fill(c, 'white'); await stroke(c, hov === 'Oui' ? 'teal' : 'line', hov === 'Oui' ? 1.5 : 1);
      await effect(c, hov === 'Oui' ? 'hover' : 'card');
      const media = F('Média', null, { clip: true }); media.resize(W, H); add(c, media, 'FILL'); await fill(media, 'night');
      const z = hov === 'Oui' ? 1.08 : 1;
      const vis = pic('Visuel', 'dash', W * z, H * z); media.appendChild(vis); vis.x = -(W * z - W) / 2; vis.y = -(H * z - H) / 2;
      const body = F('Contenu', 'VERTICAL', { gap: 4, pad: [10, 12, 12, 12] });
      add(c, body, 'FILL');
      add(body, await txt('EDR', 'label', 'teal', 'Catégorie'), 'FILL');
      add(body, await txt('Sentivo EDR Pro', 'bold', 'ink', 'Nom'), 'FILL');
      add(body, await txt('dès 7,57 € HT /appareil/mois', 'caption', 'slate', 'Prix'), 'FILL');
      const foot = F('Pied', 'HORIZONTAL', { align: 'CENTER' }); add(body, foot, 'FILL');
      add(foot, badge('Disponible', 'Disponible')); grow(foot);
      const ar = COMP.i_arrow.createInstance(); ar.name = 'Flèche'; ar.rescale(0.75); add(foot, ar); ar.opacity = hov === 'Oui' ? 1 : 0;
      comps.push(c); add(row, c);
    }
  }
  const set = figma.combineAsVariants(comps, row);
  set.name = 'Carte produit';
  gridVariants(set, 4);
  KEY.card = textProps(set, ['Catégorie', 'Nom', 'Prix']);
  for (const size of ['Mobile', 'Desktop']) await on(variant(set, { Taille: size, Survol: 'Non' }), HOVER, chg(variant(set, { Taille: size, Survol: 'Oui' }), TR.smart(0.18)));
  SET.card = set;
}
const STATUS_TXT = { Disponible: 'Disponible', Maintenance: 'En maintenance', Indisponible: 'Indisponible' };
function setStatus(b, st) {
  if (!b || !st) return;
  try { if (st !== 'Disponible') b.setProperties({ Statut: st }); } catch (e) { FAILS.push('Statut : ' + e.message); }
  setTexts(b, KEY.badge, { 'Libellé': STATUS_TXT[st] });
}
function card(size, p) {
  const i = variant(SET.card, { Taille: size, Survol: 'Non' }).createInstance();
  setTexts(i, KEY.card, { 'Catégorie': p.cat, 'Nom': p.name, 'Prix': p.price });
  const v = i.findOne(n => n.name === 'Visuel'); if (v) v.fills = imgFill(p.img);
  const b = i.findOne(n => n.type === 'INSTANCE' && n.name === 'Badge');
  setStatus(b, p.status);
  if (p.status === 'Indisponible') i.opacity = 0.6;
  i.name = 'Carte · ' + p.name;
  return i;
}
// --- Ligne produit (liste mobile)
{
  const row = await section('Ligne produit · survol');
  const comps = [];
  for (const hov of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Survol=' + hov;
    c.layoutMode = 'HORIZONTAL'; c.resize(358, 88); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 8; c.itemSpacing = 12; c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = 10;
    await fill(c, hov === 'Oui' ? 'teal50' : 'white'); await stroke(c, hov === 'Oui' ? 'teal' : 'line', 1);
    add(c, pic('Visuel', 'dash', 72, 72, 6));
    const t = F('Texte', 'VERTICAL', { gap: 3 }); add(c, t, 'FILL');
    add(t, await txt('Sentivo EDR Pro', 'bold', 'ink', 'Nom'), 'FILL');
    add(t, await txt('dès 7,57 € HT /appareil/mois', 'caption', 'slate', 'Prix'), 'FILL');
    add(t, badge('Disponible', 'Disponible'));
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Ligne produit'; gridVariants(set, 2, 16);
  KEY.rowp = textProps(set, ['Nom', 'Prix']);
  await on(variant(set, { Survol: 'Non' }), HOVER, chg(variant(set, { Survol: 'Oui' }), TR.smart(0.15)));
  SET.rowp = set;
}
function listRow(p) {
  const i = variant(SET.rowp, { Survol: 'Non' }).createInstance();
  setTexts(i, KEY.rowp, { 'Nom': p.name, 'Prix': p.price });
  const v = i.findOne(n => n.name === 'Visuel'); if (v) v.fills = imgFill(p.img);
  const b = i.findOne(n => n.type === 'INSTANCE' && n.name === 'Badge');
  setStatus(b, p.status);
  if (p.status === 'Indisponible') i.opacity = 0.6;
  i.name = 'Ligne · ' + p.name;
  return i;
}
// --- Tuile catégorie
{
  const row = await section('Tuile catégorie · survol');
  const comps = [];
  for (const size of ['Mobile', 'Desktop']) for (const hov of ['Non', 'Oui']) {
    const W = size === 'Mobile' ? 171 : 262, H = size === 'Mobile' ? 120 : 170;
    const c = figma.createComponent(); c.name = 'Taille=' + size + ', Survol=' + hov;
    c.layoutMode = 'VERTICAL'; c.resize(W, H); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'FIXED';
    c.primaryAxisAlignItems = 'MAX'; c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 12;
    c.cornerRadius = 10; c.clipsContent = true; await fill(c, 'night');
    const z = hov === 'Oui' ? 1.1 : 1;
    const v = pic('Visuel', 'radar', W * z, H * z); absolute(c, v, -(W * z - W) / 2, -(H * z - H) / 2 - (hov === 'Oui' ? 6 : 0));
    const sc = rect('Dégradé', W, H); grad(sc, 'night', 0, 0.92); absolute(c, sc, 0, 0); sc.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    if (hov === 'Oui') await stroke(c, 'amber', 2);
    const t = F('Texte', 'HORIZONTAL', { gap: 8, align: 'MAX' }); add(c, t, 'FILL');
    const tt = F('Titres', 'VERTICAL', { gap: 0 }); add(t, tt, 'FILL');
    add(tt, await txt('SOC', 'h2', 'white', 'Nom'));
    add(tt, await txt('Surveillance 24/7', 'caption', 'onDark', 'Sous-titre'));
    const ar = COMP.i_arrow.createInstance(); ar.name = 'Flèche'; ar.rescale(0.8); add(t, ar); ar.opacity = hov === 'Oui' ? 1 : 0;
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Tuile catégorie'; gridVariants(set, 4, 16);
  KEY.tile = textProps(set, ['Nom', 'Sous-titre']);
  for (const size of ['Mobile', 'Desktop']) await on(variant(set, { Taille: size, Survol: 'Non' }), HOVER, chg(variant(set, { Taille: size, Survol: 'Oui' }), TR.smart(0.18)));
  SET.tile = set;
}
function tile(size, name, sub, img) {
  const i = variant(SET.tile, { Taille: size, Survol: 'Non' }).createInstance();
  setTexts(i, KEY.tile, { 'Nom': name, 'Sous-titre': sub });
  const v = i.findOne(n => n.name === 'Visuel'); if (v) v.fills = imgFill(img);
  i.name = 'Tuile · ' + name;
  return i;
}
// --- Étapes du checkout
{
  const row = await section('Étapes du checkout');
  const comps = [];
  const names = ['Compte', 'Facturation', 'Paiement', 'Récapitulatif'];
  for (let s = 1; s <= 4; s++) {
    const c = figma.createComponent(); c.name = 'Étape=' + s;
    c.layoutMode = 'HORIZONTAL'; c.resize(358, 30); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO'; c.itemSpacing = 6; c.fills = [];
    for (let i = 1; i <= 4; i++) {
      const it = F('Étape ' + i, 'VERTICAL', { gap: 6 }); add(c, it, 'FILL');
      const bar = rect('Barre', 80, 4, 2); await fill(bar, i < s ? 'teal' : i === s ? 'amber' : 'line'); add(it, bar, 'FILL');
      add(it, await txt(names[i - 1], i === s ? 'bold' : 'caption', i <= s ? 'ink' : 'slate', 'Nom'), 'FILL');
    }
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Étapes'; gridVariants(set, 2, 16);
  SET.steps = set;
}
function steps(n) { const i = variant(SET.steps, { 'Étape': String(n) }).createInstance(); i.name = 'Étapes'; return i; }
// --- Bloc prix (période et nombre d'appareils interactifs)
{
  const row = await section('Bloc prix · Mensuel/Annuel et +/− recalculent le prix');
  const QTY = ['25', '50', '100'];
  const TODO = new Map();
  const comps = [];
  for (const per of ['Annuel', 'Mensuel']) for (const q of QTY) {
    const qty = +q;
    const unit = per === 'Annuel' ? 7.57 : 8.90;
    const total = per === 'Annuel' ? unit * qty * 12 : unit * qty;
    const c = figma.createComponent(); c.name = 'Période=' + per + ', Appareils=' + q;
    c.layoutMode = 'VERTICAL'; c.resize(358, 200); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
    c.itemSpacing = 14; c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 16; c.cornerRadius = 10;
    await fill(c, 'white'); await stroke(c, 'line', 1);
    const seg = F('Période', 'HORIZONTAL', { gap: 2, pad: [3, 3], r: 8 }); await fill(seg, 'track'); add(c, seg);
    for (const p of ['Mensuel', 'Annuel']) {
      const o = F('Choix ' + p.toLowerCase(), 'HORIZONTAL', { gap: 6, pad: [9, 14], r: 6, align: 'CENTER' });
      if (p === per) { await fill(o, 'white'); await effect(o, 'seg'); }
      add(seg, o);
      add(o, await txt(p, 'medium', p === per ? 'ink' : 'slate', 'Libellé'));
      if (p === 'Annuel') { const s = F('Remise', 'HORIZONTAL', { pad: [3, 5], r: 3 }); await fill(s, 'okBg'); add(o, s); add(s, await txt('−15 %', 'label', 'ok', 'Remise')); }
    }
    const qr = F('Quantité', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(c, qr, 'FILL');
    add(qr, await txt('Nombre d’appareils', 'small', 'slate', 'Étiquette'));
    grow(qr);
    const st = F('Sélecteur', 'HORIZONTAL', { r: 6, align: 'CENTER' }); await fill(st, 'white'); await stroke(st, 'line', 1.5); add(qr, st);
    for (const [nm, ch] of [['Moins', '−'], ['Valeur', q], ['Plus', '+']]) {
      const b = F(nm, 'HORIZONTAL', { align: 'CENTER', justify: 'CENTER' }); fixWH(b, nm === 'Valeur' ? 48 : 36, 36);
      add(st, b);
      add(b, await txt(ch, nm === 'Valeur' ? 'priceS' : 'h3', nm === 'Valeur' ? 'ink' : 'teal', nm === 'Valeur' ? 'Nombre' : 'Signe'));
    }
    const pr = F('Prix', 'HORIZONTAL', { gap: 8, align: 'BASELINE' }); add(c, pr, 'FILL');
    add(pr, await txt(money(unit), 'price', 'ink', 'Prix unitaire'));
    add(pr, await txt(per === 'Annuel' ? 'HT / appareil / mois, facturé annuellement' : 'HT / appareil / mois, sans engagement', 'caption', 'slate', 'Unité'), 'FILL');
    const hr = rect('Séparateur', 300, 1); await fill(hr, 'line'); add(c, hr, 'FILL');
    const tr = F('Total', 'HORIZONTAL', { align: 'CENTER' }); add(c, tr, 'FILL');
    add(tr, await txt(per === 'Annuel' ? 'Total annuel HT' : 'Total mensuel HT', 'small', 'slate', 'Libellé total'));
    grow(tr);
    add(tr, await txt(money(total), 'priceS', 'ink', 'Montant total'));
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Bloc prix'; gridVariants(set, 3);
  for (const per of ['Annuel', 'Mensuel']) QTY.forEach((q, i) => {
    const v = variant(set, { 'Période': per, Appareils: q });
    const other = per === 'Annuel' ? 'Mensuel' : 'Annuel';
    TODO.set(v, [
      [find(v, 'Choix ' + other.toLowerCase()), variant(set, { 'Période': other, Appareils: q })],
      [find(v, 'Plus'), i < QTY.length - 1 ? variant(set, { 'Période': per, Appareils: QTY[i + 1] }) : null],
      [find(v, 'Moins'), i > 0 ? variant(set, { 'Période': per, Appareils: QTY[i - 1] }) : null]
    ]);
  });
  for (const v of set.children) { for (const [node, dest] of TODO.get(v)) if (node && dest) await on(node, CLICK, chg(dest, TR.smart(0.25))); }
  SET.price = set;
}
// --- Carrousels (défilement automatique)
async function slideMobile(s) {
  const f = F('Diapositive', 'VERTICAL', {}); fixWH(f, 358, 470); await fill(f, 'night');
  add(f, pic('Visuel', s.img, 358, 210), 'FILL');
  const cp = F('Texte', 'VERTICAL', { gap: 10, pad: [18, 18] }); add(f, cp, 'FILL');
  add(cp, await txt(s.kicker, 'label', 'amber', 'Accroche'), 'FILL');
  add(cp, await txt(s.title, 'h1', 'white', 'Titre'), 'FILL');
  add(cp, await txt(s.text, 'small', 'onDark', 'Texte'), 'FILL');
  add(cp, await button(s.cta, 'Accent'));
  return f;
}
async function slideDesktop(s) {
  const f = F('Diapositive', 'HORIZONTAL', { align: 'CENTER' }); fixWH(f, 1120, 380); await fill(f, 'night');
  const cp = F('Texte', 'VERTICAL', { gap: 14, pad: [40, 40, 40, 48] }); add(f, cp); fixW(cp, 540);
  add(cp, await txt(s.kicker, 'label', 'amber', 'Accroche'), 'FILL');
  add(cp, await txt(s.title, 'display', 'white', 'Titre'), 'FILL');
  add(cp, await txt(s.text, 'body', 'onDark', 'Texte'), 'FILL');
  add(cp, await button(s.cta, 'Accent'));
  const im = F('Image', 'HORIZONTAL', { pad: [28, 32, 28, 0] }); add(f, im, 'FILL', 'FILL');
  add(im, pic('Visuel', s.img, 520, 324, 8), 'FILL', 'FILL');
  return f;
}
async function slideImage(s, w, h) { const f = F('Diapositive', 'HORIZONTAL', {}); fixWH(f, w, h); add(f, pic('Visuel', s.img, w, h), 'FILL', 'FILL'); return f; }
async function carousel(title, slides, W, H, make, rowParent, delay) {
  const comps = [];
  for (let k = 1; k <= slides.length; k++) {
    const c = figma.createComponent(); c.name = 'Diapo=' + k;
    c.layoutMode = 'VERTICAL'; c.resize(W, H + 20); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO'; c.itemSpacing = 10; c.fills = [];
    c.counterAxisAlignItems = 'CENTER';
    const win = F('Fenêtre', null, { clip: true, r: 12 }); win.resize(W, H); add(c, win);
    const trk = F('Piste', 'HORIZONTAL', {}); win.appendChild(trk);
    for (const s of slides) { const sl = await make(s); add(trk, sl); }
    trk.x = -(k - 1) * W; trk.y = 0;
    const dots = F('Points', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(c, dots);
    for (let d = 1; d <= slides.length; d++) { const r = rect('Point ' + d, d === k ? 28 : 16, 4, 2); await fill(r, d === k ? 'teal' : 'line'); add(dots, r); }
    comps.push(c); add(rowParent, c);
  }
  const set = figma.combineAsVariants(comps, rowParent); set.name = title; gridVariants(set, 1, 24);
  for (let k = 1; k <= slides.length; k++) {
    await on(variant(set, { Diapo: String(k) }), AFTER(delay || 4), chg(variant(set, { Diapo: String(k % slides.length + 1) }), TR.smart(0.6)));
    // Clic sur un point = aller à la diapo
    const v = variant(set, { Diapo: String(k) });
    for (let d = 1; d <= slides.length; d++) if (d !== k) await on(find(v, 'Point ' + d), CLICK, chg(variant(set, { Diapo: String(d) }), TR.smart(0.5)));
  }
  return set;
}
const SLIDES = [
  { kicker: 'Nouveau · XDR Enterprise', title: 'Une seule console pour vos postes, votre cloud et vos e-mails', text: 'Corrélation automatique des alertes et réponse en moins de 15 minutes.', cta: 'Découvrir', img: 'dash' },
  { kicker: 'SOC 24/7', title: 'Des analystes qui veillent pour vous, jour et nuit', text: 'Une équipe à Lyon et Montréal qualifie chaque alerte et vous guide.', cta: 'Voir l’offre SOC', img: 'radar' },
  { kicker: 'EDR Pro', title: 'Stoppez les rançongiciels avant qu’ils ne chiffrent vos fichiers', text: 'Isolement en un clic et retour arrière automatique des fichiers.', cta: 'Découvrir EDR Pro', img: 'shieldgrid' }
];
{
  const row = await section('Carrousels · défilement automatique toutes les 4 s, points cliquables');
  row.layoutMode = 'HORIZONTAL';
  SET.carM = await carousel('Carrousel mobile', SLIDES, 358, 470, slideMobile, row, 4);
  SET.gal = await carousel('Galerie produit mobile', [{ img: 'dash' }, { img: 'shieldgrid' }, { img: 'nodes' }], 358, 224, s => slideImage(s, 358, 224), row, 3.5);
}
{
  const row = await section('Carrousels desktop');
  row.layoutMode = 'VERTICAL';
  SET.carD = await carousel('Carrousel desktop', SLIDES, 1120, 380, slideDesktop, row, 4.5);
  SET.galD = await carousel('Galerie produit desktop', [{ img: 'dash' }, { img: 'shieldgrid' }, { img: 'nodes' }], 620, 388, s => slideImage(s, 620, 388), row, 3.5);
}
// --- Lien de navigation desktop (survol : soulignement animé)
{
  const row = await section('Lien de navigation · survol');
  const comps = [];
  for (const st of ['Défaut', 'Survol', 'Actif']) {
    const c = figma.createComponent(); c.name = 'État=' + st;
    c.layoutMode = 'VERTICAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
    c.itemSpacing = 4; c.paddingTop = 6; c.counterAxisAlignItems = 'CENTER'; c.fills = [];
    add(c, await txt('Accueil', 'medium', st === 'Défaut' ? 'ink' : 'teal', 'Libellé'));
    const bar = rect('Soulignement', 6, 2, 1); await fill(bar, st === 'Actif' ? 'teal' : 'amber'); add(c, bar);
    if (st === 'Défaut') bar.opacity = 0; else bar.layoutSizingHorizontal = 'FILL';
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Lien de navigation'; gridVariants(set, 3, 16);
  KEY.nav = textProps(set, ['Libellé']);
  await on(variant(set, { 'État': 'Défaut' }), HOVER, chg(variant(set, { 'État': 'Survol' }), TR.smart(0.2)));
  SET.nav = set;
}
// --- Notification « Ajouté au panier » (apparaît, reste 2,8 s, repart)
{
  const row = await section('Notification · apparaît puis disparaît seule');
  const comps = [];
  for (const st of ['Entrée', 'Visible', 'Sortie']) {
    const c = figma.createComponent(); c.name = 'État=' + st; c.resize(358, 76); c.fills = [];
    const b = F('Bulle', 'HORIZONTAL', { gap: 12, pad: [12, 14], r: 12, align: 'CENTER' }); c.appendChild(b); fixW(b, 358);
    await fill(b, 'night'); await effect(b, 'hover');
    const ok = COMP.i_okw.createInstance(); ok.name = 'Validé'; add(b, ok);
    const t = F('Texte', 'VERTICAL', { gap: 1 }); add(b, t, 'FILL');
    add(t, await txt('Ajouté au panier', 'bold', 'white', 'Titre'), 'FILL');
    add(t, await txt('Sentivo EDR Pro · 50 appareils · annuel', 'caption', 'onDark', 'Détail'), 'FILL');
    add(b, await txt('Annuler', 'medium', 'tealLight', 'Action'));
    b.x = 0; b.y = st === 'Visible' ? 10 : -70; b.opacity = st === 'Visible' ? 1 : 0;
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Notification'; gridVariants(set, 3, 16);
  KEY.toast = textProps(set, ['Titre', 'Détail']);
  await on(variant(set, { 'État': 'Entrée' }), AFTER(0.4), chg(variant(set, { 'État': 'Visible' }), { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.45 }));
  await on(variant(set, { 'État': 'Visible' }), AFTER(2.8), chg(variant(set, { 'État': 'Sortie' }), { type: 'SMART_ANIMATE', easing: { type: 'EASE_IN' }, duration: 0.35 }));
  SET.toast = set;
}
// --- Points de chargement (boucle)
{
  const row = await section('Chargement · boucle');
  const comps = [];
  for (let k = 1; k <= 3; k++) {
    const c = figma.createComponent(); c.name = 'Phase=' + k; c.resize(44, 16); c.fills = [];
    for (let d = 1; d <= 3; d++) {
      const e = figma.createEllipse(); e.name = 'Point ' + d; e.resize(8, 8); await fill(e, 'teal');
      e.x = 2 + (d - 1) * 15; e.y = d === k ? 1 : 6; e.opacity = d === k ? 1 : 0.3; c.appendChild(e);
    }
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Points de chargement'; gridVariants(set, 3, 12);
  for (let k = 1; k <= 3; k++) await on(variant(set, { Phase: String(k) }), AFTER(0.05), chg(variant(set, { Phase: String(k % 3 + 1) }), TR.smart(0.28)));
  SET.dots = set;
  // Pulsation (paiement en cours)
  const pc = [];
  for (let k = 1; k <= 2; k++) {
    const c = figma.createComponent(); c.name = 'Phase=' + k; c.resize(128, 128); c.fills = [];
    const halo = figma.createEllipse(); halo.name = 'Halo'; const hs = k === 1 ? 64 : 128; halo.resize(hs, hs); halo.x = halo.y = (128 - hs) / 2; await fill(halo, 'tealLight'); halo.opacity = k === 1 ? 0.5 : 0; c.appendChild(halo);
    const core = figma.createEllipse(); core.name = 'Cœur'; core.resize(64, 64); core.x = core.y = 32; await fill(core, 'teal'); c.appendChild(core);
    const ic = COMP.i_shield.createInstance(); ic.name = 'Bouclier'; ic.rescale(1.25); ic.x = ic.y = 64 - 15; c.appendChild(ic);
    pc.push(c); add(row, c);
  }
  const ps = figma.combineAsVariants(pc, row); ps.name = 'Pulsation'; gridVariants(ps, 2, 12);
  await on(variant(ps, { Phase: '1' }), AFTER(0.05), chg(variant(ps, { Phase: '2' }), { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 1.1 }));
  await on(variant(ps, { Phase: '2' }), AFTER(0.01), chg(variant(ps, { Phase: '1' }), null));
  SET.pulse = ps;
}
// --- Question de FAQ (clic = déplier)
{
  const row = await section('FAQ · clic = déplier');
  const comps = [];
  for (const o of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Ouvert=' + o;
    c.layoutMode = 'VERTICAL'; c.resize(358, 60); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 14; c.paddingLeft = c.paddingRight = 16; c.itemSpacing = 8; c.cornerRadius = 10;
    await fill(c, o === 'Oui' ? 'white' : 'white'); await stroke(c, o === 'Oui' ? 'teal' : 'line', o === 'Oui' ? 1.5 : 1);
    const head = F('Question', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(c, head, 'FILL');
    add(head, await txt('Comment fonctionne l’essai gratuit ?', 'bold', 'ink', 'Question'), 'FILL');
    const ch = COMP.i_chevron.createInstance(); ch.name = 'Chevron'; add(head, ch); if (o === 'Oui') ch.rotation = 180;
    const a = await txt('30 jours sans carte bancaire, jusqu’à 25 appareils. À la fin, vous choisissez de continuer ou non : rien n’est prélevé automatiquement.', 'small', 'slate', 'Réponse');
    add(c, a, 'FILL'); if (o === 'Non') a.visible = false;
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Question FAQ'; gridVariants(set, 2, 16);
  KEY.faq = textProps(set, ['Question', 'Réponse']);
  await on(variant(set, { Ouvert: 'Non' }), CLICK, chg(variant(set, { Ouvert: 'Oui' }), TR.smart(0.3)));
  await on(variant(set, { Ouvert: 'Oui' }), CLICK, chg(variant(set, { Ouvert: 'Non' }), TR.smart(0.25)));
  SET.faq = set;
}
function faq(q, a, open) { const i = variant(SET.faq, { Ouvert: open ? 'Oui' : 'Non' }).createInstance(); setTexts(i, KEY.faq, { 'Question': q, 'Réponse': a }); i.name = 'FAQ · ' + q.slice(0, 24); return i; }
// --- Choix du moyen de paiement (boutons radio exclusifs, la carte se déplie)
async function radioDot(sel) {
  const d = figma.createEllipse(); d.name = 'Radio'; d.resize(20, 20); await fill(d, 'white'); await stroke(d, sel ? 'teal' : 'slate', sel ? 6 : 1.5); return d;
}
{
  const row = await section('Moyen de paiement · choix exclusif, la carte se déplie');
  const OPTS = [['Carte enregistrée', 'Visa •••• 4242', 'Expire 08/28 · par défaut'], ['Nouvelle carte', 'Nouvelle carte', 'Saisie sécurisée par Stripe'], ['SEPA', 'Prélèvement SEPA', 'Recommandé pour les abonnements annuels']];
  const comps = [];
  for (const [ch] of OPTS) {
    const c = figma.createComponent(); c.name = 'Choix=' + ch;
    c.layoutMode = 'VERTICAL'; c.resize(358, 100); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO'; c.itemSpacing = 10; c.fills = [];
    for (const [key, label, sub] of OPTS) {
      const sel = key === ch;
      const o = F('Option ' + key, 'VERTICAL', { gap: 12, pad: [14, 14], r: 10 }); add(c, o, 'FILL');
      await fill(o, sel ? 'teal50' : 'white'); await stroke(o, sel ? 'teal' : 'line', sel ? 2 : 1);
      const r = F('Ligne', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(o, r, 'FILL');
      add(r, await radioDot(sel));
      const t = F('Texte', 'VERTICAL', { gap: 2 }); add(r, t, 'FILL');
      add(t, await txt(label, 'bold', 'ink', 'Libellé'), 'FILL'); add(t, await txt(sub, 'caption', 'slate', 'Détail'), 'FILL');
      if (sel && key === 'Nouvelle carte') {
        const det = F('Saisie carte', 'VERTICAL', { gap: 0, r: 8 }); add(o, det, 'FILL'); await fill(det, 'white'); await stroke(det, 'line', 1.5); det.clipsContent = true;
        const n1 = F('Numéro', 'HORIZONTAL', { gap: 8, pad: [12, 12], align: 'CENTER' }); add(det, n1, 'FILL');
        add(n1, await txt('4242 4242 4242 4242', 'priceS', 'ink', 'Valeur'), 'FILL');
        const brand = F('Marque', 'HORIZONTAL', { pad: [2, 6], r: 3 }); await fill(brand, 'night'); add(n1, brand); add(brand, await txt('VISA', 'label', 'white', 'Marque'));
        const n2 = F('Expiration et code', 'HORIZONTAL', {}); add(det, n2, 'FILL'); await stroke(n2, 'line', 1, [1, 0, 0, 0]);
        const e1 = F('Expiration', 'HORIZONTAL', { pad: [12, 12] }); add(n2, e1, 'FILL'); await stroke(e1, 'line', 1, [0, 1, 0, 0]); add(e1, await txt('08 / 29', 'priceS', 'ink', 'Valeur'));
        const e2 = F('CVC', 'HORIZONTAL', { pad: [12, 12] }); add(n2, e2, 'FILL'); add(e2, await txt('CVC', 'priceS', 'slate', 'Valeur'));
      }
      if (sel && key === 'SEPA') {
        const det = F('IBAN', 'VERTICAL', { gap: 6 }); add(o, det, 'FILL');
        add(det, await txt('IBAN', 'medium', 'ink', 'Étiquette'));
        const box = F('Champ', 'HORIZONTAL', { pad: [12, 12], r: 6 }); add(det, box, 'FILL'); await fill(box, 'white'); await stroke(box, 'line', 1.5);
        add(box, await txt('FR76 3000 6000 0112 3456 7890 189', 'priceS', 'ink', 'Valeur'));
        add(det, await txt('Mandat SEPA signé électroniquement. Prélèvement le 1er de chaque période.', 'caption', 'slate', 'Aide'), 'FILL');
      }
    }
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Moyen de paiement'; gridVariants(set, 3);
  for (const [ch] of OPTS) { const v = variant(set, { Choix: ch }); for (const [key] of OPTS) if (key !== ch) await on(find(v, 'Option ' + key), CLICK, chg(variant(set, { Choix: key }), TR.smart(0.3))); }
  SET.pay = set;
}
// --- Conversation avec l'assistant (clic sur une suggestion, l'assistant écrit puis répond)
async function bubble(parent, who, text) {
  const r = F(who === 'bot' ? 'Message assistant' : 'Message client', 'HORIZONTAL', { gap: 8, align: 'MAX', justify: who === 'bot' ? 'MIN' : 'MAX' }); add(parent, r, 'FILL');
  if (who === 'bot') add(r, svgNode('Avatar', SVG.mark, 28));
  const b = F('Bulle', 'VERTICAL', { pad: [10, 12], r: 14 }); add(r, b);
  b.topLeftRadius = who === 'bot' ? 4 : 14; b.topRightRadius = who === 'bot' ? 14 : 4;
  await fill(b, who === 'bot' ? 'mist' : 'teal');
  if (text === null) { b.paddingTop = b.paddingBottom = 12; add(b, variant(SET.dots, { Phase: '1' }).createInstance()); return r; }
  fixW(b, who === 'bot' ? 262 : 230);
  add(b, await txt(text, 'small', who === 'bot' ? 'ink' : 'white', 'Texte'), 'FILL');
  return r;
}
{
  const row = await section('Assistant · clic sur une suggestion, il écrit puis répond');
  const comps = [];
  for (let k = 1; k <= 3; k++) {
    const c = figma.createComponent(); c.name = 'Étape=' + k;
    c.layoutMode = 'VERTICAL'; c.resize(358, 300); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO'; c.itemSpacing = 12; c.fills = [];
    await bubble(c, 'bot', 'Bonjour Claire, je suis l’assistant Sentivo. Je réponds sur nos offres, la facturation et vos licences.');
    if (k === 1) {
      const q = F('Suggestions', 'HORIZONTAL', { gap: 6, pad: [0, 0, 0, 36] }); add(c, q, 'FILL'); q.layoutWrap = 'WRAP'; q.counterAxisSpacing = 6;
      for (const s of ['EDR ou XDR ?', 'Essai gratuit', 'Facture et TVA']) { const p = F('Suggestion ' + s, 'HORIZONTAL', { pad: [8, 12], r: 999 }); await fill(p, 'white'); await stroke(p, 'teal', 1.5); add(q, p); add(p, await txt(s, 'medium', 'teal', 'Libellé')); }
    }
    if (k >= 2) await bubble(c, 'me', 'EDR ou XDR, lequel choisir pour 50 postes ?');
    if (k === 2) await bubble(c, 'bot', null);
    if (k === 3) {
      await bubble(c, 'bot', 'L’EDR protège chaque poste et serveur. L’XDR ajoute la corrélation avec vos e-mails, votre cloud et votre réseau. Pour 50 postes sans équipe sécurité, EDR Pro avec le SOC 24/7 est le meilleur rapport protection/prix.');
      const q = F('Suite', 'HORIZONTAL', { gap: 6, pad: [0, 0, 0, 36] }); add(c, q, 'FILL');
      for (const s of ['Voir EDR Pro', 'Parler à un expert']) { const p = F(s, 'HORIZONTAL', { pad: [8, 12], r: 999 }); await fill(p, 'white'); await stroke(p, 'teal', 1.5); add(q, p); add(p, await txt(s, 'medium', 'teal', 'Libellé')); }
    }
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Conversation'; gridVariants(set, 3);
  await on(find(variant(set, { 'Étape': '1' }), 'Suggestion EDR ou XDR ?'), CLICK, chg(variant(set, { 'Étape': '2' }), TR.smart(0.3)));
  await on(variant(set, { 'Étape': '2' }), AFTER(1.8), chg(variant(set, { 'Étape': '3' }), TR.smart(0.4)));
  SET.chat = set;
}
// --- Bouton assistant flottant (survol : il s'ouvre)
{
  const row = await section('Bouton assistant flottant · survol');
  const comps = [];
  for (const h of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Survol=' + h;
    c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 16; c.itemSpacing = 8; c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = 28;
    await fill(c, h === 'Oui' ? 'tealDark' : 'teal'); await effect(c, 'hover');
    add(c, COMP.i_chat.createInstance());
    const l = await txt('Une question ?', 'bold', 'white', 'Libellé'); add(c, l); if (h === 'Non') l.visible = false;
    comps.push(c); add(row, c);
  }
  const set = figma.combineAsVariants(comps, row); set.name = 'Bouton assistant'; gridVariants(set, 2, 16);
  await on(variant(set, { Survol: 'Non' }), HOVER, chg(variant(set, { Survol: 'Oui' }), TR.smart(0.25)));
  SET.fab = set;
}
// --- En-têtes et pied de page
async function iconBtn(name, icon, dot) {
  const b = F(name, null, {}); b.resize(40, 40);
  const ic = COMP['i_' + icon].createInstance(); b.appendChild(ic); ic.x = 8; ic.y = 8;
  if (dot) {
    const d = F('Compteur', 'HORIZONTAL', { pad: [2, 5], r: 9, align: 'CENTER', justify: 'CENTER' }); await fill(d, 'amber'); await stroke(d, 'white', 2); d.strokeAlign = 'OUTSIDE';
    const n = await txt('2', 'label', 'night', 'Nombre'); n.letterSpacing = { value: 0, unit: 'PERCENT' }; add(d, n);
    b.appendChild(d); d.x = 22; d.y = 3;
  }
  return b;
}
{
  const row = await section('En-têtes et pied de page');
  row.layoutMode = 'VERTICAL';
  // Mobile
  let c = figma.createComponent(); c.name = 'En-tête mobile';
  c.layoutMode = 'HORIZONTAL'; c.resize(390, 64); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
  c.paddingTop = c.paddingBottom = 12; c.paddingLeft = 16; c.paddingRight = 8; c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 0;
  await fill(c, 'white'); await stroke(c, 'line', 1, [0, 0, 1, 0]);
  const lg = COMP.logo.createInstance(); lg.name = 'Logo'; add(c, lg);
  grow(c);
  add(c, await iconBtn('Bouton recherche', 'search'));
  add(c, await iconBtn('Bouton compte', 'user'));
  add(c, await iconBtn('Bouton panier', 'cart', true));
  add(c, await iconBtn('Bouton menu', 'menu'));
  add(row, c); COMP.headM = c;
  // Desktop
  c = figma.createComponent(); c.name = 'En-tête desktop';
  c.layoutMode = 'HORIZONTAL'; c.resize(1440, 72); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
  c.paddingTop = c.paddingBottom = 14; c.paddingLeft = c.paddingRight = 160; c.itemSpacing = 28; c.counterAxisAlignItems = 'CENTER';
  await fill(c, 'white'); await stroke(c, 'line', 1, [0, 0, 1, 0]);
  const lg2 = COMP.logo.createInstance(); lg2.name = 'Logo'; add(c, lg2);
  const navr = F('Navigation', 'HORIZONTAL', { gap: 22, align: 'CENTER' }); add(c, navr);
  for (const n of ['Accueil', 'Catégories', 'Recherche avancée', 'Contact']) { const it = variant(SET.nav, { 'État': 'Défaut' }).createInstance(); setTexts(it, KEY.nav, { 'Libellé': n }); it.name = 'Lien ' + n; add(navr, it); }
  const sf = F('Recherche', 'HORIZONTAL', { gap: 8, pad: [10, 12], r: 6, align: 'CENTER' }); await fill(sf, 'white'); await stroke(sf, 'line', 1.5); add(c, sf, 'FILL');
  const si = COMP.i_search.createInstance(); si.rescale(0.75); add(sf, si);
  add(sf, await txt('Rechercher EDR, XDR, SOC…', 'small', 'slate', 'Indication'));
  const lang = F('Langue', 'HORIZONTAL', { pad: [4, 8], r: 4 }); await stroke(lang, 'line', 1); add(c, lang); add(lang, await txt('FR', 'label', 'ink', 'Code'));
  add(c, await iconBtn('Bouton compte', 'user'));
  add(c, await iconBtn('Bouton panier', 'cart', true));
  add(row, c); COMP.headD = c;
  // Pied de page desktop
  c = figma.createComponent(); c.name = 'Pied de page desktop';
  c.layoutMode = 'VERTICAL'; c.resize(1440, 200); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
  c.paddingTop = 40; c.paddingBottom = 28; c.paddingLeft = c.paddingRight = 160; c.itemSpacing = 28;
  await fill(c, 'night');
  const cols = F('Colonnes', 'HORIZONTAL', { gap: 40 }); add(c, cols, 'FILL');
  const brand = F('Marque', 'VERTICAL', { gap: 12 }); add(cols, brand, 'FILL');
  const lg3 = COMP.logoDark.createInstance(); add(brand, lg3);
  add(brand, await txt('Solutions de sécurité SaaS pour les entreprises.', 'small', 'onDark', 'Accroche'));
  for (const [h, links] of [['Solutions', ['SOC', 'EDR', 'XDR', 'Cloud']], ['Aide', ['Contact', 'Assistant (FAQ)', 'Mon compte']], ['Suivre Sentivo', ['LinkedIn', 'X (Twitter)', 'YouTube']]]) {
    const col = F(h, 'VERTICAL', { gap: 8 }); add(cols, col); fixW(col, 200);
    add(col, await txt(h, 'label', 'onDark', 'Titre'));
    for (const l of links) add(col, await txt(l, 'small', 'white', l));
  }
  const legal = F('Mentions', 'HORIZONTAL', { pad: [14, 0, 0, 0] }); add(c, legal, 'FILL'); await stroke(legal, 'night2', 1, [1, 0, 0, 0]);
  add(legal, await txt('© 2027 Sentivo · CGU · Mentions légales · Confidentialité', 'caption', 'onDark', 'Légal'));
  grow(legal);
  add(legal, await txt('Paiement sécurisé par Stripe', 'caption', 'onDark', 'Paiement'));
  add(row, c); COMP.foot = c;
  // Pied de page mobile
  c = figma.createComponent(); c.name = 'Pied de page mobile';
  c.layoutMode = 'VERTICAL'; c.resize(390, 200); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
  c.paddingTop = 32; c.paddingBottom = 28; c.paddingLeft = c.paddingRight = 16; c.itemSpacing = 24;
  await fill(c, 'night');
  const mb = F('Marque', 'VERTICAL', { gap: 10 }); add(c, mb, 'FILL');
  add(mb, COMP.logoDark.createInstance());
  add(mb, await txt('Solutions de sécurité SaaS pour les entreprises. Analystes à Lyon et Montréal.', 'small', 'onDark', 'Accroche'), 'FILL');
  const mcols = F('Colonnes', 'HORIZONTAL', { gap: 16 }); add(c, mcols, 'FILL');
  for (const [h, links] of [['Solutions', ['SOC', 'EDR', 'XDR', 'Cloud']], ['Aide', ['Contact', 'Assistant (FAQ)', 'Mon compte', 'CGU']]]) {
    const col = F(h, 'VERTICAL', { gap: 8 }); add(mcols, col, 'FILL');
    add(col, await txt(h, 'label', 'onDark', 'Titre'));
    for (const l of links) add(col, await txt(l, 'small', 'white', l));
  }
  const ml = F('Mentions', 'VERTICAL', { gap: 4, pad: [14, 0, 0, 0] }); add(c, ml, 'FILL'); await stroke(ml, 'night2', 1, [1, 0, 0, 0]);
  add(ml, await txt('© 2027 Sentivo · Mentions légales · Confidentialité', 'caption', 'onDark', 'Légal'));
  add(ml, await txt('Paiement sécurisé par Stripe', 'caption', 'onDark', 'Paiement'));
  add(row, c); COMP.footM = c;
}
say('Composants créés.');

// ---------------------------------------------------------------------------
// 7. Données
// ---------------------------------------------------------------------------
const P = {
  edrPro: { cat: 'EDR', name: 'Sentivo EDR Pro', price: 'dès 7,57 € HT /appareil/mois', img: 'dash', status: 'Disponible' },
  edrEss: { cat: 'EDR', name: 'EDR Essentials', price: 'dès 4,90 € HT /appareil/mois', img: 'shieldgrid', status: 'Disponible' },
  edrSrv: { cat: 'EDR', name: 'EDR Server', price: 'dès 11,50 € HT /serveur/mois', img: 'nodes', status: 'Disponible' },
  edrMdr: { cat: 'EDR', name: 'EDR + MDR', price: 'dès 15,90 € HT /appareil/mois', img: 'radar', status: 'Maintenance' },
  edrMob: { cat: 'EDR', name: 'EDR Mobile', price: 'dès 3,20 € HT /appareil/mois', img: 'shieldgrid', status: 'Indisponible' },
  soc: { cat: 'SOC', name: 'Sentivo SOC 24/7', price: 'dès 890 € HT /mois', img: 'radar', status: 'Disponible' },
  xdr: { cat: 'XDR', name: 'XDR Enterprise', price: 'dès 14,90 € HT /utilisateur/mois', img: 'nodes', status: 'Disponible' },
  cloud: { cat: 'Cloud', name: 'Cloud Guard', price: 'dès 4,20 € HT /ressource/mois', img: 'cloud', status: 'Disponible' }
};
const CATS = [['SOC', 'Surveillance 24/7', 'radar'], ['EDR', 'Postes et serveurs', 'shieldgrid'], ['XDR', 'Détection étendue', 'nodes'], ['Cloud', 'AWS, Azure, GCP', 'cloud']];

// ---------------------------------------------------------------------------
// 8. Écrans mobiles
// ---------------------------------------------------------------------------
await figma.setCurrentPageAsync(MP);
let MX = 0;
const BG = new Map();
function mscreen(name, bg) {
  const s = F(name, 'VERTICAL', {});
  s.resize(390, 844); s.counterAxisSizingMode = 'FIXED'; s.primaryAxisSizingMode = 'AUTO';
  try { s.minHeight = 844; } catch (e) {}
  s.clipsContent = true;
  MP.appendChild(s); s.x = MX; s.y = 0; MX += 470;
  BG.set(s, bg || 'mist');
  return s;
}
function overlayFrame(name, sheet) {
  const s = F(name, sheet ? 'VERTICAL' : null, { clip: true });
  s.resize(390, 844);
  if (sheet) { s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'FIXED'; s.primaryAxisAlignItems = 'MAX'; }
  MP.appendChild(s);
  return s;
}
const M = {
  home: mscreen('M01 · Accueil'), cat: mscreen('M02 · Catégorie EDR'), prod: mscreen('M03 · Fiche produit'),
  search: mscreen('M04 · Recherche'), cart: mscreen('M05 · Panier'), acc: mscreen('M06 · Checkout · Compte', 'white'),
  code: mscreen('M07 · Checkout · Code', 'white'), bill: mscreen('M08 · Checkout · Facturation', 'white'), pay: mscreen('M09 · Checkout · Paiement', 'white'),
  wait: mscreen('M10 · Paiement en cours', 'white'), done: mscreen('M11 · Confirmation', 'white'), login: mscreen('M12 · Connexion', 'white'),
  sub: mscreen('M13 · Mes abonnements'), contact: mscreen('M14 · Contact et FAQ'),
  forgot: mscreen('M15 · Mot de passe oublié', 'white'), sent: mscreen('M16 · Lien envoyé', 'white'), newpw: mscreen('M17 · Nouveau mot de passe', 'white'),
  e404: mscreen('M18 · Erreur 404'), rtl: mscreen('M19 · Accueil en arabe (RTL)'),
  menu: overlayFrame('M20 · Menu (superposition)'), filters: overlayFrame('M21 · Filtres (superposition)', true), chat: overlayFrame('M22 · Assistant (superposition)', true)
};
async function header(s) {
  await fill(s, BG.get(s));
  const h = COMP.headM.createInstance(); h.name = 'En-tête';
  add(s, h, 'FILL');
  try { h.scrollBehavior = 'STICKY_SCROLLS'; } catch (e) {}
  await go(find(h, 'Logo'), M.home, TR.pushBack());
  await go(find(h, 'Bouton recherche'), M.search);
  await go(find(h, 'Bouton compte'), M.login);
  await go(find(h, 'Bouton panier'), M.cart);
  await on(find(h, 'Bouton menu'), CLICK, ovl(M.menu, TR.fromLeft()));
  const body = F('Contenu', 'VERTICAL', { gap: 24, pad: [16, 16, 40, 16] });
  add(s, body, 'FILL');
  return body;
}
async function backLink(body, label) {
  const b = F('Retour', 'HORIZONTAL', { gap: 4, align: 'CENTER' }); add(body, b);
  const ic = COMP.i_back.createInstance(); ic.rescale(0.75); add(b, ic);
  add(b, await txt(label, 'medium', 'teal', 'Libellé'));
  await back(b);
  return b;
}
async function sectionTitle(body, t) { return add(body, await txt(t, 'h2', 'ink'), 'FILL'); }
function grid2(body, name) { const g = F(name, 'HORIZONTAL', { gap: 16 }); add(body, g, 'FILL'); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 16; return g; }

function mfooter(s) { const f = COMP.footM.createInstance(); f.name = 'Pied de page'; add(s, f, 'FILL'); return f; }
async function fab(s) {
  const f = variant(SET.fab, { Survol: 'Non' }).createInstance(); f.name = 'Bouton assistant';
  absolute(s, f, 390 - 16 - 56, 844 - 24 - 56); f.constraints = { horizontal: 'MAX', vertical: 'MAX' };
  try { f.scrollBehavior = 'FIXED'; } catch (e) {}
  await on(f, CLICK, ovl(M.chat, TR.up()));
  return f;
}
async function statsBlock(parent, dark) {
  const st = F('Chiffres clés', 'HORIZONTAL', { gap: 0, pad: [16, 4], r: 12 }); add(parent, st, 'FILL');
  await fill(st, 'night');
  const DATA = [['< 15 min', 'prise en charge P1'], ['24/7', 'analystes SOC'], ['99,9 %', 'disponibilité']];
  for (let i = 0; i < DATA.length; i++) {
    const k = F(DATA[i][0], 'VERTICAL', { gap: 2, align: 'CENTER', pad: [0, 4] }); add(st, k, 'FILL');
    if (i) await stroke(k, 'night2', 1, [0, 0, 0, 1]);
    const v = await txt(DATA[i][0], 'priceS', 'tealLight', 'Valeur'); v.fontSize = 18; add(k, v);
    add(k, await txt(DATA[i][1], 'caption', 'onDark', 'Libellé'));
  }
  return st;
}
// M01 Accueil
{
  const b = await header(M.home);
  const car = SET.carM.children[0].createInstance(); car.name = 'Carrousel'; add(b, car);
  await go(car, M.prod);
  const ft = F('Texte fixe', 'VERTICAL', { gap: 6 }); add(b, ft, 'FILL');
  add(ft, await txt('La cybersécurité de niveau SOC, sans équipe dédiée.', 'h3', 'ink', 'Titre'), 'FILL');
  add(ft, await txt('Choisissez votre protection, activez-la en ligne et pilotez vos licences depuis votre espace client.', 'small', 'slate', 'Texte'), 'FILL');
  await sectionTitle(b, 'Nos solutions');
  const g = grid2(b, 'Grille catégories');
  for (const [n, s, im] of CATS) { const t = tile('Mobile', n, s, im); add(g, t); await go(t, M.cat); }
  await sectionTitle(b, 'Les Top Produits du moment');
  const g2 = grid2(b, 'Grille produits');
  for (const p of [P.edrPro, P.soc, P.xdr, P.cloud]) { const c = card('Mobile', p); add(g2, c); await go(c, M.prod); }
  await statsBlock(b);
  const cta = F('Bandeau expert', 'VERTICAL', { gap: 10, pad: [18, 18], r: 12 }); add(b, cta, 'FILL'); await fill(cta, 'teal50'); await stroke(cta, 'teal', 1);
  add(cta, await txt('Pas sûr de votre choix ?', 'h3', 'ink', 'Titre'), 'FILL');
  add(cta, await txt('L’assistant compare les offres en 30 secondes. Un expert humain prend le relais si besoin.', 'small', 'slate', 'Texte'), 'FILL');
  const cb = await button('Poser une question', 'Secondaire'); add(cta, cb); await on(cb, CLICK, ovl(M.chat, TR.up()));
  mfooter(M.home);
  await fab(M.home);
}
// M02 Catégorie
{
  const b = await header(M.cat);
  await backLink(b, 'Accueil');
  const hero = F('Bannière', null, { clip: true, r: 12 }); hero.resize(358, 200); add(b, hero, 'FILL');
  const hv = pic('Visuel', 'shieldgrid', 358, 200); hero.appendChild(hv); hv.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
  const ht = await txt('EDR', 'display', 'white', 'Nom'); hero.appendChild(ht); ht.x = 16; ht.y = 200 - ht.height - 12;
  add(b, await txt('Protection des postes et des serveurs : détection comportementale, isolement à distance et remise en état après une attaque.', 'body', 'ink', 'Description'), 'FILL');
  const tb = F('Barre d’outils', 'HORIZONTAL', { align: 'CENTER' }); add(b, tb, 'FILL');
  add(tb, await txt('5 services', 'small', 'slate', 'Nombre')); grow(tb);
  const sel = F('Tri', 'HORIZONTAL', { pad: [8, 12], r: 6, gap: 6 }); await fill(sel, 'white'); await stroke(sel, 'line', 1.5); add(tb, sel); add(sel, await txt('Pertinence ▾', 'medium', 'ink', 'Libellé'));
  const list = F('Liste', 'VERTICAL', { gap: 8 }); add(b, list, 'FILL');
  for (const p of [P.edrPro, P.edrEss, P.edrSrv, P.edrMdr, P.edrMob]) { const r = listRow(p); add(list, r, 'FILL'); if (p.status !== 'Indisponible') await go(r, M.prod); }
  mfooter(M.cat);
}
// M03 Fiche produit
{
  const b = await header(M.prod);
  b.itemSpacing = 18;
  await backLink(b, 'EDR');
  const gal = SET.gal.children[0].createInstance(); gal.name = 'Galerie'; add(b, gal);
  const id = F('Identité', 'VERTICAL', { gap: 8 }); add(b, id, 'FILL');
  add(id, await txt('EDR · Protection des terminaux', 'label', 'teal', 'Catégorie'), 'FILL');
  add(id, await txt('Sentivo EDR Pro', 'h1', 'ink', 'Nom'), 'FILL');
  add(id, badge('Disponible'));
  add(b, await txt('Protège chaque poste et serveur contre les rançongiciels et les attaques avancées. Une machine suspecte est isolée automatiquement, puis remise en état en un clic.', 'body', 'ink', 'Description'), 'FILL');
  const trust = F('Garanties', 'HORIZONTAL', { gap: 6 }); add(b, trust, 'FILL');
  for (const t of ['ISO 27001', 'Hébergé en UE', 'Support 24/7']) { const x = F(t, 'HORIZONTAL', { pad: [6, 8], r: 4 }); await fill(x, 'white'); await stroke(x, 'line', 1); add(trust, x); add(x, await txt(t, 'label', 'slate', 'Libellé')); }
  const pb = variant(SET.price, { 'Période': 'Annuel', Appareils: '50' }).createInstance(); pb.name = 'Bloc prix'; add(b, pb, 'FILL');
  const cta = F('Actions', 'VERTICAL', { gap: 10 }); add(b, cta, 'FILL');
  const b1 = await button("S'abonner maintenant"); add(cta, b1, 'FILL'); await go(b1, M.cart);
  const b2 = await button('Essayer 30 jours gratuitement', 'Secondaire'); add(cta, b2, 'FILL'); await go(b2, M.acc);
  add(cta, await txt('Compte entreprise requis. Paiement par carte ou SEPA via Stripe.', 'caption', 'slate', 'Mention'), 'FILL');
  await sectionTitle(b, 'Caractéristiques techniques');
  const spec = F('Caractéristiques', 'VERTICAL', { r: 10 }); await fill(spec, 'white'); await stroke(spec, 'line', 1); spec.clipsContent = true; add(b, spec, 'FILL');
  const SPECS = [['Systèmes', 'Windows, macOS, Linux'], ['Intégrations', 'Splunk, Microsoft Sentinel, API REST'], ['Rétention', '90 jours de télémétrie'], ['SLA', 'Prise en charge P1 < 15 min'], ['Support', '24/7, français et anglais']];
  for (let i = 0; i < SPECS.length; i++) {
    const r = F(SPECS[i][0], 'HORIZONTAL', { gap: 12, pad: [10, 12] }); add(spec, r, 'FILL');
    if (i) await stroke(r, 'line', 1, [1, 0, 0, 0]);
    const k = await txt(SPECS[i][0], 'medium', 'slate', 'Clé'); add(r, k); k.resize(100, k.height); k.textAutoResize = 'HEIGHT';
    add(r, await txt(SPECS[i][1], 'small', 'ink', 'Valeur'), 'FILL');
  }
  await sectionTitle(b, 'Services similaires');
  const sc = F('Défilement horizontal', 'HORIZONTAL', { gap: 12, clip: true }); add(b, sc, 'FILL');
  sc.primaryAxisSizingMode = 'FIXED';
  try { sc.overflowDirection = 'HORIZONTAL'; } catch (e) {}
  for (const p of [P.edrEss, P.edrSrv, P.xdr, P.soc, P.cloud, P.edrMob]) { const c = card('Mobile', p); add(sc, c); if (p.status !== 'Indisponible') await go(c, M.prod, TR.fade()); }
  mfooter(M.prod);
  await fab(M.prod);
}
// M04 Recherche
{
  await fill(M.search, 'mist');
  const h = COMP.headM.createInstance(); h.name = 'En-tête'; add(M.search, h, 'FILL');
  try { h.scrollBehavior = 'STICKY_SCROLLS'; } catch (e) {}
  await go(find(h, 'Logo'), M.home, TR.pushBack()); await go(find(h, 'Bouton panier'), M.cart); await go(find(h, 'Bouton compte'), M.login);
  await on(find(h, 'Bouton menu'), CLICK, ovl(M.menu, TR.fromLeft()));
  const b = F('Contenu', 'VERTICAL', { gap: 16, pad: [16, 16, 40, 16] }); add(M.search, b, 'FILL');
  const sf = field('Rechercher un service', 'ransomware', '', 'Focus'); add(b, sf, 'FILL');
  const chips = F('Filtres actifs', 'HORIZONTAL', { gap: 6 }); add(b, chips, 'FILL'); chips.layoutWrap = 'WRAP'; chips.counterAxisSpacing = 6;
  const cf = chip('Filtres · 2', true); add(chips, cf);
  await on(cf, CLICK, ovl(M.filters, TR.up()));
  add(chips, chip('EDR', true)); add(chips, chip('XDR', true)); add(chips, chip('Disponibles', true));
  const tb = F('Barre d’outils', 'HORIZONTAL', { align: 'CENTER' }); add(b, tb, 'FILL');
  add(tb, await txt('4 résultats en 38 ms', 'small', 'slate', 'Nombre')); grow(tb);
  const sel = F('Tri', 'HORIZONTAL', { pad: [8, 12], r: 6 }); await fill(sel, 'white'); await stroke(sel, 'line', 1.5); add(tb, sel); add(sel, await txt('Prix croissant ▾', 'medium', 'ink', 'Libellé'));
  const list = F('Résultats', 'VERTICAL', { gap: 8 }); add(b, list, 'FILL');
  for (const p of [P.edrEss, P.edrPro, P.xdr, { cat: 'XDR', name: 'XDR Pro', price: 'dès 18,00 € HT /utilisateur/mois', img: 'radar', status: 'Disponible' }]) { const r = listRow(p); add(list, r, 'FILL'); await go(r, M.prod); }
}
// M05 Panier
{
  const b = await header(M.cart);
  b.itemSpacing = 14;
  const tt = F('Titre', 'HORIZONTAL', { align: 'BASELINE' }); add(b, tt, 'FILL');
  add(tt, await txt('Panier', 'h1', 'ink', 'Titre')); grow(tt); add(tt, await txt('2 services', 'small', 'slate', 'Nombre'));
  const al = alertBox('Info', 'Un compte entreprise est nécessaire pour payer. Connectez-vous : votre panier sera conservé.'); add(b, al, 'FILL');
  await go(al, M.login);
  for (const [nm, per, qtyTxt, calc, tot] of [['Sentivo EDR Pro', 'Annuel (−15 %) ▾', '50 appareils', '7,57 € × 50 × 12 mois', '4 542,00 €'], ['Sentivo SOC 24/7', 'Mensuel ▾', 'Forfait entreprise', '890,00 € × 1 mois', '890,00 €']]) {
    const it = F('Article · ' + nm, 'VERTICAL', { gap: 10, pad: [12, 12], r: 10 }); await fill(it, 'white'); await stroke(it, 'line', 1); add(b, it, 'FILL');
    const top = F('Haut', 'HORIZONTAL', { align: 'MIN' }); add(it, top, 'FILL');
    const nmw = F('Nom', 'VERTICAL', { gap: 4 }); add(top, nmw); add(nmw, await txt(nm, 'bold', 'ink', 'Nom')); add(nmw, badge('Disponible'));
    grow(top); add(top, await txt('Retirer', 'caption', 'slate', 'Retirer'));
    const ctl = F('Options', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(it, ctl, 'FILL');
    const sel = F('Durée', 'HORIZONTAL', { pad: [8, 10], r: 6 }); await fill(sel, 'white'); await stroke(sel, 'line', 1.5); add(ctl, sel); add(sel, await txt(per, 'medium', 'ink', 'Libellé'));
    add(ctl, await txt(qtyTxt, 'small', 'slate', 'Quantité'));
    const sum = F('Somme', 'HORIZONTAL', { align: 'CENTER' }); add(it, sum, 'FILL');
    add(sum, await txt(calc, 'caption', 'slate', 'Calcul')); grow(sum); add(sum, await txt(tot, 'priceS', 'ink', 'Total'));
  }
  const tots = F('Totaux', 'VERTICAL', { gap: 6, pad: [14, 14], r: 10 }); await fill(tots, 'white'); await stroke(tots, 'line', 1); add(b, tots, 'FILL');
  for (const [l, v, strong] of [['Sous-total HT', '5 432,00 €'], ['TVA (20 %)', '1 086,40 €'], ['À payer aujourd’hui TTC', '6 518,40 €', true]]) {
    const r = F(l, 'HORIZONTAL', { align: 'CENTER' }); add(tots, r, 'FILL');
    add(r, await txt(l, strong ? 'bold' : 'small', strong ? 'ink' : 'slate', 'Libellé')); grow(r); add(r, await txt(v, strong ? 'h3' : 'priceS', 'ink', 'Montant'));
  }
  const bt = await button('Passer à la caisse'); add(b, bt, 'FILL'); await go(bt, M.acc);
  const lk = F('Paiement sécurisé', 'HORIZONTAL', { gap: 6, align: 'CENTER', justify: 'CENTER' }); add(b, lk, 'FILL');
  const li = COMP.i_lock.createInstance(); li.rescale(0.6); add(lk, li);
  add(lk, await txt('Paiement sécurisé par Stripe · carte ou SEPA', 'caption', 'slate', 'Texte'));
  const toast = variant(SET.toast, { 'État': 'Entrée' }).createInstance(); toast.name = 'Notification';
  absolute(M.cart, toast, 16, 70); try { toast.scrollBehavior = 'FIXED'; } catch (e) {}
}
// En-tête du tunnel de paiement (sans navigation qui distrait)
async function checkoutHead(s, step, title) {
  await fill(s, BG.get(s));
  const h = F('En-tête tunnel', 'HORIZONTAL', { pad: [16, 16], align: 'CENTER' }); add(s, h, 'FILL');
  await stroke(h, 'line', 1, [0, 0, 1, 0]); await fill(h, 'white');
  try { h.scrollBehavior = 'STICKY_SCROLLS'; } catch (e) {}
  const lg = COMP.logo.createInstance(); add(h, lg); grow(h);
  const li = COMP.i_lock.createInstance(); li.rescale(0.6); add(h, li);
  add(h, await txt(' Paiement sécurisé', 'caption', 'slate', 'Sécurité'));
  const b = F('Contenu', 'VERTICAL', { gap: 18, pad: [16, 16, 40, 16] }); add(s, b, 'FILL');
  if (step) add(b, steps(step), 'FILL');
  if (title) add(b, await txt(title, 'h1', 'ink', 'Titre'), 'FILL');
  return b;
}
// M06 Compte
{
  const b = await checkoutHead(M.acc, 1, 'Créez votre compte');
  add(b, await txt('Il vous servira à retrouver vos licences, factures et renouvellements.', 'small', 'slate', 'Intro'), 'FILL');
  const fm = F('Formulaire', 'VERTICAL', { gap: 14 }); add(b, fm, 'FILL');
  add(fm, field('Prénom et nom', 'Claire Martin', ''), 'FILL');
  add(fm, field('E-mail professionnel', 'claire.martin@exemple-industrie.fr', ''), 'FILL');
  add(fm, field('Mot de passe', '••••••••••••', '8 caractères minimum, avec majuscule, chiffre et caractère spécial.'), 'FILL');
  add(fm, checkbox('J’accepte les CGU et la politique de confidentialité', true));
  const bt = await button('Créer mon compte'); add(b, bt, 'FILL'); await go(bt, M.code);
  const al = F('Déjà client', 'HORIZONTAL', { gap: 4, justify: 'CENTER' }); add(b, al, 'FILL');
  add(al, await txt('Déjà client ?', 'small', 'slate', 'Texte'));
  const lnk = await txt('Se connecter', 'small', 'teal', 'Lien'); lnk.textDecoration = 'UNDERLINE'; add(al, lnk); await go(lnk, M.login);
}
// M07 Code
{
  const b = await checkoutHead(M.code, 1, 'Vérifiez votre e-mail');
  add(b, await txt('Nous avons envoyé un code à 6 chiffres à claire.martin@exemple-industrie.fr.', 'body', 'ink', 'Intro'), 'FILL');
  const otp = F('Code', 'HORIZONTAL', { gap: 8 }); add(b, otp, 'FILL');
  for (const [i, d] of ['4', '8', '2', '9', '1', '6'].entries()) {
    const c = F('Chiffre ' + (i + 1), 'HORIZONTAL', { r: 8, align: 'CENTER', justify: 'CENTER' }); add(otp, c, 'FILL'); c.resize(c.width, 56); c.layoutSizingVertical = 'FIXED';
    await fill(c, 'white'); await stroke(c, i === 5 ? 'teal' : 'line', i === 5 ? 2 : 1.5);
    add(c, await txt(d, 'h2', 'ink', 'Chiffre'));
  }
  add(b, await txt('Code valable 10 minutes. Renvoyer le code', 'caption', 'slate', 'Aide'), 'FILL');
  const bt = await button('Continuer'); add(b, bt, 'FILL'); await go(bt, M.bill);
  add(b, alertBox('Info', 'Pas d’achat sans compte : vos licences, factures et renouvellements y sont rattachés.'), 'FILL');
}
// M08 Facturation
{
  const b = await checkoutHead(M.bill, 2, 'Adresse de facturation');
  add(b, await txt('Entreprise', 'label', 'slate', 'Section'), 'FILL');
  add(b, field('Raison sociale', 'Exemple Industrie SAS', ''), 'FILL');
  const two = F('SIREN et TVA', 'HORIZONTAL', { gap: 10 }); add(b, two, 'FILL');
  add(two, field('SIREN', '812 345 678', ''), 'FILL'); add(two, field('N° TVA', 'FR32812345678', ''), 'FILL');
  add(b, await txt('Contact de facturation', 'label', 'slate', 'Section'), 'FILL');
  const two2 = F('Prénom et nom', 'HORIZONTAL', { gap: 10 }); add(b, two2, 'FILL');
  add(two2, field('Prénom', 'Claire', ''), 'FILL'); add(two2, field('Nom', 'Martin', ''), 'FILL');
  add(b, field('Adresse', '48 quai Perrache, Bâtiment B', ''), 'FILL');
  const two3 = F('Ville', 'HORIZONTAL', { gap: 10 }); add(b, two3, 'FILL');
  add(two3, field('Code postal', '69002', ''), 'FILL'); add(two3, field('Ville', 'Lyon', ''), 'FILL');
  add(b, field('Pays', 'France ▾', ''), 'FILL');
  add(b, field('Mobile (facultatif)', '+33 6 12 34 56 78', 'Utilisé seulement pour les alertes de facturation.'), 'FILL');
  const bt = await button('Continuer vers le paiement'); add(b, bt, 'FILL'); await go(bt, M.pay);
}
// M09 Paiement
{
  const b = await checkoutHead(M.pay, 3, 'Moyen de paiement');
  const pm = variant(SET.pay, { Choix: 'Carte enregistrée' }).createInstance(); pm.name = 'Moyen de paiement'; add(b, pm, 'FILL');
  const recap = F('Récapitulatif', 'VERTICAL', { gap: 6, pad: [14, 14], r: 10 }); await fill(recap, 'white'); await stroke(recap, 'line', 1); add(b, recap, 'FILL');
  for (const [l, v, s] of [['EDR Pro · annuel · 50 appareils', '4 542,00 €'], ['SOC 24/7 · mensuel', '890,00 €'], ['TVA (20 %)', '1 086,40 €'], ['Total TTC', '6 518,40 €', true]]) {
    const r = F(l, 'HORIZONTAL', { align: 'CENTER' }); add(recap, r, 'FILL'); add(r, await txt(l, s ? 'bold' : 'small', s ? 'ink' : 'slate', 'Libellé')); grow(r); add(r, await txt(v, 'priceS', 'ink', 'Montant'));
  }
  add(b, checkbox('J’accepte les CGV et le renouvellement automatique', true));
  const bt = await button("Confirmer l'achat"); add(b, bt, 'FILL'); await go(bt, M.wait, TR.fade());
  const lk = F('Sécurité', 'HORIZONTAL', { gap: 6, align: 'CENTER', justify: 'CENTER' }); add(b, lk, 'FILL');
  const li = COMP.i_lock.createInstance(); li.rescale(0.6); add(lk, li);
  add(lk, await txt('Sentivo ne voit jamais votre numéro de carte.', 'caption', 'slate', 'Texte'));
}
// M10 Paiement en cours → M11 Confirmation (animation automatique)
async function checkMark(size, op) {
  const c = F('Validation', 'HORIZONTAL', { r: size / 2, align: 'CENTER', justify: 'CENTER' }); fixWH(c, size, size);
  await fill(c, 'ok');
  const ck = svgNode('Coche', SVG.check, size * 0.55); add(c, ck);
  c.opacity = op;
  return c;
}
{
  await fill(M.wait, 'white');
  const b = F('Contenu', 'VERTICAL', { gap: 20, pad: [260, 24, 40, 24], align: 'CENTER' }); add(M.wait, b, 'FILL');
  const pu = variant(SET.pulse, { Phase: '1' }).createInstance(); pu.name = 'Pulsation'; add(b, pu);
  add(b, await txt('Paiement en cours', 'h2', 'ink', 'Titre'));
  add(b, variant(SET.dots, { Phase: '1' }).createInstance());
  const tx = await txt('Votre banque peut vous demander une validation 3-D Secure. Ne fermez pas cette page.', 'small', 'slate', 'Texte'); tx.textAlignHorizontal = 'CENTER'; add(b, tx, 'FILL');
  add(b, await checkMark(24, 0));
  await on(M.wait, AFTER(1.8), nav(M.done, TR.smart(0.5)));
}
{
  await fill(M.done, 'white');
  const b = F('Contenu', 'VERTICAL', { gap: 16, pad: [48, 16, 40, 16], align: 'CENTER' }); add(M.done, b, 'FILL');
  add(b, await checkMark(80, 1));
  add(b, await txt('Merci, c’est confirmé', 'h1', 'ink', 'Titre'));
  add(b, await txt('Commande SNT-2026-01482 · 6 518,40 € TTC', 'small', 'slate', 'Numéro'));
  const tl = F('Et maintenant', 'VERTICAL', { gap: 12, pad: [16, 16], r: 10 }); await fill(tl, 'mist'); add(b, tl, 'FILL');
  add(tl, await txt('Et maintenant ?', 'h3', 'ink', 'Titre'));
  for (const [t, s, done] of [['Paiement accepté', 'Facture envoyée par e-mail', true], ['Licences créées', '50 EDR Pro · 1 SOC 24/7', true], ['Déployer l’agent', 'Lien d’installation dans votre console', false], ['Appel d’accueil SOC', 'Un analyste vous contacte sous 24 h ouvrées', false]]) {
    const r = F(t, 'HORIZONTAL', { gap: 10, align: 'MIN' }); add(tl, r, 'FILL');
    const d = figma.createEllipse(); d.name = 'Repère'; d.resize(14, 14); if (done) await fill(d, 'teal'); else { await fill(d, 'white'); await stroke(d, 'teal', 2); } add(r, d);
    const tt = F('Texte', 'VERTICAL', { gap: 2 }); add(r, tt, 'FILL'); add(tt, await txt(t, 'bold', 'ink', 'Étape'), 'FILL'); add(tt, await txt(s, 'caption', 'slate', 'Détail'), 'FILL');
  }
  const b1 = await button('Voir mes abonnements'); add(b, b1, 'FILL'); await go(b1, M.sub, TR.fade());
  const b2 = await button('Retour à l’accueil', 'Fantôme'); add(b, b2, 'FILL'); await go(b2, M.home, TR.pushBack());
}
// M12 Connexion
{
  const b = await header(M.login);
  add(b, alertBox('Info', 'Connectez-vous pour accéder à Mes abonnements. Vous y serez redirigé ensuite.'), 'FILL');
  add(b, await txt('Connexion', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, alertBox('Erreur', 'E-mail ou mot de passe incorrect. Mot de passe oublié ?'), 'FILL');
  add(b, field('E-mail professionnel', 'claire.martin@exemple-industrie.fr', ''), 'FILL');
  add(b, field('Mot de passe', '••••••••••', '', 'Erreur'), 'FILL');
  const r = F('Options', 'HORIZONTAL', { align: 'CENTER' }); add(b, r, 'FILL');
  add(r, checkbox('Se souvenir de moi', true)); grow(r);
  const fg = await txt('Mot de passe oublié ?', 'small', 'teal', 'Lien'); fg.textDecoration = 'UNDERLINE'; add(r, fg); await go(fg, M.forgot);
  const bt = await button('Se connecter'); add(b, bt, 'FILL'); await go(bt, M.sub);
  const al = F('Créer un compte', 'HORIZONTAL', { gap: 4, justify: 'CENTER' }); add(b, al, 'FILL');
  add(al, await txt('Pas encore de compte ?', 'small', 'slate', 'Texte'));
  const lnk = await txt('Créer un compte', 'small', 'teal', 'Lien'); lnk.textDecoration = 'UNDERLINE'; add(al, lnk); await go(lnk, M.acc);
}
// M20 Menu (superposition depuis la gauche)
{
  await fill(M.menu, 'night', 0.45);
  const dim = rect('Zone de fermeture', 390, 844); dim.fills = [{ type: 'SOLID', color: rgb('#000000'), opacity: 0 }]; M.menu.appendChild(dim); await close(dim);
  const p = F('Panneau', 'VERTICAL', { gap: 4, pad: [16, 20] }); M.menu.appendChild(p); fixWH(p, 300, 844); await fill(p, 'white');
  const top = F('Haut', 'HORIZONTAL', { align: 'CENTER', pad: [0, 0, 16, 0] }); add(p, top, 'FILL');
  add(top, COMP.logo.createInstance()); grow(top);
  const x = COMP.i_close.createInstance(); add(top, x); await close(x);
  const links = [['Accueil', M.home], ['SOC', M.cat], ['EDR', M.cat], ['XDR', M.cat], ['Cloud', M.cat], ['Recherche avancée', M.search], ['Mes abonnements', M.sub], ['Contact et FAQ', M.contact], ['Panier', M.cart]];
  for (const [l, d] of links) {
    const it = F(l, 'HORIZONTAL', { pad: [12, 8], r: 6 }); add(p, it, 'FILL');
    add(it, await txt(l, ['SOC', 'EDR', 'XDR', 'Cloud'].includes(l) ? 'medium' : 'h3', 'ink', 'Libellé'));
    if (['SOC', 'EDR', 'XDR', 'Cloud'].includes(l)) it.paddingLeft = 24;
    await go(it, d, TR.fade());
  }
  const hr = rect('Séparateur', 260, 1); await fill(hr, 'line'); add(p, hr, 'FILL');
  const as = F('Assistant', 'HORIZONTAL', { gap: 10, pad: [12, 12], r: 8, align: 'CENTER' }); add(p, as, 'FILL'); await fill(as, 'teal');
  add(as, COMP.i_chat.createInstance()); add(as, await txt('Poser une question à l’assistant', 'bold', 'white', 'Libellé'), 'FILL');
  await on(as, CLICK, ovl(M.chat, TR.up()));
  for (const l of ['CGU', 'Mentions légales', 'LinkedIn · X · YouTube']) add(p, await txt(l, 'small', 'slate', l), 'FILL');
  const lang = F('Langue', 'HORIZONTAL', { gap: 6, pad: [12, 0] }); add(p, lang);
  add(lang, chip('Français', true)); add(lang, chip('English', false));
}
// M21 Filtres (superposition depuis le bas)
{
  await fill(M.filters, 'night', 0.45);
  const dim = rect('Zone de fermeture', 390, 844); dim.fills = [{ type: 'SOLID', color: rgb('#000000'), opacity: 0 }]; absolute(M.filters, dim, 0, 0); await close(dim);
  const p = F('Panneau', 'VERTICAL', { gap: 14, pad: [10, 16, 24, 16] }); add(M.filters, p, 'FILL'); await fill(p, 'white');
  p.topLeftRadius = 16; p.topRightRadius = 16;
  const grab = rect('Poignée', 40, 4, 2); await fill(grab, 'line'); add(p, grab); p.counterAxisAlignItems = 'CENTER';
  const top = F('Haut', 'HORIZONTAL', { align: 'CENTER' }); add(p, top, 'FILL');
  add(top, await txt('Filtres', 'h2', 'ink', 'Titre')); grow(top); add(top, await txt('Tout effacer', 'medium', 'teal', 'Effacer'));
  add(p, await txt('Rechercher dans', 'bold', 'ink', 'Groupe'), 'FILL');
  const cr = F('Champs', 'HORIZONTAL', { gap: 6 }); add(p, cr, 'FILL'); add(cr, chip('Titre', true)); add(cr, chip('Description', true)); add(cr, chip('Caractéristiques', false));
  add(p, await txt('Catégories', 'bold', 'ink', 'Groupe'), 'FILL');
  const cats = F('Catégories', 'VERTICAL', { gap: 10 }); add(p, cats, 'FILL');
  for (const [c, o] of [['SOC', false], ['EDR', true], ['XDR', true], ['Cloud', false]]) add(cats, checkbox(c, o));
  add(p, await txt('Prix par licence et par mois', 'bold', 'ink', 'Groupe'), 'FILL');
  const sl = F('Curseur', null, {}); sl.resize(358, 24); add(p, sl, 'FILL');
  const trk = rect('Rail', 340, 4, 2); await fill(trk, 'line'); sl.appendChild(trk); trk.x = 9; trk.y = 10;
  const act = rect('Plage', 160, 4, 2); await fill(act, 'teal'); sl.appendChild(act); act.x = 50; act.y = 10;
  for (const xx of [41, 201]) { const k = figma.createEllipse(); k.name = 'Poignée'; k.resize(18, 18); k.x = xx; k.y = 3; await fill(k, 'white'); await stroke(k, 'teal', 2); sl.appendChild(k); }
  const lab = F('Bornes', 'HORIZONTAL', {}); add(p, lab, 'FILL'); add(lab, await txt('2 € HT', 'priceS', 'slate', 'Min')); grow(lab); add(lab, await txt('20 € HT', 'priceS', 'slate', 'Max'));
  const av = F('Disponibles', 'HORIZONTAL', { align: 'CENTER' }); add(p, av, 'FILL'); add(av, await txt('Uniquement les services disponibles', 'bold', 'ink', 'Libellé')); grow(av); add(av, toggle(true));
  const bt = await button('Voir 4 résultats'); add(p, bt, 'FILL'); await close(bt);
}
// Carte d'abonnement (espace client)
async function subCard(parent, d, iw) {
  const c = F('Abonnement · ' + d.name, 'VERTICAL', { gap: 14, pad: [16, 16], r: 12 }); add(parent, c, 'FILL');
  await fill(c, 'white'); await stroke(c, 'line', 1); await effect(c, 'card');
  const top = F('Haut', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(c, top, 'FILL');
  add(top, pic('Visuel', d.img, 44, 44, 8));
  const nm = F('Nom', 'VERTICAL', { gap: 2 }); add(top, nm, 'FILL');
  add(nm, await txt(d.name, 'h3', 'ink', 'Nom'), 'FILL'); add(nm, await txt(d.plan, 'caption', 'slate', 'Formule'), 'FILL');
  const bd = badge('Disponible', d.state || 'Actif'); add(top, bd);
  const u = F('Licences', 'VERTICAL', { gap: 6 }); add(c, u, 'FILL');
  const ur = F('Légende', 'HORIZONTAL', { align: 'CENTER' }); add(u, ur, 'FILL');
  add(ur, await txt(d.unit, 'small', 'slate', 'Libellé')); grow(ur); add(ur, await txt(d.used + ' / ' + d.total, 'priceS', 'ink', 'Valeur'));
  const track = F('Jauge', null, { r: 4, clip: true }); track.resize(iw, 8); await fill(track, 'track'); add(u, track);
  const ratio = d.used / d.total;
  const used = rect('Utilisé', Math.max(4, iw * ratio), 8, 4); await fill(used, ratio > 0.9 ? 'amber' : 'teal'); track.appendChild(used);
  const rn = F('Renouvellement', 'HORIZONTAL', { gap: 10, align: 'CENTER', pad: [12, 0, 0, 0] }); add(c, rn, 'FILL'); await stroke(rn, 'line', 1, [1, 0, 0, 0]);
  const rt = F('Texte', 'VERTICAL', { gap: 2 }); add(rn, rt, 'FILL');
  add(rt, await txt('Renouvellement automatique', 'bold', 'ink', 'Libellé'), 'FILL'); add(rt, await txt(d.renew, 'caption', 'slate', 'Date'), 'FILL');
  add(rn, toggle(d.auto));
  const acts = F('Actions', 'HORIZONTAL', { gap: 8 }); add(c, acts, 'FILL');
  add(acts, await button('Gérer', 'Secondaire'), 'FILL'); add(acts, await button('Factures', 'Fantôme'), 'FILL');
  return c;
}
const SUBS = [
  { name: 'Sentivo EDR Pro', plan: 'Annuel · 7,57 € HT /appareil/mois', img: 'dash', unit: 'Appareils protégés', used: 42, total: 50, renew: 'Le 30/11/2027 · 4 542,00 € HT', auto: true },
  { name: 'Sentivo SOC 24/7', plan: 'Mensuel · forfait entreprise', img: 'radar', unit: 'Alertes qualifiées ce mois', used: 118, total: 125, renew: 'Le 30/12/2026 · 890,00 € HT', auto: false }
];
// M13 Mes abonnements
{
  const b = await header(M.sub);
  b.itemSpacing = 16;
  add(b, await txt('Bonjour Claire', 'label', 'teal', 'Accroche'), 'FILL');
  add(b, await txt('Mes abonnements', 'h1', 'ink', 'Titre'), 'FILL');
  const tabs = F('Onglets', 'HORIZONTAL', { gap: 2, pad: [3, 3], r: 8 }); await fill(tabs, 'track'); add(b, tabs, 'FILL');
  for (const [t, on_] of [['Abonnements', true], ['Commandes', false], ['Factures', false]]) {
    const o = F(t, 'HORIZONTAL', { pad: [9, 8], r: 6, justify: 'CENTER' }); add(tabs, o, 'FILL');
    if (on_) { await fill(o, 'white'); await effect(o, 'seg'); }
    add(o, await txt(t, 'medium', on_ ? 'ink' : 'slate', 'Libellé'));
  }
  add(b, alertBox('Info', 'Votre SOC 24/7 se renouvelle dans 30 jours. Le renouvellement automatique est désactivé.'), 'FILL');
  for (const d of SUBS) await subCard(b, d, 326);
  const more = await button('Découvrir d’autres services', 'Fantôme'); add(b, more, 'FILL'); await go(more, M.home, TR.pushBack());
  mfooter(M.sub);
}
// M14 Contact et FAQ
{
  const b = await header(M.contact);
  add(b, await txt('Contact et aide', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Une réponse immédiate avec l’assistant, ou un expert sous 2 h ouvrées.', 'small', 'slate', 'Intro'), 'FILL');
  const ac = F('Carte assistant', 'HORIZONTAL', { gap: 14, pad: [16, 16], r: 12, align: 'CENTER' }); add(b, ac, 'FILL'); await fill(ac, 'night');
  const ic = F('Icône', 'HORIZONTAL', { r: 20, align: 'CENTER', justify: 'CENTER' }); fixWH(ic, 40, 40); await fill(ic, 'teal'); add(ic, COMP.i_chat.createInstance()); add(ac, ic);
  const at = F('Texte', 'VERTICAL', { gap: 2 }); add(ac, at, 'FILL');
  add(at, await txt('Réponse immédiate', 'bold', 'white', 'Titre'), 'FILL');
  add(at, await txt('L’assistant répond 24 h/24 sur les offres, la facturation et vos licences.', 'caption', 'onDark', 'Texte'), 'FILL');
  add(ac, COMP.i_arrow.createInstance());
  await on(ac, CLICK, ovl(M.chat, TR.up()));
  await sectionTitle(b, 'Questions fréquentes');
  const fl = F('FAQ', 'VERTICAL', { gap: 8 }); add(b, fl, 'FILL');
  const QA = [
    ['Comment fonctionne l’essai gratuit ?', '30 jours sans carte bancaire, jusqu’à 25 appareils. À la fin, vous choisissez de continuer ou non : rien n’est prélevé automatiquement.'],
    ['Puis-je changer de formule en cours d’année ?', 'Oui. Le passage à une formule supérieure est immédiat et calculé au prorata. Une baisse prend effet au prochain renouvellement.'],
    ['Où sont hébergées mes données ?', 'Dans l’Union européenne (Paris et Francfort), sur une infrastructure certifiée ISO 27001.'],
    ['Comment obtenir une facture avec TVA ?', 'Chaque paiement génère une facture PDF avec votre SIREN et votre numéro de TVA, disponible dans Mon compte, rubrique Factures.']
  ];
  for (let i = 0; i < QA.length; i++) add(fl, faq(QA[i][0], QA[i][1], i === 0), 'FILL');
  await sectionTitle(b, 'Écrire à l’équipe');
  const fm = F('Formulaire', 'VERTICAL', { gap: 14 }); add(b, fm, 'FILL');
  add(fm, field('Sujet', 'Devis pour 200 postes', ''), 'FILL');
  add(fm, field('E-mail professionnel', 'claire.martin@exemple-industrie.fr', ''), 'FILL');
  const msg = field('Message', 'Bonjour, nous souhaitons équiper nos deux sites avec EDR Pro et le SOC 24/7…', 'Réponse sous 2 h ouvrées, du lundi au vendredi.'); add(fm, msg, 'FILL');
  const send = await button('Envoyer le message'); add(b, send, 'FILL');
  mfooter(M.contact);
}
// M22 Assistant (superposition depuis le bas)
{
  await fill(M.chat, 'night', 0.45);
  const dim = rect('Zone de fermeture', 390, 844); dim.fills = [{ type: 'SOLID', color: rgb('#000000'), opacity: 0 }]; absolute(M.chat, dim, 0, 0); await close(dim);
  const p = F('Panneau', 'VERTICAL', {}); add(M.chat, p, 'FILL'); await fill(p, 'white'); p.topLeftRadius = 16; p.topRightRadius = 16; p.clipsContent = true;
  p.resize(390, 724); p.primaryAxisSizingMode = 'FIXED'; p.layoutSizingHorizontal = 'FILL';
  const hd = F('En-tête', 'HORIZONTAL', { gap: 10, pad: [14, 12, 14, 16], align: 'CENTER' }); add(p, hd, 'FILL'); await stroke(hd, 'line', 1, [0, 0, 1, 0]);
  add(hd, svgNode('Avatar', SVG.mark, 36));
  const ht = F('Titre', 'VERTICAL', { gap: 2 }); add(hd, ht, 'FILL');
  add(ht, await txt('Assistant Sentivo', 'bold', 'ink', 'Nom'));
  const on_ = F('Statut', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(ht, on_);
  const gd = figma.createEllipse(); gd.name = 'En ligne'; gd.resize(8, 8); await fill(gd, 'ok'); add(on_, gd);
  add(on_, await txt('En ligne · répond en quelques secondes', 'caption', 'slate', 'Texte'));
  const x = F('Fermer', 'HORIZONTAL', { pad: [8, 8] }); add(hd, x); add(x, COMP.i_close.createInstance()); await close(x);
  const body = F('Fil', 'VERTICAL', { gap: 14, pad: [16, 16] }); add(p, body, 'FILL'); body.layoutSizingVertical = 'FILL';
  const day = await txt('Aujourd’hui 14:02', 'caption', 'slate', 'Date'); day.textAlignHorizontal = 'CENTER'; add(body, day, 'FILL');
  const conv = variant(SET.chat, { 'Étape': '1' }).createInstance(); conv.name = 'Conversation'; add(body, conv, 'FILL');
  const cp = F('Saisie', 'HORIZONTAL', { gap: 8, pad: [12, 16, 28, 16], align: 'CENTER' }); add(p, cp, 'FILL'); await stroke(cp, 'line', 1, [1, 0, 0, 0]);
  const inp = F('Champ', 'HORIZONTAL', { pad: [13, 16], r: 22 }); await fill(inp, 'mist'); add(cp, inp, 'FILL');
  add(inp, await txt('Écrivez votre question…', 'small', 'slate', 'Indication'));
  const sd = F('Envoyer', 'HORIZONTAL', { r: 22, align: 'CENTER', justify: 'CENTER' }); fixWH(sd, 44, 44); await fill(sd, 'night'); add(sd, COMP.i_arrow.createInstance()); add(cp, sd);
}
// ---------------------------------------------------------------------------
// v0.3 · Mot de passe oublié, erreur 404, accueil en arabe (RTL)
// ---------------------------------------------------------------------------
const MAILIC = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="#0B6B6B" stroke-width="1.8"/><path d="M3.8 7 L12 13 L20.2 7" fill="none" stroke="#0B6B6B" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const LOST = '<svg xmlns="http://www.w3.org/2000/svg" width="358" height="200" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0B1620"/><g fill="none" stroke="#1F3A44" stroke-width="1"><circle cx="160" cy="96" r="26"/><circle cx="160" cy="96" r="52"/><circle cx="160" cy="96" r="78"/><circle cx="160" cy="96" r="104"/><line x1="40" y1="96" x2="280" y2="96"/><line x1="160" y1="0" x2="160" y2="180"/></g><path d="M160 96 L160 18 A78 78 0 0 1 227.5 57 Z" fill="#3BB3AE" fill-opacity="0.16"/><circle cx="160" cy="96" r="4" fill="#3BB3AE"/><circle cx="236" cy="140" r="5" fill="none" stroke="#E3A32B" stroke-width="2" stroke-dasharray="3 2"/><path d="M247 136.5c0-2.4 1.8-3.8 3.8-3.8s3.7 1.4 3.7 3.4c0 2.8-3.4 3-3.4 5.6" fill="none" stroke="#E3A32B" stroke-width="1.8" stroke-linecap="round"/><circle cx="251.1" cy="145.2" r="1.2" fill="#E3A32B"/></svg>';
function centered(t) { t.textAlignHorizontal = 'CENTER'; return t; }
async function lnk(parent, label, dest) {
  const t = await txt(label, 'small', 'teal', 'Lien'); t.textDecoration = 'UNDERLINE'; add(parent, t);
  if (dest) await go(t, dest);
  return t;
}
async function bullets(parent, items, icon) {
  const l = F('Liste', 'VERTICAL', { gap: 8 }); add(parent, l, 'FILL');
  for (const it of items) {
    const r = F(it, 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(l, r, 'FILL');
    if (icon) { const c = F('Validé', 'HORIZONTAL', { r: 8, align: 'CENTER', justify: 'CENTER' }); fixWH(c, 16, 16); await fill(c, 'ok'); add(c, svgNode('Coche', SVG.check, 12)); add(r, c); }
    else { const d = figma.createEllipse(); d.name = 'Puce'; d.resize(6, 6); await fill(d, 'teal'); add(r, d); }
    add(r, await txt(it, 'small', icon ? 'ink' : 'slate', 'Texte'), 'FILL');
  }
  return l;
}
// M15 Mot de passe oublié
{
  const b = await header(M.forgot);
  await backLink(b, 'Retour à la connexion');
  add(b, await txt('Mot de passe oublié', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Saisissez l’adresse e-mail de votre compte. Nous vous enverrons un lien pour choisir un nouveau mot de passe.', 'body', 'ink', 'Intro'), 'FILL');
  add(b, field('E-mail professionnel', 'claire.martin@exemple-industrie.fr', '', 'Focus'), 'FILL');
  const bt = await button('Envoyer le lien'); add(b, bt, 'FILL'); await go(bt, M.sent);
  add(b, alertBox('Info', 'Le lien est valable 24 heures et ne fonctionne qu’une fois.'), 'FILL');
  const ft = F('Plus d’accès', 'VERTICAL', { gap: 2, align: 'CENTER', pad: [16, 0, 0, 0] }); add(b, ft, 'FILL'); await stroke(ft, 'line', 1, [1, 0, 0, 0]);
  add(ft, centered(await txt('Vous n’avez plus accès à cette adresse ?', 'small', 'slate', 'Texte')));
  await lnk(ft, 'Contactez le support', M.contact);
}
// M16 Lien envoyé
{
  const b = await header(M.sent);
  await backLink(b, 'Retour à la connexion');
  const top = F('Confirmation', 'VERTICAL', { gap: 10, align: 'CENTER', pad: [8, 0, 0, 0] }); add(b, top, 'FILL');
  const ic = F('Enveloppe', 'HORIZONTAL', { r: 32, align: 'CENTER', justify: 'CENTER' }); fixWH(ic, 64, 64); await fill(ic, 'teal50'); add(ic, svgNode('Icône', MAILIC, 30)); add(top, ic);
  add(top, centered(await txt('Vérifiez votre boîte mail', 'h1', 'ink', 'Titre')), 'FILL');
  add(top, centered(await txt('Si un compte existe pour claire.martin@exemple-industrie.fr, vous allez recevoir un lien de réinitialisation dans quelques minutes.', 'body', 'ink', 'Texte')), 'FILL');
  const card = F('Rien reçu', 'VERTICAL', { gap: 10, pad: [14, 16], r: 10 }); add(b, card, 'FILL'); await fill(card, 'mist'); await stroke(card, 'line', 1);
  add(card, await txt('Rien reçu ?', 'label', 'slate', 'Titre'));
  await bullets(card, ['Regardez dans les courriers indésirables.', 'Vérifiez l’orthographe de l’adresse.', 'Le lien expire dans 24 heures.']);
  add(b, await button('Renvoyer le lien dans 0:42', 'Secondaire', 'Désactivé'), 'FILL');
  const op = await button('Ouvrir ma messagerie'); add(b, op, 'FILL'); await go(op, M.newpw, TR.fade());
}
// M17 Nouveau mot de passe (ouvert depuis le lien de l'e-mail)
{
  const b = await checkoutHead(M.newpw, 0, 'Choisissez un nouveau mot de passe');
  const sec = M.newpw.findOne(n => n.type === 'TEXT' && n.name === 'Sécurité'); if (sec) sec.characters = ' Lien sécurisé';
  add(b, await txt('Pour le compte claire.martin@exemple-industrie.fr. Lien valable jusqu’au 12/12/2026 à 15:42.', 'small', 'slate', 'Intro'), 'FILL');
  add(b, field('Nouveau mot de passe', 'R0uge-Gorge#26', '', 'Focus'), 'FILL');
  const mt = F('Robustesse', 'VERTICAL', { gap: 6 }); add(b, mt, 'FILL');
  const bars = F('Jauge', 'HORIZONTAL', { gap: 4 }); add(mt, bars, 'FILL');
  for (let i = 0; i < 4; i++) { const r = F('Segment ' + (i + 1), 'HORIZONTAL', { r: 2 }); r.resize(80, 4); add(bars, r, 'FILL'); r.layoutSizingVertical = 'FIXED'; await fill(r, 'ok'); }
  add(mt, await txt('Robustesse : élevée', 'caption', 'ok', 'Niveau'));
  await bullets(b, ['8 caractères minimum', 'Une majuscule et une minuscule', 'Un chiffre', 'Un caractère spécial (!, ?, #…)'], true);
  add(b, field('Confirmer le mot de passe', '••••••••••••••', 'Les deux mots de passe sont identiques.'), 'FILL');
  add(b, checkbox('Déconnecter mes autres appareils', true));
  const bt = await button('Enregistrer et me connecter'); add(b, bt, 'FILL'); await go(bt, M.sub, TR.fade());
}
// M18 Erreur 404
{
  const b = await header(M.e404);
  const ill = F('Illustration', 'VERTICAL', { r: 12, clip: true }); add(b, ill, 'FILL'); await fill(ill, 'night');
  const sv = svgNode('Radar vide', LOST, 358); add(ill, sv);
  const cd = F('Code', 'HORIZONTAL', { pad: [4, 8], r: 4 }); absolute(ill, cd, 12, 12); await fill(cd, 'night2');
  add(cd, await txt('Erreur 404', 'label', 'amber', 'Code'));
  add(b, await txt('Cette page a quitté le radar', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Le lien est peut-être ancien, ou l’adresse contient une faute de frappe. Vos abonnements ne sont pas concernés.', 'body', 'ink', 'Texte'), 'FILL');
  const sf = F('Recherche', 'HORIZONTAL', { gap: 8, pad: [12, 14], r: 6, align: 'CENTER' }); add(b, sf, 'FILL'); await fill(sf, 'white'); await stroke(sf, 'line', 1.5);
  const si = COMP.i_search.createInstance(); si.rescale(0.75); add(sf, si);
  add(sf, await txt('Rechercher EDR, XDR, SOC…', 'small', 'slate', 'Indication')); await go(sf, M.search);
  const ls = F('Raccourcis', 'VERTICAL', { r: 10, clip: true }); add(b, ls, 'FILL'); await fill(ls, 'white'); await stroke(ls, 'line', 1);
  for (const [i, [t, dst]] of [['Accueil', M.home], ['Toutes les solutions', M.cat], ['Mon espace client', M.login], ['Nous contacter', M.contact]].entries()) {
    const r = F(t, 'HORIZONTAL', { pad: [14, 16], align: 'CENTER' }); add(ls, r, 'FILL'); if (i) await stroke(r, 'line', 1, [1, 0, 0, 0]);
    add(r, await txt(t, 'medium', 'ink', 'Libellé')); grow(r);
    add(r, await txt('→', 'medium', 'teal', 'Flèche'));
    await go(r, dst);
  }
  await fab(M.e404);
}
// M19 Accueil en arabe (RTL) : auto-layout construit en miroir, textes alignés à droite
const AR = {};
async function arFont(style) {
  if (AR[style]) return AR[style];
  const tries = [{ family: 'IBM Plex Sans Arabic', style }, { family: 'IBM Plex Sans Arabic', style: INTER[style] }, { family: 'Noto Sans Arabic', style }, { family: 'Noto Sans Arabic', style: INTER[style] }, { family: 'Noto Sans Arabic', style: 'Regular' }];
  for (const f of tries) { try { await figma.loadFontAsync(f); AR[style] = f; return f; } catch (e) {} }
  AR[style] = null; return null;
}
async function ar(chars, sk, ck, name, align) {
  const t = await txt(chars, sk, ck, name);
  const d = TSD[sk];
  if (d[1] !== 'mono') { const f = await arFont(d[2]); if (f) t.fontName = f; }
  t.textCase = 'ORIGINAL'; t.letterSpacing = { value: 0, unit: 'PERCENT' };
  t.textAlignHorizontal = align || 'RIGHT';
  return t;
}
{
  const s = M.rtl;
  await fill(s, BG.get(s));
  // En-tête miroir : logo à droite, menu à gauche, recherche dessous
  const h = F('En-tête (RTL)', 'VERTICAL', { gap: 10, pad: [12, 16, 12, 8] }); add(s, h, 'FILL'); await fill(h, 'white'); await stroke(h, 'line', 1, [0, 0, 1, 0]);
  try { h.scrollBehavior = 'STICKY_SCROLLS'; } catch (e) {}
  const top = F('Barre', 'HORIZONTAL', { align: 'CENTER' }); add(h, top, 'FILL');
  add(top, await iconBtn('Bouton menu', 'menu'));
  add(top, await iconBtn('Bouton panier', 'cart', true));
  const lg = F('Langue', 'HORIZONTAL', { pad: [3, 8], r: 4 }); await stroke(lg, 'line', 1.5); add(top, lg); add(lg, await ar('ع', 'bold', 'ink', 'Code', 'CENTER'));
  grow(top);
  const logo = COMP.logo.createInstance(); logo.name = 'Logo'; add(top, logo); await go(logo, M.home, TR.pushBack());
  const sf = F('Recherche', 'HORIZONTAL', { gap: 8, pad: [10, 14], r: 6, align: 'CENTER' }); add(h, sf, 'FILL'); h.paddingLeft = 16; await fill(sf, 'mist');
  add(sf, await ar('ابحث عن خدمة', 'small', 'slate', 'Indication'), 'FILL');
  const si = COMP.i_search.createInstance(); si.rescale(0.75); add(sf, si);
  const b = F('Contenu', 'VERTICAL', { gap: 24, pad: [16, 16, 40, 16], align: 'MAX' }); add(s, b, 'FILL');
  // Bannière du carrousel
  const car = F('Carrousel', 'VERTICAL', { gap: 10, align: 'CENTER' }); add(b, car, 'FILL');
  const hero = F('Bannière', 'VERTICAL', { r: 12, clip: true }); add(car, hero, 'FILL'); await fill(hero, 'night');
  add(hero, pic('Visuel', 'dash', 358, 170), 'FILL');
  const cp = F('Texte', 'VERTICAL', { gap: 8, pad: [16, 16, 18, 16], align: 'MAX' }); add(hero, cp, 'FILL');
  const kk = F('Surtitre', 'HORIZONTAL', { gap: 6 }); add(cp, kk);
  add(kk, await txt('XDR Enterprise', 'label', 'amber', 'Produit')); add(kk, await ar('جديد ·', 'caption', 'amber', 'Nouveau'));
  add(cp, await ar('وحدة تحكم واحدة لأجهزتك وسحابتك وبريدك الإلكتروني', 'h2', 'white', 'Titre'), 'FILL');
  add(cp, await ar('ربط تلقائي للتنبيهات واستجابة في أقل من 15 دقيقة.', 'small', 'onDark', 'Texte'), 'FILL');
  const cta = await button('اكتشف ←'); const cl = cta.findOne(n => n.type === 'TEXT'); if (cl) { const f = await arFont('SemiBold'); if (f) cl.fontName = f; cl.textCase = 'ORIGINAL'; }
  add(cp, cta); await go(cta, M.prod);
  const dots = F('Pagination', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(car, dots);
  for (let i = 0; i < 3; i++) { const d = rect('Point ' + (3 - i), i === 2 ? 18 : 6, 6, 3); await fill(d, i === 2 ? 'teal' : 'line'); add(dots, d); }
  const ft = F('Texte fixe', 'VERTICAL', { gap: 6, align: 'MAX' }); add(b, ft, 'FILL');
  add(ft, await ar('أمن سيبراني بمستوى مركز عمليات أمنية، دون فريق مخصص.', 'h3', 'ink', 'Titre'), 'FILL');
  add(ft, await ar('اختر الحماية المناسبة، وفعّلها عبر الإنترنت، وأدِر تراخيصك من مساحة العميل.', 'small', 'slate', 'Texte'), 'FILL');
  // Tuiles catégories : ordre de lecture de droite à gauche, flèche vers la gauche
  add(b, await ar('حلولنا', 'h2', 'ink', 'Titre'), 'FILL');
  const g = F('Grille catégories', 'HORIZONTAL', { gap: 16 }); add(b, g, 'FILL'); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 16;
  const TL = [['EDR', 'الأجهزة والخوادم', 'shieldgrid'], ['SOC', 'مراقبة على مدار الساعة', 'radar'], ['Cloud', 'AWS وAzure وGCP', 'cloud'], ['XDR', 'كشف موسّع', 'nodes']];
  for (const [n, sub, im] of TL) {
    const t = F('Tuile · ' + n, 'VERTICAL', { pad: [12, 12], r: 10, clip: true, justify: 'MAX' }); fixWH(t, 171, 120); await fill(t, 'night'); add(g, t);
    const v = pic('Visuel', im, 171, 120); absolute(t, v, 0, 0);
    const sc = rect('Dégradé', 171, 120); grad(sc, 'night', 0, 0.92); absolute(t, sc, 0, 0);
    const row = F('Texte', 'HORIZONTAL', { gap: 8, align: 'MAX' }); add(t, row, 'FILL');
    const arw = COMP.i_back.createInstance(); arw.name = 'Flèche'; arw.rescale(0.8); add(row, arw); arw.opacity = 0;
    const tt = F('Titres', 'VERTICAL', { gap: 0, align: 'MAX' }); add(row, tt, 'FILL');
    const nm = await txt(n, 'h2', 'white', 'Nom'); nm.textAlignHorizontal = 'RIGHT'; add(tt, nm, 'FILL');
    add(tt, await ar(sub, 'caption', 'onDark', 'Sous-titre'), 'FILL');
    await go(t, M.cat);
  }
  // Produits phares
  add(b, await ar('أفضل المنتجات حالياً', 'h2', 'ink', 'Titre'), 'FILL');
  const g2 = F('Grille produits', 'HORIZONTAL', { gap: 16 }); add(b, g2, 'FILL');
  for (const [cat, name, img, pr, unit] of [['SOC', 'SOC 24/7', 'radar', '890 €', 'شهرياً'], ['EDR', 'EDR Pro', 'dash', '7,57 €', 'للجهاز']]) {
    const c = F('Carte · ' + name, 'VERTICAL', { r: 10, clip: true }); add(g2, c, 'FILL'); await fill(c, 'white'); await stroke(c, 'line', 1); await effect(c, 'card');
    add(c, pic('Visuel', img, 171, 110), 'FILL');
    const pb = F('Texte', 'VERTICAL', { gap: 4, pad: [12, 12, 14, 12], align: 'MAX' }); add(c, pb, 'FILL');
    add(pb, await txt(cat, 'label', 'teal', 'Catégorie'));
    const nm = await txt(name, 'bold', 'ink', 'Nom'); nm.textAlignHorizontal = 'RIGHT'; add(pb, nm, 'FILL');
    const pl = F('Prix', 'HORIZONTAL', { gap: 4, align: 'CENTER' }); add(pb, pl);
    add(pl, await ar(unit, 'caption', 'slate', 'Unité')); add(pl, await txt(pr, 'priceS', 'ink', 'Montant')); add(pl, await ar('ابتداءً من', 'caption', 'slate', 'Préfixe'));
    await go(c, M.prod);
  }
  const nt = F('Note', 'VERTICAL', { gap: 4, pad: [12, 14], r: 8 }); add(b, nt, 'FILL'); await fill(nt, 'warnBg');
  add(nt, await txt('Maquette : traduction de travail à faire relire par un traducteur natif. Prix, codes et noms de produits restent en écriture latine (de gauche à droite).', 'caption', 'warn', 'Note'), 'FILL');
}
// Placement : superpositions sous les écrans
{
  const maxH = Math.max.apply(null, Object.values(M).filter(s => s !== M.menu && s !== M.filters && s !== M.chat).map(s => s.height));
  [M.menu, M.filters, M.chat].forEach((o, i) => { o.x = i * 470; o.y = maxH + 200; });
}
MP.flowStartingPoints = [{ nodeId: M.home.id, name: 'Site mobile' }, { nodeId: M.cart.id, name: 'Tunnel d’achat' }, { nodeId: M.sub.id, name: 'Espace client' }, { nodeId: M.forgot.id, name: 'Mot de passe oublié' }, { nodeId: M.e404.id, name: 'Erreur 404' }, { nodeId: M.rtl.id, name: 'Version arabe (RTL)' }];
say('Écrans mobiles créés.');

// ---------------------------------------------------------------------------
// 9. Écrans desktop
// ---------------------------------------------------------------------------
await figma.setCurrentPageAsync(DP);
let DX = 0;
function dscreen(name) {
  const s = F(name, 'VERTICAL', { align: 'CENTER' });
  s.resize(1440, 900); s.counterAxisSizingMode = 'FIXED'; s.primaryAxisSizingMode = 'AUTO';
  try { s.minHeight = 900; } catch (e) {}
  s.clipsContent = true;
  DP.appendChild(s); s.x = DX; s.y = 0; DX += 1600;
  return s;
}
const D = {
  home: dscreen('D01 · Accueil'), search: dscreen('D02 · Recherche'), prod: dscreen('D03 · Fiche produit'), cart: dscreen('D04 · Panier'),
  checkout: dscreen('D05 · Paiement'), done: dscreen('D06 · Confirmation'), acct: dscreen('D07 · Espace client')
};
async function dheader(s, active, hero) {
  await fill(s, 'mist');
  const h = COMP.headD.createInstance(); h.name = 'En-tête'; add(s, h, 'FILL');
  try { h.scrollBehavior = 'STICKY_SCROLLS'; } catch (e) {}
  if (active) { const t = find(h, 'Lien ' + active); if (t) { try { t.setProperties({ 'État': 'Actif' }); } catch (e) { FAILS.push('Lien actif : ' + e.message); } } }
  await go(find(h, 'Logo'), D.home, TR.fade());
  await go(find(h, 'Lien Accueil'), D.home, TR.fade());
  await go(find(h, 'Lien Catégories'), D.search, TR.fade());
  await go(find(h, 'Lien Recherche avancée'), D.search, TR.fade());
  await go(find(h, 'Recherche'), D.search, TR.fade());
  await go(find(h, 'Bouton compte'), D.acct, TR.fade());
  await go(find(h, 'Bouton panier'), D.cart, TR.fade());
  if (hero) await hero(s);
  const b = F('Contenu', 'VERTICAL', { gap: 40, pad: [32, 0, 64, 0] }); add(s, b); fixW(b, 1120);
  return b;
}
async function dfooter(s) { const f = COMP.foot.createInstance(); f.name = 'Pied de page'; add(s, f, 'FILL'); }
async function tunnelHeader(s) {
  await fill(s, 'mist');
  const h = F('En-tête tunnel', 'HORIZONTAL', { pad: [18, 160], align: 'CENTER', gap: 8 }); add(s, h, 'FILL'); await fill(h, 'white'); await stroke(h, 'line', 1, [0, 0, 1, 0]);
  const lg = COMP.logo.createInstance(); add(h, lg); await go(lg, D.home, TR.fade());
  grow(h);
  const li = COMP.i_lock.createInstance(); li.rescale(0.75); add(h, li);
  add(h, await txt('Paiement sécurisé · Stripe', 'small', 'slate', 'Sécurité'));
  const b = F('Contenu', 'VERTICAL', { gap: 28, pad: [32, 0, 64, 0] }); add(s, b); fixW(b, 1120);
  return b;
}
function crumbs(b, t) { return txt(t, 'small', 'slate', 'Fil d’Ariane').then(x => add(b, x)); }
// D01 Accueil
{
  const b = await dheader(D.home, 'Accueil', async (s) => {
    const band = F('Héros', 'VERTICAL', { align: 'CENTER', pad: [40, 0, 28, 0] }); add(s, band, 'FILL'); await fill(band, 'night');
    const car = SET.carD.children[0].createInstance(); car.name = 'Carrousel'; add(band, car); await go(car, D.prod, TR.fade());
  });
  // Chiffres clés
  const st = F('Chiffres clés', 'HORIZONTAL', { pad: [22, 8], r: 12 }); add(b, st, 'FILL'); await fill(st, 'white'); await stroke(st, 'line', 1); await effect(st, 'card');
  const KPI = [['< 15 min', 'Prise en charge des incidents critiques'], ['24/7', 'Analystes SOC à Lyon et Montréal'], ['99,9 %', 'Disponibilité garantie par contrat'], ['1 200+', 'Entreprises protégées en Europe']];
  for (let i = 0; i < KPI.length; i++) {
    const k = F(KPI[i][0], 'VERTICAL', { gap: 4, pad: [0, 24] }); add(st, k, 'FILL'); if (i) await stroke(k, 'line', 1, [0, 0, 0, 1]);
    add(k, await txt(KPI[i][0], 'price', 'teal', 'Valeur'));
    add(k, await txt(KPI[i][1], 'small', 'slate', 'Libellé'), 'FILL');
  }
  const sh = F('Titre solutions', 'HORIZONTAL', { align: 'BASELINE' }); add(b, sh, 'FILL');
  add(sh, await txt('Nos solutions', 'h1', 'ink', 'Titre')); grow(sh);
  const all = await txt('Tout voir →', 'medium', 'teal', 'Lien'); add(sh, all); await go(all, D.search, TR.fade());
  const g = F('Grille catégories', 'HORIZONTAL', { gap: 24 }); add(b, g, 'FILL');
  for (const [n, s2, im] of CATS) { const t = tile('Desktop', n, s2, im); add(g, t); await go(t, D.search, TR.fade()); }
  add(b, await txt('Les Top Produits du moment', 'h1', 'ink', 'Titre'), 'FILL');
  const g2 = F('Grille produits', 'HORIZONTAL', { gap: 24 }); add(b, g2, 'FILL');
  for (const p of [P.edrPro, P.soc, P.xdr, P.cloud]) { const c = card('Desktop', p); add(g2, c); await go(c, D.prod, TR.fade()); }
  // Bandeau expert pleine largeur
  const band = F('Bandeau expert', 'HORIZONTAL', { pad: [44, 160], gap: 24, align: 'CENTER' }); add(D.home, band, 'FILL'); await fill(band, 'teal');
  const bt = F('Texte', 'VERTICAL', { gap: 6 }); add(band, bt, 'FILL');
  add(bt, await txt('Pas sûr de votre choix ?', 'h1', 'white', 'Titre'));
  add(bt, await txt('Nos experts vous répondent sous 2 h ouvrées. L’assistant, lui, répond tout de suite.', 'body', 'teal50', 'Texte'));
  add(band, await button('Parler à un expert', 'Accent'));
  await dfooter(D.home);
}
// D02 Recherche
{
  const b = await dheader(D.search, 'Recherche avancée');
  b.itemSpacing = 24;
  await crumbs(b, 'Accueil  ›  Recherche');
  const top = F('Titre', 'HORIZONTAL', { align: 'CENTER', gap: 16 }); add(b, top, 'FILL');
  add(top, await txt('Résultats pour « ransomware »', 'h1', 'ink', 'Titre')); grow(top);
  add(top, await txt('6 résultats · 38 ms', 'small', 'slate', 'Nombre'));
  const sel = F('Tri', 'HORIZONTAL', { pad: [9, 12], r: 6 }); await fill(sel, 'white'); await stroke(sel, 'line', 1.5); add(top, sel); add(sel, await txt('Pertinence ▾', 'medium', 'ink', 'Libellé'));
  const row = F('Recherche', 'HORIZONTAL', { gap: 32, align: 'MIN' }); add(b, row, 'FILL');
  const side = F('Filtres', 'VERTICAL', { gap: 18, pad: [20, 20], r: 12 }); add(row, side); fixW(side, 248); await fill(side, 'white'); await stroke(side, 'line', 1);
  const sh = F('Haut', 'HORIZONTAL', { align: 'CENTER' }); add(side, sh, 'FILL'); add(sh, await txt('Filtres', 'h3', 'ink', 'Titre')); grow(sh); add(sh, await txt('Tout effacer', 'small', 'teal', 'Effacer'));
  async function group(t) { const g = F(t, 'VERTICAL', { gap: 10, pad: [16, 0, 0, 0] }); add(side, g, 'FILL'); await stroke(g, 'line', 1, [1, 0, 0, 0]); add(g, await txt(t, 'label', 'slate', 'Titre')); return g; }
  const g1 = await group('Rechercher dans'); const cr = F('Champs', 'HORIZONTAL', { gap: 6 }); add(g1, cr, 'FILL'); cr.layoutWrap = 'WRAP'; cr.counterAxisSpacing = 6;
  add(cr, chip('Titre', true)); add(cr, chip('Description', true)); add(cr, chip('Caractéristiques', false));
  const g2 = await group('Catégories');
  for (const [c, o] of [['SOC', false], ['EDR', true], ['XDR', true], ['Cloud', false]]) add(g2, checkbox(c, o));
  const g3 = await group('Prix par licence et par mois');
  const sl = F('Curseur', null, {}); sl.resize(208, 24); add(g3, sl);
  const trk = rect('Rail', 196, 4, 2); await fill(trk, 'line'); sl.appendChild(trk); trk.x = 6; trk.y = 10;
  const act = rect('Plage', 100, 4, 2); await fill(act, 'teal'); sl.appendChild(act); act.x = 30; act.y = 10;
  for (const xx of [22, 122]) { const k = figma.createEllipse(); k.name = 'Poignée'; k.resize(18, 18); k.x = xx; k.y = 3; await fill(k, 'white'); await stroke(k, 'teal', 2); sl.appendChild(k); }
  const lab = F('Bornes', 'HORIZONTAL', {}); add(g3, lab, 'FILL'); add(lab, await txt('4 € HT', 'priceS', 'slate', 'Min')); grow(lab); add(lab, await txt('16 € HT', 'priceS', 'slate', 'Max'));
  const g4 = await group('Disponibilité'); const av = F('Disponibles', 'HORIZONTAL', { align: 'CENTER', gap: 8 }); add(g4, av, 'FILL'); add(av, await txt('Uniquement disponibles', 'small', 'ink', 'Libellé'), 'FILL'); add(av, toggle(true));
  const res = F('Résultats', 'VERTICAL', { gap: 20 }); add(row, res, 'FILL');
  const act2 = F('Filtres actifs', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(res, act2, 'FILL');
  for (const t of ['EDR ×', 'XDR ×', 'Disponibles ×']) add(act2, chip(t, true));
  const grid = F('Grille', 'HORIZONTAL', { gap: 24 }); add(res, grid, 'FILL'); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 24;
  const XP = { cat: 'XDR', name: 'XDR Pro', price: 'dès 18,00 € HT /utilisateur/mois', img: 'radar', status: 'Disponible' };
  for (const p of [P.edrPro, P.edrEss, P.xdr, XP, P.edrSrv, P.edrMdr]) { const c = card('Desktop', p); add(grid, c); await go(c, D.prod, TR.fade()); }
  const pg = F('Pagination', 'HORIZONTAL', { gap: 6, justify: 'CENTER' }); add(res, pg, 'FILL');
  for (const [t, on_] of [['‹', false], ['1', true], ['2', false], ['3', false], ['›', false]]) { const x = F('Page ' + t, 'HORIZONTAL', { r: 6, align: 'CENTER', justify: 'CENTER' }); fixWH(x, 36, 36); await fill(x, on_ ? 'teal' : 'white'); if (!on_) await stroke(x, 'line', 1); add(pg, x); add(x, await txt(t, 'medium', on_ ? 'white' : 'ink', 'Libellé')); }
  await dfooter(D.search);
}
// D03 Fiche produit
{
  const b = await dheader(D.prod, 'Catégories');
  await crumbs(b, 'Accueil  ›  EDR  ›  Sentivo EDR Pro');
  const top = F('Produit', 'HORIZONTAL', { gap: 40, align: 'MIN' }); add(b, top, 'FILL');
  const gal = SET.galD.children[0].createInstance(); gal.name = 'Galerie'; add(top, gal);
  const box = F('Achat', 'VERTICAL', { gap: 16 }); add(top, box, 'FILL');
  add(box, await txt('EDR · Protection des terminaux', 'label', 'teal', 'Catégorie'), 'FILL');
  add(box, await txt('Sentivo EDR Pro', 'display', 'ink', 'Nom'), 'FILL');
  const bl = F('Statut et garanties', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(box, bl, 'FILL'); add(bl, badge('Disponible'));
  for (const t of ['ISO 27001', 'Hébergé en UE']) { const x = F(t, 'HORIZONTAL', { pad: [5, 8], r: 4 }); await fill(x, 'white'); await stroke(x, 'line', 1); add(bl, x); add(x, await txt(t, 'label', 'slate', 'Libellé')); }
  const pb = variant(SET.price, { 'Période': 'Annuel', Appareils: '50' }).createInstance(); pb.name = 'Bloc prix'; add(box, pb, 'FILL');
  const b1 = await button("S'abonner maintenant"); add(box, b1, 'FILL'); await go(b1, D.cart, TR.fade());
  const b2 = await button('Essayer 30 jours gratuitement', 'Secondaire'); add(box, b2, 'FILL'); await go(b2, D.checkout, TR.fade());
  add(box, await txt('Compte entreprise requis avant l’achat. Paiement par carte ou SEPA via Stripe.', 'caption', 'slate', 'Mention'), 'FILL');
  const cols = F('Détails', 'HORIZONTAL', { gap: 40, align: 'MIN' }); add(b, cols, 'FILL');
  const desc = F('Description', 'VERTICAL', { gap: 12 }); add(cols, desc, 'FILL');
  add(desc, await txt('Description', 'h2', 'ink', 'Titre'), 'FILL');
  add(desc, await txt('Sentivo EDR Pro surveille en continu le comportement de chaque poste et serveur. Quand un processus chiffre des fichiers en masse ou contacte un serveur malveillant connu, l’agent bloque l’action, isole la machine du réseau et alerte vos équipes. Nos analystes qualifient l’incident et vous guident pour la remise en état.', 'body', 'ink', 'Texte'), 'FILL');
  const fq = F('FAQ', 'VERTICAL', { gap: 8, pad: [8, 0, 0, 0] }); add(desc, fq, 'FILL');
  add(fq, faq('Comment fonctionne l’essai gratuit ?', '30 jours sans carte bancaire, jusqu’à 25 appareils. Rien n’est prélevé automatiquement à la fin.', false), 'FILL');
  add(fq, faq('Combien de temps pour déployer l’agent ?', 'Environ 10 minutes par lot : un lien d’installation, compatible GPO, Intune et Jamf.', false), 'FILL');
  const spec = F('Caractéristiques', 'VERTICAL', { gap: 12 }); add(cols, spec, 'FILL');
  add(spec, await txt('Caractéristiques techniques', 'h2', 'ink', 'Titre'), 'FILL');
  for (const [k, v] of [['Systèmes', 'Windows 10+, macOS 12+, Linux'], ['Intégrations', 'Splunk, Microsoft Sentinel, API REST, syslog'], ['SLA', 'Prise en charge P1 < 15 min, disponibilité 99,9 %'], ['Hébergement', 'Union européenne, ISO 27001'], ['Rétention', '90 jours de télémétrie']]) {
    const r = F(k, 'HORIZONTAL', { gap: 12, pad: [10, 0] }); add(spec, r, 'FILL'); await stroke(r, 'line', 1, [0, 0, 1, 0]);
    const kk = await txt(k, 'medium', 'slate', 'Clé'); add(r, kk); kk.resize(140, kk.height); kk.textAutoResize = 'HEIGHT';
    add(r, await txt(v, 'small', 'ink', 'Valeur'), 'FILL');
  }
  add(b, await txt('Services similaires', 'h1', 'ink', 'Titre'), 'FILL');
  const g = F('Similaires', 'HORIZONTAL', { gap: 24 }); add(b, g, 'FILL');
  for (const p of [P.edrEss, P.edrSrv, P.xdr, P.soc]) { const c = card('Desktop', p); add(g, c); await go(c, D.prod, TR.fade()); }
  await dfooter(D.prod);
}
// D04 Panier
{
  const b = await dheader(D.cart, null);
  const tt = F('Titre', 'HORIZONTAL', { align: 'BASELINE', gap: 12 }); add(b, tt, 'FILL');
  add(tt, await txt('Panier', 'display', 'ink', 'Titre')); add(tt, await txt('2 services', 'body', 'slate', 'Nombre'));
  const row = F('Panier', 'HORIZONTAL', { gap: 32, align: 'MIN' }); add(b, row, 'FILL');
  const left = F('Colonne', 'VERTICAL', { gap: 16 }); add(row, left, 'FILL');
  add(left, alertBox('Info', 'Vous êtes connectée en tant que Claire Martin (Exemple Industrie SAS). Le panier est conservé 30 jours.'), 'FILL');
  const tbl = F('Articles', 'VERTICAL', { r: 12 }); await fill(tbl, 'white'); await stroke(tbl, 'line', 1); tbl.clipsContent = true; add(left, tbl, 'FILL');
  const COLS = [['Service', 0], ['Durée', 140], ['Quantité', 84], ['Prix unitaire', 104], ['Total HT', 112]];
  async function trow(cells, head) {
    const r = F('Ligne', 'HORIZONTAL', { pad: head ? [12, 20] : [16, 20], gap: 16, align: 'CENTER' }); add(tbl, r, 'FILL');
    if (head) await fill(r, 'mist'); else await stroke(r, 'line', 1, [1, 0, 0, 0]);
    for (let i = 0; i < cells.length; i++) {
      const cell = F(COLS[i][0], 'VERTICAL', { gap: 6, align: i >= 3 ? 'MAX' : 'MIN' });
      add(r, cell, i === 0 ? 'FILL' : undefined);
      if (i > 0) fixW(cell, COLS[i][1]);
      for (const piece of cells[i]) add(cell, typeof piece === 'string' ? await txt(piece, head ? 'label' : (i >= 3 ? 'priceS' : (i === 0 ? 'bold' : 'medium')), head ? 'slate' : 'ink', COLS[i][0]) : piece);
    }
    return r;
  }
  await trow(COLS.map(c => [c[0]]), true);
  async function sel(t) { const s2 = F('Sélecteur', 'HORIZONTAL', { pad: [7, 10], r: 6 }); await fill(s2, 'white'); await stroke(s2, 'line', 1.5); add(s2, await txt(t, 'medium', 'ink', 'Libellé')); return s2; }
  async function rm() { return txt('Retirer', 'caption', 'slate', 'Retirer'); }
  await trow([['Sentivo EDR Pro', badge('Disponible', 'Disponible'), await rm()], [await sel('Annuel −15 % ▾')], [await sel('50 ▾'), await txt('appareils', 'caption', 'slate', 'Unité')], ['7,57 €', await txt('/appareil/mois', 'caption', 'slate', 'Unité')], ['4 542,00 €', await txt('pour 12 mois', 'caption', 'slate', 'Période')]]);
  await trow([['Sentivo SOC 24/7', badge('Disponible', 'Disponible'), await rm()], [await sel('Mensuel ▾')], ['Forfait'], ['890,00 €', await txt('/mois', 'caption', 'slate', 'Unité')], ['890,00 €', await txt('pour 1 mois', 'caption', 'slate', 'Période')]]);
  const side = F('Récapitulatif', 'VERTICAL', { gap: 12, pad: [24, 24], r: 12 }); await fill(side, 'white'); await stroke(side, 'line', 1); await effect(side, 'card'); add(row, side); fixW(side, 360);
  add(side, await txt('Récapitulatif', 'h3', 'ink', 'Titre'));
  for (const [l, v, s3] of [['Sous-total HT', '5 432,00 €'], ['TVA (20 %)', '1 086,40 €'], ['À payer aujourd’hui TTC', '6 518,40 €', true]]) {
    const r = F(l, 'HORIZONTAL', { align: 'CENTER', pad: s3 ? [12, 0, 0, 0] : [0, 0] }); add(side, r, 'FILL'); if (s3) await stroke(r, 'line', 1, [1, 0, 0, 0]);
    add(r, await txt(l, s3 ? 'bold' : 'small', s3 ? 'ink' : 'slate', 'Libellé')); grow(r); add(r, await txt(v, s3 ? 'h2' : 'priceS', 'ink', 'Montant'));
  }
  const pay = await button('Passer à la caisse'); add(side, pay, 'FILL'); await go(pay, D.checkout, TR.fade());
  const ct = await button('Continuer mes achats', 'Fantôme'); add(side, ct, 'FILL'); await go(ct, D.search, TR.fade());
  const sec = F('Sécurité', 'HORIZONTAL', { gap: 6, align: 'CENTER', justify: 'CENTER' }); add(side, sec, 'FILL');
  const li = COMP.i_lock.createInstance(); li.rescale(0.6); add(sec, li); add(sec, await txt('Paiement sécurisé par Stripe · carte ou SEPA', 'caption', 'slate', 'Texte'));
  await dfooter(D.cart);
  const toast = variant(SET.toast, { 'État': 'Entrée' }).createInstance(); toast.name = 'Notification';
  absolute(D.cart, toast, 1440 - 160 - 358, 84); try { toast.scrollBehavior = 'FIXED'; } catch (e) {}
}
// Récapitulatif de commande (checkout et confirmation)
async function orderSummary(parent, w) {
  const side = F('Récapitulatif', 'VERTICAL', { gap: 14, pad: [24, 24], r: 12 }); await fill(side, 'white'); await stroke(side, 'line', 1); await effect(side, 'card'); add(parent, side); fixW(side, w);
  add(side, await txt('Votre commande', 'h3', 'ink', 'Titre'));
  for (const [n, d, v, im] of [['Sentivo EDR Pro', 'Annuel · 50 appareils', '4 542,00 €', 'dash'], ['Sentivo SOC 24/7', 'Mensuel · forfait', '890,00 €', 'radar']]) {
    const r = F(n, 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(side, r, 'FILL');
    add(r, pic('Visuel', im, 44, 44, 8));
    const t = F('Texte', 'VERTICAL', { gap: 2 }); add(r, t, 'FILL'); add(t, await txt(n, 'bold', 'ink', 'Nom')); add(t, await txt(d, 'caption', 'slate', 'Détail'));
    add(r, await txt(v, 'priceS', 'ink', 'Montant'));
  }
  for (const [l, v, s3] of [['Sous-total HT', '5 432,00 €'], ['TVA (20 %)', '1 086,40 €'], ['Total TTC', '6 518,40 €', true]]) {
    const r = F(l, 'HORIZONTAL', { align: 'CENTER', pad: [s3 ? 12 : 0, 0, 0, 0] }); add(side, r, 'FILL'); if (s3) await stroke(r, 'line', 1, [1, 0, 0, 0]);
    add(r, await txt(l, s3 ? 'bold' : 'small', s3 ? 'ink' : 'slate', 'Libellé')); grow(r); add(r, await txt(v, s3 ? 'h2' : 'priceS', 'ink', 'Montant'));
  }
  return side;
}
async function doneStep(parent, title, detail) {
  const c = F(title, 'HORIZONTAL', { gap: 14, pad: [18, 20], r: 12, align: 'CENTER' }); add(parent, c, 'FILL'); await fill(c, 'white'); await stroke(c, 'line', 1);
  add(c, COMP.i_okw.createInstance());
  const t = F('Texte', 'VERTICAL', { gap: 2 }); add(c, t, 'FILL'); add(t, await txt(title, 'bold', 'ink', 'Titre')); add(t, await txt(detail, 'small', 'slate', 'Détail'), 'FILL');
  add(c, await txt('Modifier', 'medium', 'teal', 'Modifier'));
  return c;
}
// D05 Paiement
{
  const b = await tunnelHeader(D.checkout);
  add(b, steps(3), 'FILL');
  add(b, await txt('Finaliser votre commande', 'display', 'ink', 'Titre'));
  const row = F('Paiement', 'HORIZONTAL', { gap: 32, align: 'MIN' }); add(b, row, 'FILL');
  const left = F('Étapes', 'VERTICAL', { gap: 14 }); add(row, left, 'FILL');
  await doneStep(left, '1. Compte', 'Claire Martin · claire.martin@exemple-industrie.fr');
  await doneStep(left, '2. Facturation', 'Exemple Industrie SAS · SIREN 812 345 678 · TVA FR32812345678 · 69002 Lyon');
  const pcard = F('3. Moyen de paiement', 'VERTICAL', { gap: 16, pad: [20, 20], r: 12 }); add(left, pcard, 'FILL'); await fill(pcard, 'white'); await stroke(pcard, 'teal', 1.5); await effect(pcard, 'card');
  add(pcard, await txt('3. Moyen de paiement', 'h3', 'ink', 'Titre'));
  const pm = variant(SET.pay, { Choix: 'Nouvelle carte' }).createInstance(); pm.name = 'Moyen de paiement'; add(pcard, pm, 'FILL');
  add(pcard, checkbox('J’accepte les CGV et le renouvellement automatique', true));
  const cf = await button('Confirmer l’achat · 6 518,40 € TTC'); add(pcard, cf, 'FILL'); await go(cf, D.done, TR.smart(0.5));
  const sec = F('Sécurité', 'HORIZONTAL', { gap: 6, align: 'CENTER', justify: 'CENTER' }); add(pcard, sec, 'FILL');
  const li = COMP.i_lock.createInstance(); li.rescale(0.6); add(sec, li); add(sec, await txt('Sentivo ne voit jamais votre numéro de carte : il est chiffré par Stripe.', 'caption', 'slate', 'Texte'));
  await orderSummary(row, 380);
}
// D06 Confirmation
{
  const b = await tunnelHeader(D.done);
  b.counterAxisAlignItems = 'CENTER';
  const c = F('Confirmation', 'VERTICAL', { gap: 18, pad: [40, 48], r: 16, align: 'CENTER' }); add(b, c); fixW(c, 760); await fill(c, 'white'); await stroke(c, 'line', 1); await effect(c, 'card');
  add(c, await checkMark(80, 1));
  add(c, await txt('Merci, c’est confirmé', 'display', 'ink', 'Titre'));
  add(c, await txt('Commande SNT-2026-01482 · 6 518,40 € TTC · facture envoyée à claire.martin@exemple-industrie.fr', 'small', 'slate', 'Numéro'));
  const tl = F('Et maintenant', 'HORIZONTAL', { gap: 0, pad: [20, 0, 4, 0] }); add(c, tl, 'FILL');
  const ST = [['Paiement accepté', 'À l’instant', true], ['Licences créées', '50 EDR Pro · 1 SOC', true], ['Déployer l’agent', 'Lien dans votre console', false], ['Appel d’accueil', 'Sous 24 h ouvrées', false]];
  for (let i = 0; i < ST.length; i++) {
    const s2 = F(ST[i][0], 'VERTICAL', { gap: 8, align: 'CENTER' }); add(tl, s2, 'FILL');
    const line = F('Repère', 'HORIZONTAL', { align: 'CENTER' }); add(s2, line, 'FILL');
    const l1 = rect('Trait', 10, 2); await fill(l1, i === 0 ? 'white' : (ST[i][2] ? 'teal' : 'line')); add(line, l1, 'FILL');
    const d = figma.createEllipse(); d.name = 'Point'; d.resize(16, 16); if (ST[i][2]) await fill(d, 'teal'); else { await fill(d, 'white'); await stroke(d, 'teal', 2); } add(line, d);
    const l2 = rect('Trait', 10, 2); await fill(l2, i === ST.length - 1 ? 'white' : (ST[i + 1][2] ? 'teal' : 'line')); add(line, l2, 'FILL');
    const a = await txt(ST[i][0], 'bold', 'ink', 'Étape'); add(s2, a);
    add(s2, await txt(ST[i][1], 'caption', 'slate', 'Détail'));
  }
  const acts = F('Actions', 'HORIZONTAL', { gap: 12, pad: [12, 0, 0, 0] }); add(c, acts);
  const a1 = await button('Accéder à mon espace'); add(acts, a1); await go(a1, D.acct, TR.fade());
  add(acts, await button('Télécharger la facture', 'Secondaire'));
}
// D07 Espace client
{
  const b = await dheader(D.acct, null);
  const row = F('Espace', 'HORIZONTAL', { gap: 32, align: 'MIN' }); add(b, row, 'FILL');
  const nav = F('Menu du compte', 'VERTICAL', { gap: 4, pad: [20, 12], r: 12 }); add(row, nav); fixW(nav, 260); await fill(nav, 'white'); await stroke(nav, 'line', 1);
  const who = F('Profil', 'HORIZONTAL', { gap: 12, align: 'CENTER', pad: [0, 8, 16, 8] }); add(nav, who, 'FILL'); await stroke(who, 'line', 1, [0, 0, 1, 0]);
  const av = F('Avatar', 'HORIZONTAL', { r: 20, align: 'CENTER', justify: 'CENTER' }); fixWH(av, 40, 40); await fill(av, 'teal'); add(av, await txt('CM', 'bold', 'white', 'Initiales')); add(who, av);
  const wt = F('Nom', 'VERTICAL', { gap: 1 }); add(who, wt, 'FILL'); add(wt, await txt('Claire Martin', 'bold', 'ink', 'Nom')); add(wt, await txt('Exemple Industrie SAS', 'caption', 'slate', 'Société'));
  for (const [t, on_] of [['Mes abonnements', true], ['Commandes', false], ['Factures', false], ['Moyens de paiement', false], ['Profil et sécurité', false], ['Déconnexion', false]]) {
    const it = F(t, 'HORIZONTAL', { pad: [10, 12], r: 8 }); add(nav, it, 'FILL'); if (on_) await fill(it, 'teal50');
    add(it, await txt(t, on_ ? 'bold' : 'medium', on_ ? 'tealDark' : (t === 'Déconnexion' ? 'slate' : 'ink'), 'Libellé'));
  }
  const main = F('Principal', 'VERTICAL', { gap: 24 }); add(row, main, 'FILL');
  const mh = F('Titre', 'VERTICAL', { gap: 4 }); add(main, mh, 'FILL');
  add(mh, await txt('Bonjour Claire', 'label', 'teal', 'Accroche')); add(mh, await txt('Mes abonnements', 'display', 'ink', 'Titre'));
  add(main, alertBox('Info', 'Votre SOC 24/7 se renouvelle dans 30 jours. Le renouvellement automatique est désactivé.'), 'FILL');
  const cards = F('Abonnements', 'HORIZONTAL', { gap: 24, align: 'MIN' }); add(main, cards, 'FILL');
  for (const d of SUBS) await subCard(cards, d, 382);
  add(main, await txt('Dernières commandes', 'h2', 'ink', 'Titre'));
  const tbl = F('Commandes', 'VERTICAL', { r: 12 }); add(main, tbl, 'FILL'); await fill(tbl, 'white'); await stroke(tbl, 'line', 1); tbl.clipsContent = true;
  const OC = [['Commande', 0], ['Date', 130], ['Montant TTC', 130], ['Statut', 120], ['Facture', 90]];
  const ORD = [['SNT-2026-01482 · EDR Pro + SOC', '30/11/2026', '6 518,40 €', 'Payée'], ['SNT-2026-01107 · SOC 24/7', '30/10/2026', '1 068,00 €', 'Payée'], ['SNT-2026-00871 · EDR Pro (essai)', '01/10/2026', '0,00 €', 'Remboursée']];
  for (let r = -1; r < ORD.length; r++) {
    const rw = F('Ligne', 'HORIZONTAL', { pad: [14, 20], gap: 16, align: 'CENTER' }); add(tbl, rw, 'FILL'); if (r < 0) await fill(rw, 'mist'); else await stroke(rw, 'line', 1, [1, 0, 0, 0]);
    for (let i = 0; i < OC.length; i++) {
      const cell = F(OC[i][0], 'HORIZONTAL', { justify: i === 2 ? 'MAX' : 'MIN' }); add(rw, cell, i === 0 ? 'FILL' : undefined); if (i) fixW(cell, OC[i][1]);
      if (r < 0) { add(cell, await txt(OC[i][0], 'label', 'slate', 'Titre')); continue; }
      if (i === 3) { const bd = badge(ORD[r][3] === 'Payée' ? 'Disponible' : 'Maintenance', ORD[r][3]); add(cell, bd); continue; }
      if (i === 4) { const l = await txt('PDF ↓', 'medium', 'teal', 'Lien'); add(cell, l); continue; }
      add(cell, await txt(ORD[r][i], i === 2 ? 'priceS' : (i === 0 ? 'medium' : 'small'), 'ink', OC[i][0]));
    }
  }
  await dfooter(D.acct);
}
// ---------------------------------------------------------------------------
// v0.3 · Composants du back-office et outils partagés
// ---------------------------------------------------------------------------
{
  const row = await section('Back-office · menu latéral, options, étiquettes');
  // Entrée du menu latéral : défaut, survol, active
  let comps = [];
  for (const st of ['Défaut', 'Survol', 'Actif']) {
    const c = figma.createComponent(); c.name = 'État=' + st;
    c.layoutMode = 'HORIZONTAL'; c.resize(216, 40); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 10; c.paddingLeft = c.paddingRight = 12; c.itemSpacing = 10; c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = 8;
    if (st === 'Défaut') c.fills = []; else await fill(c, 'night2');
    const mk = rect('Repère', 3, 16, 2); if (st === 'Actif') await fill(mk, 'amber'); else mk.fills = []; add(c, mk);
    add(c, await txt('Dashboard', st === 'Actif' ? 'bold' : 'medium', st === 'Défaut' ? 'onDark' : 'white', 'Libellé'), 'FILL');
    const n = F('Compteur', 'HORIZONTAL', { pad: [1, 6], r: 9 }); await fill(n, 'amber'); add(c, n); add(n, await txt('3', 'caption', 'night', 'Nombre')); n.visible = false;
    comps.push(c);
  }
  const nb = F('Fond sombre', 'HORIZONTAL', { pad: [16, 16], r: 8 }); await fill(nb, 'night'); add(row, nb);
  comps.forEach(c => add(nb, c));
  let set = figma.combineAsVariants(comps, nb); set.name = 'Menu back-office'; gridVariants(set, 1, 8);
  KEY.boNav = textProps(set, ['Libellé']);
  await on(variant(set, { 'État': 'Défaut' }), HOVER, chg(variant(set, { 'État': 'Survol' }), TR.smart(0.12)));
  SET.boNav = set;
  // Option à choisir (bouton radio en carte)
  comps = [];
  for (const sel of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Sélection=' + sel;
    c.layoutMode = 'HORIZONTAL'; c.resize(280, 56); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 10; c.paddingLeft = c.paddingRight = 12; c.itemSpacing = 10; c.counterAxisAlignItems = 'MIN'; c.cornerRadius = 6;
    await fill(c, sel === 'Oui' ? 'teal50' : 'white'); await stroke(c, sel === 'Oui' ? 'teal' : 'line', 1.5);
    const dot = F('Bouton radio', 'HORIZONTAL', { r: 9 }); fixWH(dot, 18, 18); await fill(dot, 'white'); await stroke(dot, sel === 'Oui' ? 'teal' : 'slate', sel === 'Oui' ? 5 : 1.5); add(c, dot);
    const tx = F('Textes', 'VERTICAL', { gap: 1 }); add(c, tx, 'FILL');
    add(tx, await txt('Available', 'medium', 'ink', 'Libellé'), 'FILL');
    add(tx, await txt('Can be bought right away', 'caption', 'slate', 'Détail'), 'FILL');
    comps.push(c); add(row, c);
  }
  set = figma.combineAsVariants(comps, row); set.name = 'Option'; gridVariants(set, 2, 16);
  KEY.radio = textProps(set, ['Libellé', 'Détail']);
  await on(variant(set, { 'Sélection': 'Non' }), CLICK, chg(variant(set, { 'Sélection': 'Oui' }), TR.smart(0.12)));
  SET.radio = set;
  // Étiquette (caractéristique, formulation)
  const tg = figma.createComponent(); tg.name = 'Étiquette';
  tg.layoutMode = 'HORIZONTAL'; tg.primaryAxisSizingMode = 'AUTO'; tg.counterAxisSizingMode = 'AUTO';
  tg.paddingTop = tg.paddingBottom = 6; tg.paddingLeft = tg.paddingRight = 8; tg.itemSpacing = 6; tg.counterAxisAlignItems = 'CENTER'; tg.cornerRadius = 4;
  await fill(tg, 'teal50');
  add(tg, await txt('Windows', 'medium', 'tealDark', 'Libellé'));
  const x = await txt('×', 'medium', 'tealDark', 'Retirer'); x.opacity = 0.6; add(tg, x);
  add(row, tg); KEY.tag = textProps(tg, ['Libellé']); COMP.tag = tg;
}
function boNav(label, active, count) {
  const i = variant(SET.boNav, { 'État': active ? 'Actif' : 'Défaut' }).createInstance();
  setTexts(i, KEY.boNav, { 'Libellé': label }); i.name = 'Menu · ' + label;
  if (count) { const c = i.findOne(n => n.name === 'Compteur'); c.visible = true; c.findOne(n => n.name === 'Nombre').characters = String(count); }
  return i;
}
function radioOpt(label, detail, on_) { const i = variant(SET.radio, { 'Sélection': on_ ? 'Oui' : 'Non' }).createInstance(); setTexts(i, KEY.radio, { 'Libellé': label, 'Détail': detail }); i.name = 'Option · ' + label; return i; }
function tag(label) { const i = COMP.tag.createInstance(); setTexts(i, KEY.tag, { 'Libellé': label }); i.name = 'Étiquette · ' + label; return i; }
async function addTag(parent, label) {
  const a = F('Ajouter', 'HORIZONTAL', { pad: [5, 8], r: 4 }); await stroke(a, 'line', 1.5); add(parent, a);
  try { a.dashPattern = [4, 3]; } catch (e) {}
  add(a, await txt(label, 'medium', 'slate', 'Libellé')); return a;
}
// Case à cocher seule (tableaux)
async function cbox(on_) {
  const b = F('Case', 'HORIZONTAL', { r: 4, align: 'CENTER', justify: 'CENTER' }); fixWH(b, 18, 18);
  if (on_) { await fill(b, 'teal'); add(b, svgNode('Coche', SVG.check, 14)); } else { await fill(b, 'white'); await stroke(b, 'slate', 1.5); }
  return b;
}
// Lignes clé / valeur alignées
async function kvList(parent, rows) {
  const l = F('Détails', 'VERTICAL', { gap: 8 }); add(parent, l, 'FILL');
  for (const [k, v, mono] of rows) {
    const r = F(k, 'HORIZONTAL', { gap: 12, align: 'MIN' }); add(l, r, 'FILL');
    add(r, await txt(k, 'small', 'slate', 'Clé')); grow(r);
    if (typeof v === 'string') { const t = await txt(v, mono ? 'priceS' : 'small', 'ink', 'Valeur'); if (mono) t.fontSize = 13; t.textAlignHorizontal = 'RIGHT'; add(r, t); }
    else add(r, v);
  }
  return l;
}
// Carte blanche avec titre
async function boCard(parent, title, hint, sizing) {
  const c = F(title || 'Carte', 'VERTICAL', { gap: 14, pad: [20, 20], r: 12 }); add(parent, c, sizing === undefined ? 'FILL' : sizing);
  await fill(c, 'white'); await stroke(c, 'line', 1); await effect(c, 'card');
  if (title) {
    const h = F('En-tête', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(c, h, 'FILL');
    add(h, await txt(title, 'h3', 'ink', 'Titre')); grow(h);
    if (typeof hint === 'string') add(h, await txt(hint, 'caption', 'slate', 'Aide'));
    else if (hint) add(h, hint);
  }
  return c;
}
// Onglets de langue FR / EN (point vert = traduit, losange ambre = manquant)
async function langTabs(parent, tabs) {
  const t = F('Langues', 'HORIZONTAL', { gap: 4 }); add(parent, t, 'FILL'); await stroke(t, 'line', 1, [0, 0, 1, 0]);
  for (const [code, on_, ok] of tabs) {
    const it = F(code, 'HORIZONTAL', { gap: 6, pad: [8, 10], align: 'CENTER' }); add(t, it);
    if (on_) await stroke(it, 'teal', 2, [0, 0, 2, 0]);
    const d = ok ? figma.createEllipse() : rect('Repère', 6, 6, 1); d.name = ok ? 'Traduit' : 'À traduire'; d.resize(6, 6); if (!ok) d.rotation = 45; await fill(d, ok ? 'ok' : 'warn'); add(it, d);
    add(it, await txt(code, 'label', on_ ? 'ink' : 'slate', 'Code'));
  }
  return t;
}
// Éditeur de texte riche
async function editor(parent, text, counter) {
  const e = F('Éditeur', 'VERTICAL', { r: 6, clip: true }); add(parent, e, 'FILL'); await fill(e, 'white'); await stroke(e, 'line', 1.5);
  const tb = F('Outils', 'HORIZONTAL', { gap: 4, pad: [6, 8], align: 'CENTER' }); add(e, tb, 'FILL'); await fill(tb, 'mist'); await stroke(tb, 'line', 1, [0, 0, 1, 0]);
  for (const k of ['B', 'I', '|', '• List', '1. List', '|', 'Link']) {
    if (k === '|') { const s = rect('Séparateur', 1, 16); await fill(s, 'line'); add(tb, s); continue; }
    const b = F(k, 'HORIZONTAL', { pad: [4, 7], r: 4 }); add(tb, b); const t = await txt(k, 'bold', 'slate', 'Outil'); t.fontSize = 12; add(b, t);
  }
  const bd = F('Texte', 'VERTICAL', { pad: [10, 12] }); add(e, bd, 'FILL');
  add(bd, await txt(text, 'small', 'ink', 'Contenu'), 'FILL');
  if (counter) {
    const ft = F('Pied', 'HORIZONTAL', { pad: [6, 12], align: 'CENTER' }); add(e, ft, 'FILL'); await stroke(ft, 'line', 1, [1, 0, 0, 0]);
    add(ft, await txt(counter[0], 'caption', 'slate', 'Aide')); grow(ft); add(ft, await txt(counter[1], 'caption', 'slate', 'Compteur'));
  }
  return e;
}
// Petite pastille de catégorie ou de couleur
async function swatch(k, s) { const r = rect('Pastille', s || 10, s || 10, 2); await fill(r, k); return r; }
// Poignée de glisser-déposer (2 × 3 points)
async function grip() {
  const g = F('Poignée', null, {}); g.resize(10, 16);
  for (let i = 0; i < 6; i++) { const d = figma.createEllipse(); d.name = 'Point'; d.resize(3, 3); await fill(d, 'slate', 0.7); g.appendChild(d); d.x = (i % 2) * 6; d.y = Math.floor(i / 2) * 6 + 1; }
  return g;
}
// Bouton « danger » (contour ou plein)
async function dangerBtn(label, solid) {
  const b = F('Bouton · ' + label, 'HORIZONTAL', { pad: [10, 14], r: 6, align: 'CENTER', justify: 'CENTER' });
  if (solid) await fill(b, 'err'); else { await fill(b, 'white'); await stroke(b, 'err', 1.5); }
  add(b, await txt(label, 'bold', solid ? 'white' : 'err', 'Libellé'));
  return b;
}
// Liste de sélection (filtre)
async function selectBox(label) {
  const s = F('Sélecteur · ' + label, 'HORIZONTAL', { gap: 8, pad: [9, 12], r: 6, align: 'CENTER' }); await fill(s, 'white'); await stroke(s, 'line', 1.5);
  add(s, await txt(label, 'medium', 'ink', 'Libellé'));
  const ch = COMP.i_chevron.createInstance(); ch.rescale(0.6); add(s, ch);
  return s;
}
// Tableau générique : colonnes [titre, largeur (0 = remplit), alignement]
async function boTable(parent, cols, rows, o) {
  o = o || {};
  const t = F(o.name || 'Tableau', 'VERTICAL', { r: 12, clip: true }); add(parent, t, 'FILL'); await fill(t, 'white'); await stroke(t, 'line', 1); if (!o.flat) await effect(t, 'card');
  const head = F('Colonnes', 'HORIZONTAL', { pad: [10, 20], gap: 16, align: 'CENTER' }); add(t, head, 'FILL'); await fill(head, 'mist');
  for (const [title, w, al] of cols) {
    const c = F(title || 'Sélection', 'HORIZONTAL', { justify: al || 'MIN', align: 'CENTER' }); add(head, c, w ? undefined : 'FILL'); if (w) fixW(c, w);
    if (title === '☐') add(c, await cbox(false)); else if (title) add(c, await txt(title, 'label', 'slate', 'Titre'));
  }
  const out = [];
  for (let r = 0; r < rows.length; r++) {
    const rw = F('Ligne ' + (r + 1), 'HORIZONTAL', { pad: [o.dense ? 10 : 12, 20], gap: 16, align: 'CENTER' }); add(t, rw, 'FILL'); await stroke(rw, 'line', 1, [1, 0, 0, 0]);
    if (o.selected && o.selected.includes(r)) await fill(rw, 'teal50');
    for (let i = 0; i < cols.length; i++) {
      const [title, w, al] = cols[i];
      const c = F(title || 'Cellule', 'VERTICAL', { gap: 2, align: al === 'MAX' ? 'MAX' : 'MIN' }); add(rw, c, w ? undefined : 'FILL'); if (w) fixW(c, w);
      const v = rows[r][i];
      if (v === null || v === undefined) continue;
      if (typeof v === 'string') add(c, await txt(v, (o.styles && o.styles[i]) || 'small', (o.colors && o.colors[i]) || 'ink', title || 'Valeur'));
      else if (Array.isArray(v)) { add(c, await txt(v[0], (o.styles && o.styles[i]) || 'bold', 'ink', 'Principal')); add(c, await txt(v[1], 'caption', 'slate', 'Secondaire')); }
      else add(c, await v());
    }
    out.push(rw);
  }
  return { t, rows: out };
}
// Gabarit d'écran du back-office : menu latéral sombre + zone principale
const BO_NAV = [['Dashboard', 'dash'], ['Products', 'prod'], ['Homepage', 'home'], ['Orders', 'ord'], ['Subscriptions', 'sub'], ['Customers', 'cus'], ['Messages', 'msg'], ['Chatbot FAQ', 'faq'], ['Settings', 'set']];
const BON = [];
async function boShell(name, active) {
  const s = F(name, 'HORIZONTAL', {}); DP.appendChild(s);
  s.resize(1440, 900); s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'AUTO'; try { s.minHeight = 900; } catch (e) {}
  await fill(s, 'mist'); s.clipsContent = true;
  const sb = F('Sidebar', 'VERTICAL', { gap: 4, pad: [24, 16] }); add(s, sb); fixW(sb, 248); sb.layoutSizingVertical = 'FILL'; await fill(sb, 'night');
  const lg = F('Marque', 'HORIZONTAL', { gap: 8, align: 'CENTER', pad: [0, 8, 24, 8] }); add(sb, lg, 'FILL');
  add(lg, COMP.logoDark.createInstance());
  const tg = F('Admin', 'HORIZONTAL', { pad: [3, 6], r: 4 }); await fill(tg, 'night2'); add(lg, tg); add(tg, await txt('Admin', 'label', 'amber', 'Libellé'));
  for (const [t, k] of BO_NAV) { const it = boNav(t, k === active, t === 'Messages' ? 3 : 0); add(sb, it, 'FILL'); BON.push([it, k, s]); }
  grow(sb).layoutSizingVertical = 'FILL';
  const me = F('Utilisateur', 'HORIZONTAL', { gap: 10, align: 'CENTER', pad: [14, 8, 0, 8] }); add(sb, me, 'FILL'); await stroke(me, 'night2', 1, [1, 0, 0, 0]);
  const av = F('Avatar', 'HORIZONTAL', { r: 16, align: 'CENTER', justify: 'CENTER' }); fixWH(av, 32, 32); await fill(av, 'tealLight'); add(av, await txt('TH', 'bold', 'night', 'Initiales')); add(me, av);
  const mt = F('Nom', 'VERTICAL', { gap: 0 }); add(me, mt, 'FILL'); add(mt, await txt('Thomas', 'bold', 'white', 'Nom')); add(mt, await txt('E-commerce manager', 'caption', 'onDark', 'Rôle'));
  const m = F('Main', 'VERTICAL', { gap: 24, pad: [24, 32, 40, 32] }); add(s, m, 'FILL');
  return { s, m };
}
// Barre de titre : fil d'Ariane, titre, badge, sous-titre, actions à droite
async function boTop(m, title, o) {
  o = o || {};
  const tb = F('Barre', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(m, tb, 'FILL');
  const tt = F('Titre', 'VERTICAL', { gap: 4 }); add(tb, tt, 'FILL');
  let crumb = null;
  if (o.crumb) { const cr = F('Fil d’Ariane', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(tt, cr); crumb = await txt(o.crumb[0], 'medium', 'teal', 'Lien'); add(cr, crumb); add(cr, await txt('/  ' + o.crumb[1], 'small', 'slate', 'Page')); }
  const tr = F('Ligne titre', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(tt, tr);
  add(tr, await txt(title, 'h1', 'ink', 'Titre'));
  if (o.badge) add(tr, badge(o.badge[0], o.badge[1]));
  if (o.sub) add(tt, await txt(o.sub, 'small', 'slate', 'Sous-titre'));
  const acts = F('Actions', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(tb, acts);
  return { acts, crumb };
}
// Deux colonnes : principale (remplit) et latérale (largeur fixe)
function twoCols(m, w) {
  const r = F('Colonnes', 'HORIZONTAL', { gap: 20, align: 'MIN' }); add(m, r, 'FILL');
  const a = F('Principale', 'VERTICAL', { gap: 20 }); add(r, a, 'FILL');
  const b = F('Latérale', 'VERTICAL', { gap: 20 }); add(r, b); fixW(b, w || 340);
  return [a, b];
}
// Indicateurs en haut d'écran
async function kpiRow(m, list) {
  const kr = F('KPI', 'HORIZONTAL', { gap: 16 }); add(m, kr, 'FILL');
  for (const [l, v, d, tone] of list) {
    const k = F(l, 'VERTICAL', { gap: 8, pad: [16, 18], r: 12 }); add(kr, k, 'FILL'); await fill(k, 'white'); await stroke(k, 'line', 1); await effect(k, 'card');
    add(k, await txt(l, 'label', 'slate', 'Libellé'), 'FILL');
    const vr = F('Valeur', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(k, vr, 'FILL');
    const vt = await txt(v, 'price', 'ink', 'Valeur'); vt.fontSize = 24; add(vr, vt);
    if (d) { const dl = F('Évolution', 'HORIZONTAL', { pad: [3, 7], r: 999 }); await fill(dl, tone === 'bad' ? 'errBg' : tone === 'neutral' ? 'track' : 'okBg'); add(vr, dl); add(dl, await txt(d, 'caption', tone === 'bad' ? 'err' : tone === 'neutral' ? 'slate' : 'ok', 'Texte')); }
  }
  return kr;
}
// D08 Back-office (en anglais, comme demandé par le cahier)
{
  // Composant : ligne de tableau avec survol
  const row0 = await section('Ligne de tableau back-office · survol');
  const comps = [];
  const BC = [['Order', 130], ['Customer', 0], ['Product', 200], ['Amount', 120], ['Status', 120], ['Date', 110]];
  for (const h of ['Non', 'Oui']) {
    const c = figma.createComponent(); c.name = 'Survol=' + h;
    c.layoutMode = 'HORIZONTAL'; c.resize(1064, 52); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
    c.paddingTop = c.paddingBottom = 12; c.paddingLeft = c.paddingRight = 20; c.itemSpacing = 16; c.counterAxisAlignItems = 'CENTER';
    await fill(c, h === 'Oui' ? 'teal50' : 'white'); await stroke(c, 'line', 1, [1, 0, 0, 0]);
    const vals = ['#SNT-01482', 'Exemple Industrie SAS', 'EDR Pro + SOC 24/7', '6 518,40 €', null, '30 Nov 2026'];
    for (let i = 0; i < BC.length; i++) {
      const cell = F(BC[i][0], 'HORIZONTAL', { gap: 8, align: 'CENTER', justify: i === 3 ? 'MAX' : 'MIN' }); add(c, cell, i === 1 ? 'FILL' : undefined); if (BC[i][1]) fixW(cell, BC[i][1]);
      if (i === 4) { add(cell, badge('Disponible', 'Paid')); continue; }
      add(cell, await txt(vals[i], i === 0 || i === 3 ? 'priceS' : (i === 1 ? 'bold' : 'small'), i === 0 ? 'teal' : 'ink', BC[i][0]));
    }
    comps.push(c); add(row0, c);
  }
  const set = figma.combineAsVariants(comps, row0); set.name = 'Ligne back-office'; gridVariants(set, 1, 16);
  const KB = textProps(set, ['Order', 'Customer', 'Product', 'Amount', 'Date']);
  await on(variant(set, { Survol: 'Non' }), HOVER, chg(variant(set, { Survol: 'Oui' }), TR.smart(0.12)));

  // Écran (gabarit partagé du back-office)
  const { s, m } = await boShell('D08 · Back-office · Dashboard', 'dash');
  const tb = F('Barre', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(m, tb, 'FILL');
  const tt = F('Titre', 'VERTICAL', { gap: 2 }); add(tb, tt, 'FILL');
  add(tt, await txt('Dashboard', 'h1', 'ink', 'Titre')); add(tt, await txt('Monday 30 November 2026 · data refreshed 2 min ago', 'small', 'slate', 'Sous-titre'));
  const sf = F('Search', 'HORIZONTAL', { gap: 8, pad: [9, 12], r: 6, align: 'CENTER' }); await fill(sf, 'white'); await stroke(sf, 'line', 1.5); add(tb, sf); fixW(sf, 260);
  const si = COMP.i_search.createInstance(); si.rescale(0.7); add(sf, si); add(sf, await txt('Search orders, customers…', 'small', 'slate', 'Indication'));
  const per = F('Period', 'HORIZONTAL', { pad: [9, 12], r: 6 }); await fill(per, 'white'); await stroke(per, 'line', 1.5); add(tb, per); add(per, await txt('Last 30 days ▾', 'medium', 'ink', 'Libellé'));
  add(tb, await button('Export CSV', 'Secondaire'));
  // KPI
  const kr = F('KPI', 'HORIZONTAL', { gap: 16 }); add(m, kr, 'FILL');
  const KPI = [['Monthly recurring revenue', '48 320 €', '+12,4 %', true], ['Active subscriptions', '1 284', '+86', true], ['New customers', '37', '+9 vs Oct.', true], ['Churn rate', '1,8 %', '−0,3 pt', true]];
  for (const [l, v, d, good] of KPI) {
    const k = F(l, 'VERTICAL', { gap: 8, pad: [18, 20], r: 12 }); add(kr, k, 'FILL'); await fill(k, 'white'); await stroke(k, 'line', 1); await effect(k, 'card');
    add(k, await txt(l, 'label', 'slate', 'Libellé'), 'FILL');
    const vr = F('Valeur', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(k, vr, 'FILL');
    add(vr, await txt(v, 'price', 'ink', 'Valeur'));
    const dl = F('Évolution', 'HORIZONTAL', { pad: [3, 7], r: 999 }); await fill(dl, good ? 'okBg' : 'errBg'); add(vr, dl); add(dl, await txt(d, 'caption', good ? 'ok' : 'err', 'Texte'));
  }
  // Graphique + top produits
  const cr = F('Graphiques', 'HORIZONTAL', { gap: 16, align: 'MIN' }); add(m, cr, 'FILL');
  const ch = F('Revenue by category', 'VERTICAL', { gap: 16, pad: [20, 24], r: 12 }); add(cr, ch, 'FILL'); await fill(ch, 'white'); await stroke(ch, 'line', 1); await effect(ch, 'card');
  const chh = F('En-tête', 'HORIZONTAL', { gap: 16, align: 'CENTER' }); add(ch, chh, 'FILL');
  add(chh, await txt('Revenue by category', 'h3', 'ink', 'Titre')); grow(chh);
  const CATC = [['SOC', 'cSoc'], ['EDR', 'cEdr'], ['XDR', 'cXdr'], ['Cloud', 'cCloud']];
  for (const [n, k] of CATC) { const lgd = F('Légende ' + n, 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(chh, lgd); const sq = rect('Pastille', 10, 10, 2); await fill(sq, k); add(lgd, sq); add(lgd, await txt(n, 'caption', 'slate', 'Libellé')); }
  const CW = 1440 - 248 - 64 - 16 - 340 - 48, CH = 220;
  const area = F('Zone', null, {}); area.resize(CW, CH + 22); add(ch, area);
  for (let g = 0; g <= 4; g++) {
    const y = Math.round(g * CH / 4);
    const gl = rect('Grille', CW - 44, 1); await fill(gl, 'line'); area.appendChild(gl); gl.x = 44; gl.y = y;
    const lb = await txt((60 - g * 15) + ' k€', 'caption', 'slate', 'Graduation'); area.appendChild(lb); lb.x = 0; lb.y = y - 8;
  }
  const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const DATA = [[9, 11, 4, 3], [9, 12, 4, 3], [10, 12, 5, 3], [10, 13, 5, 4], [11, 13, 5, 4], [11, 14, 6, 4], [12, 14, 6, 4], [12, 15, 6, 5], [13, 15, 7, 5], [13, 16, 7, 5], [14, 17, 8, 6], [15, 18, 9, 6]];
  const slot = (CW - 44) / 12, bw = 22;
  for (let i = 0; i < 12; i++) {
    let y = CH; const x = Math.round(44 + i * slot + (slot - bw) / 2);
    for (let c = 0; c < 4; c++) { const h = Math.round(DATA[i][c] / 60 * CH); y -= h; const r = rect(MONTHS[i] + ' ' + CATC[c][0], bw, h); await fill(r, CATC[c][1]); area.appendChild(r); r.x = x; r.y = y; if (c === 3) { r.topLeftRadius = 3; r.topRightRadius = 3; } }
    const ml = await txt(MONTHS[i], 'caption', 'slate', 'Mois'); area.appendChild(ml); ml.x = x - 2; ml.y = CH + 6;
  }
  const tp = F('Top products', 'VERTICAL', { gap: 14, pad: [20, 20], r: 12 }); add(cr, tp); fixW(tp, 340); await fill(tp, 'white'); await stroke(tp, 'line', 1); await effect(tp, 'card');
  add(tp, await txt('Top products · 30 days', 'h3', 'ink', 'Titre'));
  for (const [n, k, v, r] of [['Sentivo EDR Pro', 'cEdr', '18 420 €', 1], ['Sentivo SOC 24/7', 'cSoc', '14 240 €', 0.77], ['XDR Enterprise', 'cXdr', '8 930 €', 0.48], ['Cloud Guard', 'cCloud', '4 210 €', 0.23], ['EDR Essentials', 'cEdr', '2 520 €', 0.14]]) {
    const it = F(n, 'VERTICAL', { gap: 6 }); add(tp, it, 'FILL');
    const l = F('Ligne', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(it, l, 'FILL');
    const dt = figma.createEllipse(); dt.name = 'Catégorie'; dt.resize(8, 8); await fill(dt, k); add(l, dt);
    add(l, await txt(n, 'medium', 'ink', 'Nom'), 'FILL'); add(l, await txt(v, 'priceS', 'ink', 'Montant'));
    const tr = F('Jauge', null, { r: 3, clip: true }); tr.resize(300, 6); await fill(tr, 'track'); add(it, tr);
    const u = rect('Part', Math.max(6, 300 * r), 6, 3); await fill(u, k); tr.appendChild(u);
  }
  // Commandes récentes
  const ot = F('Recent orders', 'VERTICAL', { r: 12 }); add(m, ot, 'FILL'); await fill(ot, 'white'); await stroke(ot, 'line', 1); await effect(ot, 'card'); ot.clipsContent = true;
  const oh = F('En-tête', 'HORIZONTAL', { pad: [16, 20], align: 'CENTER' }); add(ot, oh, 'FILL');
  add(oh, await txt('Recent orders', 'h3', 'ink', 'Titre')); grow(oh); add(oh, await txt('View all →', 'medium', 'teal', 'Lien'));
  const hr = F('Colonnes', 'HORIZONTAL', { pad: [10, 20], gap: 16 }); add(ot, hr, 'FILL'); await fill(hr, 'mist');
  for (let i = 0; i < BC.length; i++) { const c = F(BC[i][0], 'HORIZONTAL', { justify: i === 3 ? 'MAX' : 'MIN' }); add(hr, c, i === 1 ? 'FILL' : undefined); if (BC[i][1]) fixW(c, BC[i][1]); add(c, await txt(BC[i][0], 'label', 'slate', 'Titre')); }
  const ORD = [['#SNT-01482', 'Exemple Industrie SAS', 'EDR Pro + SOC 24/7', '6 518,40 €', 'Disponible', 'Paid', '30 Nov 2026'], ['#SNT-01481', 'Laboratoires Morel', 'XDR Enterprise', '2 145,60 €', 'Disponible', 'Paid', '30 Nov 2026'], ['#SNT-01480', 'Transports Barbier', 'EDR Essentials', '705,60 €', 'Maintenance', 'Pending', '29 Nov 2026'], ['#SNT-01479', 'Mairie de Vénissieux', 'Cloud Guard', '1 512,00 €', 'Disponible', 'Paid', '29 Nov 2026'], ['#SNT-01478', 'Atelier Nordique', 'EDR Pro', '908,40 €', 'Indisponible', 'Refunded', '28 Nov 2026']];
  for (const o of ORD) {
    const r = variant(set, { Survol: 'Non' }).createInstance(); add(ot, r, 'FILL');
    setTexts(r, KB, { Order: o[0], Customer: o[1], Product: o[2], Amount: o[3], Date: o[6] });
    setStatus(r.findOne(n => n.type === 'INSTANCE' && n.name === 'Badge'), o[4]);
    setTexts(r.findOne(n => n.type === 'INSTANCE' && n.name === 'Badge'), KEY.badge, { 'Libellé': o[5] });
    r.name = 'Commande ' + o[0];
  }
  D.bo = s;
}
// ---------------------------------------------------------------------------
// v0.3 · Back-office : écrans de gestion (UC20 à UC26)
// ---------------------------------------------------------------------------
const BOS = { dash: D.bo };
// D09 Connexion avec double authentification (UC20)
{
  const s = F('D09 · Back-office · Connexion 2FA', 'HORIZONTAL', {}); DP.appendChild(s);
  s.resize(1440, 900); s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'FIXED'; s.clipsContent = true; await fill(s, 'mist');
  const l = F('Présentation', 'VERTICAL', { pad: [48, 64], clip: true }); add(s, l, 'FILL', 'FILL'); await fill(l, 'night');
  l.primaryAxisAlignItems = 'SPACE_BETWEEN';
  const bgp = pic('Radar', 'radar', 760, 570); absolute(l, bgp, 0, 330); bgp.opacity = 0.6;
  const lg = F('Marque', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(l, lg);
  add(lg, COMP.logoDark.createInstance());
  const tg = F('Admin', 'HORIZONTAL', { pad: [3, 6], r: 4 }); await fill(tg, 'night2'); add(lg, tg); add(tg, await txt('Admin', 'label', 'amber', 'Libellé'));
  const cp = F('Message', 'VERTICAL', { gap: 16 }); add(l, cp);
  const h = await txt('Back-office reserved for the Sentivo team', 'display', 'white', 'Titre'); add(cp, h); h.resize(460, h.height); h.textAutoResize = 'HEIGHT';
  const p = await txt('Every sign-in is logged with its IP address and device. Sessions close after 30 minutes without activity.', 'body', 'onDark', 'Texte'); add(cp, p); p.resize(440, p.height); p.textAutoResize = 'HEIGHT';
  add(l, await txt('admin.sentivo.com · v1.0', 'caption', 'onDark', 'Version'));
  const r = F('Connexion', 'VERTICAL', { align: 'CENTER', justify: 'CENTER' }); add(s, r, 'FILL', 'FILL');
  const c = F('Carte', 'VERTICAL', { gap: 18, pad: [32, 32], r: 16 }); add(r, c); fixW(c, 440); await fill(c, 'white'); await stroke(c, 'line', 1); await effect(c, 'hover');
  const st = F('Étapes', 'HORIZONTAL', { gap: 6 }); add(c, st, 'FILL');
  for (const [t, k] of [['Password', 'teal'], ['Second factor', 'amber']]) {
    const e = F(t, 'VERTICAL', { gap: 6 }); add(st, e, 'FILL');
    const b = rect('Barre', 10, 4, 2); await fill(b, k); add(e, b, 'FILL');
    add(e, await txt(t, k === 'amber' ? 'bold' : 'caption', k === 'amber' ? 'ink' : 'slate', 'Libellé'));
  }
  add(c, await txt('Two-step verification', 'h1', 'ink', 'Titre'), 'FILL');
  add(c, await txt('Enter the 6-digit code from your authenticator app for thomas@sentivo.com.', 'small', 'slate', 'Intro'), 'FILL');
  const otp = F('Code', 'HORIZONTAL', { gap: 8 }); add(c, otp, 'FILL');
  for (const [i, d] of ['3', '0', '7', '', '', ''].entries()) {
    const k = F('Chiffre ' + (i + 1), 'HORIZONTAL', { r: 8, align: 'CENTER', justify: 'CENTER' }); add(otp, k, 'FILL'); k.resize(k.width, 56); k.layoutSizingVertical = 'FIXED';
    await fill(k, 'white'); await stroke(k, i === 3 ? 'teal' : 'line', i === 3 ? 2 : 1.5); if (i === 3) await effect(k, 'focus');
    if (d) add(k, await txt(d, 'h2', 'ink', 'Chiffre'));
  }
  add(c, checkbox('Trust this browser for 12 hours', true));
  const vb = await button('Verify'); add(c, vb, 'FILL'); BOS.loginBtn = vb;
  const orr = F('Ou', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(c, orr, 'FILL');
  const l1 = rect('Filet', 10, 1); await fill(l1, 'line'); add(orr, l1, 'FILL'); add(orr, await txt('or', 'label', 'slate', 'Ou')); const l2 = rect('Filet', 10, 1); await fill(l2, 'line'); add(orr, l2, 'FILL');
  const key = F('Clé de sécurité', 'HORIZONTAL', { gap: 10, pad: [12, 14], r: 6, align: 'CENTER' }); add(c, key, 'FILL'); await stroke(key, 'line', 1.5);
  const ki = F('Pictogramme', 'HORIZONTAL', { r: 6, align: 'CENTER', justify: 'CENTER' }); fixWH(ki, 30, 30); await fill(ki, 'teal50'); const kl = COMP.i_lock.createInstance(); kl.rescale(0.75); add(ki, kl); add(key, ki);
  add(key, await txt('Use a security key (FIDO2)', 'medium', 'ink', 'Libellé'), 'FILL');
  const kc = COMP.i_chevron.createInstance(); kc.rescale(0.75); kc.rotation = 90; add(key, kc);
  const nt = await txt('Lost your device? Another administrator can reset your second factor. No SMS codes.', 'caption', 'slate', 'Aide'); nt.textAlignHorizontal = 'CENTER'; add(c, nt, 'FILL');
  BOS.login = s;
}
// D10 Produits (liste triable, sélection multiple)
{
  const { s, m } = await boShell('D10 · Back-office · Products', 'prod'); BOS.prod = s;
  const { acts } = await boTop(m, 'Products', { sub: '15 products in 4 categories · sorted by display priority' });
  const sf = F('Recherche', 'HORIZONTAL', { gap: 8, pad: [9, 12], r: 6, align: 'CENTER' }); await fill(sf, 'white'); await stroke(sf, 'line', 1.5); add(acts, sf); fixW(sf, 260);
  const si = COMP.i_search.createInstance(); si.rescale(0.7); add(sf, si); add(sf, await txt('Search products', 'small', 'slate', 'Indication'));
  const nb = await button('+ New product'); add(acts, nb); BOS.newBtn = nb;
  const bulk = F('Actions groupées', 'HORIZONTAL', { gap: 12, pad: [8, 12], r: 8, align: 'CENTER' }); add(m, bulk, 'FILL'); await fill(bulk, 'night');
  add(bulk, await txt('2 selected', 'bold', 'white', 'Sélection'));
  for (const t of ['Set status ▾', 'Export CSV']) { const b = F(t, 'HORIZONTAL', { pad: [7, 10], r: 6 }); await fill(b, 'white'); add(bulk, b); add(b, await txt(t, 'medium', 'teal', 'Libellé')); }
  const del = F('Delete…', 'HORIZONTAL', { pad: [7, 10], r: 6 }); await fill(del, 'err'); add(bulk, del); add(del, await txt('Delete…', 'medium', 'white', 'Libellé'));
  grow(bulk); add(bulk, await txt('A confirmation will be asked before deleting.', 'caption', 'onDark', 'Aide'));
  const PR = [['1', 'Sentivo EDR Pro', 'EDR', 'Per device · M/Y', '8,90 €', '412', 'Disponible', 'Available', '28/11/2026', true],
    ['2', 'Sentivo XDR Enterprise', 'XDR', 'Per user · M/Y', '14,90 €', '138', 'Disponible', 'Available', '25/11/2026', true],
    ['3', 'Sentivo SOC 24/7', 'SOC', 'Flat fee · M/Y', '890,00 €', '57', 'Disponible', 'Available', '20/11/2026'],
    ['—', 'Sentivo EDR Essentials', 'EDR', 'Per device · M/Y', '4,90 €', '689', 'Disponible', 'Available', '02/11/2026'],
    ['—', 'Sentivo EDR + MDR', 'EDR', 'Per device · M/Y', '15,90 €', '24', 'Maintenance', 'Maintenance', '30/11/2026'],
    ['—', 'Sentivo EDR Mobile', 'EDR', 'Per device · M', '3,20 €', '0', 'Indisponible', 'Unavailable', '12/10/2026']];
  const CK = { SOC: 'cSoc', EDR: 'cEdr', XDR: 'cXdr', Cloud: 'cCloud' };
  const rows = PR.map(r => [async () => cbox(!!r[9]), r[0], r[1], async () => { const f = F('Catégorie', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(f, await swatch(CK[r[2]], 8)); add(f, await txt(r[2], 'small', 'ink', 'Nom')); return f; }, r[3], r[4], r[5], async () => badge(r[6], r[7]), r[8]]);
  const { rows: rr } = await boTable(m, [['☐', 18], ['Priority ↓', 80], ['Product', 0], ['Category', 100], ['Pricing model', 150], ['Price', 90, 'MAX'], ['Active subs', 100, 'MAX'], ['Status', 120], ['Updated', 96]], rows,
    { styles: [null, 'priceS', 'bold', null, 'small', 'priceS', 'priceS', null, 'small'], colors: [null, 'slate'], selected: [0, 1] });
  BOS.rowMobile = rr[5];
  const ft = F('Pagination', 'HORIZONTAL', { align: 'CENTER' }); add(m, ft, 'FILL');
  add(ft, await txt('6 of 15 products', 'small', 'slate', 'Total')); grow(ft); add(ft, await selectBox('25 per page'));
}
// D11 Nouveau produit (formulaire de création)
{
  const { s, m } = await boShell('D11 · Back-office · New product', 'prod'); BOS.newp = s;
  const { acts, crumb } = await boTop(m, 'New product', { crumb: ['Products', 'New product'] }); BOS.newCrumb = crumb;
  const cancel = await button('Cancel', 'Fantôme'); add(acts, cancel); await back(cancel);
  add(acts, await button('Save as draft', 'Secondaire')); add(acts, await button('Publish'));
  add(m, alertBox('Attention', 'English description missing. You can publish now: the English site will show the French text until it is translated.'), 'FILL');
  const [a, b] = twoCols(m, 340);
  const g = await boCard(a, 'General');
  add(g, field('Product name *', 'Sentivo EDR Business', '', 'Focus'), 'FILL');
  const g2 = F('Ligne', 'HORIZONTAL', { gap: 16 }); add(g, g2, 'FILL');
  add(g2, field('Category *', 'EDR  ▾', ''), 'FILL'); add(g2, field('URL', 'sentivo.com/fr/edr/edr-business', 'Generated from the name, editable.'), 'FILL');
  const d = await boCard(a, 'Description', 'Shown on the product page and in search results');
  await langTabs(d, [['FR', true, true], ['EN', false, false]]);
  await editor(d, 'Protection des postes et serveurs pour les PME de 50 à 500 salariés. Détection comportementale, isolement d’un poste en un clic et restauration après rançongiciel, pilotés depuis une console unique.', ['Short summary: first 160 characters', '214 / 2 000']);
  const tf = await boCard(a, 'Technical features', 'Closed list, used by search filters');
  const tw = F('Étiquettes', 'HORIZONTAL', { gap: 8 }); add(tf, tw, 'FILL'); tw.layoutWrap = 'WRAP'; tw.counterAxisSpacing = 8;
  for (const t of ['Windows', 'macOS', 'Linux', 'Ransomware rollback', 'Device isolation']) add(tw, tag(t));
  await addTag(tw, '+ Add from list');
  const pr = await boCard(a, 'Pricing', 'Prices excl. VAT, in euros');
  const pm = F('Modèle', 'HORIZONTAL', { gap: 10 }); add(pr, pm, 'FILL');
  for (const [l, dd, on_] of [['Per device', 'Endpoints, servers', true], ['Per user', 'Mailboxes, accounts'], ['Flat fee', 'SOC, services']]) add(pm, radioOpt(l, dd, on_), 'FILL');
  const pf = F('Prix', 'HORIZONTAL', { gap: 16 }); add(pr, pf, 'FILL');
  add(pf, field('Monthly price / device *', '6,50 €', ''), 'FILL'); add(pf, field('Annual discount', '15 %', ''), 'FILL'); add(pf, field('Quantity', '5 – 1 000 devices', 'Above: quote request'), 'FILL');
  const calc = F('Calcul', 'HORIZONTAL', { pad: [10, 12], r: 6, align: 'CENTER' }); add(pr, calc, 'FILL'); await fill(calc, 'mist'); await stroke(calc, 'line', 1);
  add(calc, await txt('Yearly price on the site', 'small', 'slate', 'Libellé')); grow(calc); add(calc, await txt('5,53 € / device / month, i.e. 66,30 € / year', 'priceS', 'ink', 'Valeur'));
  const im = await boCard(a, 'Images', '1600 × 1000 px · PNG, JPG or WebP · 2 MB max');
  const ir = F('Vignettes', 'HORIZONTAL', { gap: 12 }); add(im, ir, 'FILL');
  const cov = F('Couverture', null, { r: 8, clip: true }); cov.resize(150, 94); add(ir, cov); const cp1 = pic('Visuel', 'dash', 150, 94); cov.appendChild(cp1);
  const cb = F('Badge', 'HORIZONTAL', { pad: [3, 5], r: 3 }); await fill(cb, 'amber'); cov.appendChild(cb); cb.x = 6; cb.y = 6; add(cb, await txt('Cover', 'label', 'night', 'Libellé'));
  add(ir, pic('Visuel 2', 'shieldgrid', 150, 94, 8));
  for (const [t1, t2] of [['Drop images', 'or browse'], ['Alt text', 'required for each image']]) {
    const dz = F(t1, 'VERTICAL', { gap: 2, r: 8, align: 'CENTER', justify: 'CENTER' }); fixWH(dz, 150, 94); await fill(dz, 'mist'); await stroke(dz, 'line', 1.5); try { dz.dashPattern = [4, 3]; } catch (e) {} add(ir, dz);
    add(dz, await txt(t1, 'bold', t1 === 'Drop images' ? 'teal' : 'slate', 'Titre')); add(dz, await txt(t2, 'caption', 'slate', 'Aide'));
  }
  const av = await boCard(b, 'Availability');
  for (const [l, dd, on_] of [['Available', 'Can be bought right away', true], ['Maintenance', 'Shown, purchase button disabled'], ['Unavailable', 'Shown at the end of lists']]) add(av, radioOpt(l, dd, on_), 'FILL');
  const ds = await boCard(b, 'Display');
  add(ds, field('Priority', '4', '1 shows first. Empty: sorted by availability, after prioritised products.'), 'FILL');
  for (const [l, on_] of [['Show in “Top products”', false], ['Free trial, 30 days', true]]) { const r = F(l, 'HORIZONTAL', { align: 'CENTER' }); add(ds, r, 'FILL'); add(r, await txt(l, 'small', 'ink', 'Libellé')); grow(r); add(r, toggle(on_)); }
  const ck = await boCard(b, 'Before publishing');
  for (const [l, ok] of [['Name and category', true], ['French description', true], ['English description', false], ['Monthly price', true], ['Cover image with alt text', true]]) {
    const r = F(l, 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(ck, r, 'FILL');
    const o = figma.createEllipse(); o.name = ok ? 'Fait' : 'À faire'; o.resize(14, 14); if (ok) await fill(o, 'ok'); else { await fill(o, 'white'); await stroke(o, 'slate', 1.5); } add(r, o);
    add(r, await txt(l, 'small', ok ? 'ok' : 'slate', 'Libellé'));
  }
}
// D12 Modifier un produit, puis D12b confirmation de suppression (superposition)
{
  const { s, m } = await boShell('D12 · Back-office · Edit product', 'prod'); BOS.edit = s;
  const { acts, crumb } = await boTop(m, 'Sentivo EDR Mobile', { crumb: ['Products', 'Sentivo EDR Mobile'], badge: ['Indisponible', 'Unavailable'] }); BOS.editCrumb = crumb;
  add(acts, await button('View on site ↗', 'Secondaire')); add(acts, await button('Save changes'));
  const [a, b] = twoCols(m, 340);
  const g = await boCard(a, 'General');
  add(g, field('Product name *', 'Sentivo EDR Mobile', ''), 'FILL');
  const g2 = F('Ligne', 'HORIZONTAL', { gap: 16 }); add(g, g2, 'FILL');
  add(g2, field('Category *', 'EDR  ▾', ''), 'FILL'); add(g2, field('URL', 'sentivo.com/fr/edr/edr-mobile', ''), 'FILL');
  const d = await boCard(a, 'Description');
  await langTabs(d, [['FR', true, true], ['EN', false, true]]);
  await editor(d, 'Protection des smartphones et tablettes de l’entreprise (Android et iOS) contre le phishing et les applications malveillantes.');
  const pr = await boCard(a, 'Pricing');
  const pf = F('Prix', 'HORIZONTAL', { gap: 16 }); add(pr, pf, 'FILL');
  add(pf, field('Monthly price / device', '3,20 €', ''), 'FILL'); add(pf, field('Annual discount', '— %', ''), 'FILL'); add(pf, field('Quantity', '5 – 500 devices', ''), 'FILL');
  const ac = await boCard(b, 'Activity');
  await kvList(ac, [['Active subscriptions', '0', true], ['Created', '04/03/2026'], ['Last change', '12/10/2026, Thomas']]);
  const dz = await boCard(b, 'Danger zone'); await fill(dz, 'errBg', 0.35); await stroke(dz, 'err', 1);
  const dzt = dz.findOne(n => n.name === 'Titre'); await fill(dzt, 'err');
  add(dz, await txt('Products with active subscriptions can only be withdrawn from sale.', 'small', 'slate', 'Aide'), 'FILL');
  const dr = F('Actions', 'HORIZONTAL', { gap: 8 }); add(dz, dr, 'FILL');
  add(dr, await dangerBtn('Withdraw from sale')); const delB = await dangerBtn('Delete…'); add(dr, delB); BOS.delBtn = delB;
  // Superposition
  const o = F('D12b · Back-office · Delete confirmation (overlay)', 'VERTICAL', { align: 'CENTER', justify: 'CENTER' }); DP.appendChild(o);
  o.resize(1440, 900); o.primaryAxisSizingMode = 'FIXED'; o.counterAxisSizingMode = 'FIXED'; o.clipsContent = true; await fill(o, 'night', 0.55);
  const md = F('Fenêtre', 'VERTICAL', { r: 14, clip: true }); add(o, md); fixW(md, 480); await fill(md, 'white'); await effect(md, 'hover');
  const mh = F('En-tête', 'HORIZONTAL', { gap: 14, pad: [24, 24, 8, 24], align: 'CENTER' }); add(md, mh, 'FILL');
  const ic = F('Pictogramme', 'HORIZONTAL', { r: 20, align: 'CENTER', justify: 'CENTER' }); fixWH(ic, 40, 40); await fill(ic, 'errBg'); add(ic, await txt('!', 'h2', 'err', 'Signe')); add(mh, ic);
  add(mh, await txt('Delete “Sentivo EDR Mobile”?', 'h2', 'ink', 'Titre'), 'FILL');
  const mb = F('Contenu', 'VERTICAL', { gap: 12, pad: [8, 24, 20, 78] }); add(md, mb, 'FILL');
  add(mb, await txt('This product will disappear from the site, search results and the catalogue. This cannot be undone.', 'small', 'ink', 'Texte'), 'FILL');
  for (const t of ['0 active subscriptions, so no customer is affected.', 'Past orders and invoices are kept for 10 years.']) {
    const r = F('Puce', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(mb, r, 'FILL'); const dt = figma.createEllipse(); dt.name = 'Puce'; dt.resize(5, 5); await fill(dt, 'slate'); add(r, dt); add(r, await txt(t, 'caption', 'ink', 'Texte'), 'FILL');
  }
  add(mb, field('Type EDR Mobile to confirm', 'EDR Mobile', '', 'Focus'), 'FILL');
  const mf = F('Pied', 'HORIZONTAL', { gap: 8, pad: [14, 24], justify: 'MAX', align: 'CENTER' }); add(md, mf, 'FILL'); await fill(mf, 'mist'); await stroke(mf, 'line', 1, [1, 0, 0, 0]);
  const cn = await button('Cancel', 'Secondaire'); add(mf, cn); await close(cn);
  const dl = await dangerBtn('Delete product', true); add(mf, dl); BOS.confirmDel = dl;
  BOS.overlay = o;
}
// D13 Contenus de l'accueil (UC22)
{
  const { s, m } = await boShell('D13 · Back-office · Homepage', 'home'); BOS.home = s;
  const { acts } = await boTop(m, 'Homepage', { sub: 'Last published 28/11/2026 at 17:05 by Thomas' });
  const ch = F('Modifications', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(acts, ch);
  const dm = rect('Repère', 7, 7, 1); dm.rotation = 45; await fill(dm, 'warn'); add(ch, dm); add(ch, await txt('2 unpublished changes', 'medium', 'warn', 'Libellé'));
  add(acts, await button('Preview', 'Secondaire')); add(acts, await button('Publish'));
  const [a, b] = twoCols(m, 380);
  const car = await boCard(a, 'Carousel', '3 slides max · drag to reorder');
  const SL = [['dash', 'Une seule console pour vos postes, votre cloud et vos e-mails', '/fr/xdr/xdr-enterprise', 'Always on · FR + EN', true, true],
    ['radar', 'Un analyste SOC sur votre alerte en moins de 15 minutes', '/fr/soc/soc-24-7', 'From 01/12 to 31/12/2026', true],
    ['shieldgrid', 'EDR Pro : −15 % en formule annuelle', '/fr/edr/edr-pro', 'Paused · English text missing', false]];
  for (let i = 0; i < SL.length; i++) {
    const [img, t, l, w, on_, drag] = SL[i];
    const r = F('Diapositive ' + (i + 1), 'HORIZONTAL', { gap: 14, pad: [10, 14, 10, 10], r: 10, align: 'CENTER' }); add(car, r, 'FILL'); await fill(r, 'white'); await stroke(r, drag ? 'teal' : 'line', drag ? 1.5 : 1);
    if (drag) await effect(r, 'hover');
    add(r, await grip()); add(r, await txt(String(i + 1), 'priceS', 'slate', 'Ordre'));
    add(r, pic('Vignette', img, 120, 68, 6));
    const tx = F('Textes', 'VERTICAL', { gap: 3 }); add(r, tx, 'FILL');
    add(tx, await txt(t, 'bold', 'ink', 'Titre'), 'FILL'); add(tx, await txt('→ ' + l, 'caption', 'teal', 'Lien')); add(tx, await txt(w, 'caption', 'slate', 'Diffusion'));
    add(r, toggle(on_)); add(r, await txt('Edit', 'medium', 'teal', 'Modifier'));
  }
  add(car, await txt('3 of 3 slides. Recommended image: 1920 × 720 px, text kept in the left half.', 'caption', 'slate', 'Aide'), 'FILL');
  const fx = await boCard(a, 'Fixed text', 'Under the carousel');
  await langTabs(fx, [['FR', true, true], ['EN', false, true]]);
  add(fx, field('Title', 'La cybersécurité de niveau SOC, sans équipe dédiée.', '52 / 120 characters', 'Focus'), 'FILL');
  add(fx, field('Text', 'Choisissez votre protection, activez-la en ligne et pilotez vos licences depuis votre espace client.', ''), 'FILL');
  const two = F('Listes', 'HORIZONTAL', { gap: 20, align: 'MIN' }); add(a, two, 'FILL');
  const co = await boCard(two, 'Categories order');
  const cl = F('Liste', 'VERTICAL', { r: 8, clip: true }); add(co, cl, 'FILL'); await stroke(cl, 'line', 1);
  for (const [n, k, c] of [['SOC', 'cSoc', '3 products'], ['EDR', 'cEdr', '5 products'], ['XDR', 'cXdr', '2 products'], ['Cloud', 'cCloud', '3 products']]) {
    const r = F(n, 'HORIZONTAL', { gap: 10, pad: [10, 12], align: 'CENTER' }); add(cl, r, 'FILL'); await stroke(r, 'line', 1, [n === 'SOC' ? 0 : 1, 0, 0, 0]);
    add(r, await grip()); add(r, await swatch(k)); add(r, await txt(n, 'medium', 'ink', 'Nom')); grow(r); add(r, await txt(c, 'caption', 'slate', 'Nombre'));
  }
  add(co, await txt('Name and picture of each category: Categories.', 'caption', 'slate', 'Aide'), 'FILL');
  const tp = await boCard(two, 'Top products', '4 to 8');
  const tl = F('Liste', 'VERTICAL', { r: 8, clip: true }); add(tp, tl, 'FILL'); await stroke(tl, 'line', 1);
  for (const [n, c, st] of [['EDR Pro', 'EDR'], ['SOC 24/7', 'SOC'], ['XDR Enterprise', 'XDR'], ['Cloud Guard', 'Cloud']]) {
    const r = F(n, 'HORIZONTAL', { gap: 10, pad: [10, 12], align: 'CENTER' }); add(tl, r, 'FILL'); await stroke(r, 'line', 1, [n === 'EDR Pro' ? 0 : 1, 0, 0, 0]);
    add(r, await grip()); add(r, await txt(n, 'medium', 'ink', 'Nom')); grow(r);
    if (st) add(r, badge('Maintenance', 'Maintenance')); else add(r, await txt(c, 'label', 'slate', 'Catégorie'));
    add(r, await txt('×', 'medium', 'slate', 'Retirer'));
  }
  const at = await txt('+ Add a product', 'medium', 'teal', 'Lien'); at.textDecoration = 'UNDERLINE'; add(tp, at);
  // Aperçu en direct
  const pv = F('Aperçu', 'VERTICAL', { r: 12, clip: true }); add(b, pv, 'FILL'); await fill(pv, 'mist'); await stroke(pv, 'line', 1); await effect(pv, 'card');
  const ph = F('En-tête', 'HORIZONTAL', { pad: [8, 12], align: 'CENTER' }); add(pv, ph, 'FILL'); await fill(ph, 'white'); await stroke(ph, 'line', 1, [0, 0, 1, 0]);
  add(ph, await txt('Live preview · mobile', 'label', 'slate', 'Titre')); grow(ph); add(ph, await txt('FR ▾', 'label', 'ink', 'Langue'));
  const pb = F('Contenu', 'VERTICAL', { gap: 12, pad: [12, 12] }); add(pv, pb, 'FILL');
  const hero = F('Héros', 'VERTICAL', { r: 10, clip: true }); add(pb, hero, 'FILL'); await fill(hero, 'night');
  add(hero, pic('Visuel', 'dash', 354, 200));
  const hc = F('Texte', 'VERTICAL', { gap: 8, pad: [14, 14, 16, 14] }); add(hero, hc, 'FILL');
  add(hc, await txt('Nouveau · XDR Enterprise', 'label', 'amber', 'Accroche'));
  add(hc, await txt('Une seule console pour vos postes, votre cloud et vos e-mails', 'h2', 'white', 'Titre'), 'FILL');
  add(hc, await txt('Corrélation automatique des alertes et réponse en moins de 15 minutes.', 'caption', 'onDark', 'Texte'), 'FILL');
  add(hc, await button('Découvrir', 'Accent'));
  const dots = F('Points', 'HORIZONTAL', { gap: 6, justify: 'CENTER' }); add(pb, dots, 'FILL');
  for (let i = 0; i < 3; i++) { const d = rect('Point ' + (i + 1), i === 0 ? 24 : 16, 4, 2); await fill(d, i === 0 ? 'teal' : 'line'); add(dots, d); }
  add(pb, await txt('La cybersécurité de niveau SOC, sans équipe dédiée.', 'bold', 'ink', 'Titre fixe'), 'FILL');
  add(pb, await txt('Choisissez votre protection, activez-la en ligne et pilotez vos licences depuis votre espace client.', 'caption', 'slate', 'Texte fixe'), 'FILL');
  add(b, alertBox('Info', 'Products in maintenance stay in Top products, but their button is disabled on the site.'), 'FILL');
}
// D14 Commandes (UC24)
const ORDERS = [
  ['SNT-2026-01482', '30/11/2026', '10:42', 'Exemple Industrie SAS', 'Claire Martin', 'EDR Pro, SOC 24/7', 'Visa ••1881', '5 432,00 €', 'Disponible', 'Paid'],
  ['SNT-2026-01481', '30/11/2026', '09:15', 'Laboratoires Morel', 'Karim Benali', 'XDR Enterprise × 120', 'SEPA ••0412', '1 788,00 €', 'Disponible', 'Paid'],
  ['SNT-2026-01480', '29/11/2026', '18:03', 'Transports Barbier', 'Julie Barbier', 'EDR Essentials × 12', 'SEPA ••7730', '588,00 €', 'Maintenance', 'Pending'],
  ['SNT-2026-01479', '29/11/2026', '14:27', 'Mairie de Vénissieux', 'Paul Girard', 'Cloud Guard × 300', 'Visa ••0077', '1 260,00 €', 'Disponible', 'Paid'],
  ['SNT-2026-01478', '28/11/2026', '11:50', 'Atelier Nordique', 'Lena Vogt', 'EDR Pro × 10', 'Amex ••3005', '757,00 €', 'Indisponible', 'Refunded'],
  ['SNT-2026-01477', '28/11/2026', '08:31', 'Cabinet Leroy', 'Sophie Leroy', 'EDR Essentials × 12', 'Visa ••4242', '588,00 €', 'Indisponible', 'Failed'],
  ['SNT-2026-01476', '27/11/2026', '16:12', 'Alpes Industrie', 'Karim Benali', 'SOC 24/7', 'SEPA ••1290', '890,00 €', 'Disponible', 'Paid']];
{
  const { s, m } = await boShell('D14 · Back-office · Orders', 'ord'); BOS.ord = s;
  const { acts } = await boTop(m, 'Orders', { sub: 'Amounts excl. VAT · totals incl. VAT in each order' });
  const sf = F('Recherche', 'HORIZONTAL', { gap: 8, pad: [9, 12], r: 6, align: 'CENTER' }); await fill(sf, 'white'); await stroke(sf, 'line', 1.5); add(acts, sf); fixW(sf, 280);
  const si = COMP.i_search.createInstance(); si.rescale(0.7); add(sf, si); add(sf, await txt('Order no., company, e-mail', 'small', 'slate', 'Indication'));
  add(acts, await button('Export CSV', 'Secondaire'));
  await kpiRow(m, [['Orders · November', '214', '+9 %'], ['Revenue excl. VAT', '61 480 €', '+12 %'], ['Pending SEPA debits', '3', '2 to 5 days', 'neutral'], ['Failed payments', '2', 'Customers notified', 'bad']]);
  const fr = F('Filtres', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(m, fr, 'FILL');
  for (const [t, on_] of [['All · 214', true], ['Paid', false], ['Pending', false], ['Failed', false], ['Refunded', false]]) add(fr, chip(t, on_));
  grow(fr);
  for (const t of ['Category: All', 'Payment: All', 'Last 30 days']) add(fr, await selectBox(t));
  const rows = ORDERS.map(o => [async () => cbox(false), o[0], [o[1], o[2]], [o[3], o[4]], o[5], o[6], o[7], async () => badge(o[8], o[9])]);
  const { rows: rr } = await boTable(m, [['☐', 18], ['Order', 150], ['Date ↓', 100], ['Customer', 0], ['Items', 190], ['Payment', 110], ['Excl. VAT', 110, 'MAX'], ['Status', 110]], rows,
    { styles: [null, 'priceS', 'small', 'bold', 'small', 'small', 'priceS'], colors: [null, 'teal', null, null, null, 'slate'], selected: [0], dense: true });
  BOS.ordRow = rr[0];
  const ft = F('Pagination', 'HORIZONTAL', { gap: 4, align: 'CENTER' }); add(m, ft, 'FILL');
  add(ft, await txt('7 of 214 orders', 'small', 'slate', 'Total')); grow(ft);
  for (const p of ['‹', '1', '2', '3', '…', '31', '›']) { const b = F('Page ' + p, 'HORIZONTAL', { pad: [5, 9], r: 6, align: 'CENTER', justify: 'CENTER' }); await fill(b, p === '1' ? 'teal' : 'white'); if (p !== '1') await stroke(b, 'line', 1); add(ft, b); add(b, await txt(p, 'priceS', p === '1' ? 'white' : 'ink', 'Numéro')); }
}
// D15 Détail d'une commande (UC24)
{
  const { s, m } = await boShell('D15 · Back-office · Order detail', 'ord'); BOS.det = s;
  const { acts, crumb } = await boTop(m, 'Order SNT-2026-01482', { crumb: ['Orders', 'SNT-2026-01482'], badge: ['Disponible', 'Paid'], sub: 'Placed on 30/11/2026 at 10:42 · paid by card' }); BOS.detCrumb = crumb;
  add(acts, await button('Resend invoice', 'Secondaire')); add(acts, await button('Invoice PDF', 'Secondaire')); add(acts, await button('Refund in Stripe ↗'));
  const [a, b] = twoCols(m, 360);
  const it = await boCard(a, 'Items');
  const lt = F('Lignes', 'VERTICAL', {}); add(it, lt, 'FILL');
  const LC = [['Product', 0], ['Billing', 130], ['Qty', 50, 'MAX'], ['Unit / month', 110, 'MAX'], ['Excl. VAT', 110, 'MAX']];
  const LR = [[['Sentivo EDR Pro', 'EDR · per device'], 'Yearly, −15 %', '50', '7,57 €', '4 542,00 €'], [['Sentivo SOC 24/7', 'SOC · flat fee'], 'Monthly', '1', '890,00 €', '890,00 €']];
  for (let r = -1; r < LR.length; r++) {
    const rw = F('Ligne', 'HORIZONTAL', { gap: 16, pad: [10, 0], align: 'CENTER' }); add(lt, rw, 'FILL'); await stroke(rw, 'line', 1, [0, 0, 1, 0]);
    for (let i = 0; i < LC.length; i++) {
      const c = F(LC[i][0], 'VERTICAL', { gap: 2, align: LC[i][2] === 'MAX' ? 'MAX' : 'MIN' }); add(rw, c, LC[i][1] ? undefined : 'FILL'); if (LC[i][1]) fixW(c, LC[i][1]);
      if (r < 0) { add(c, await txt(LC[i][0], 'label', 'slate', 'Titre')); continue; }
      const v = LR[r][i];
      if (Array.isArray(v)) { add(c, await txt(v[0], 'bold', 'ink', 'Nom')); add(c, await txt(v[1], 'caption', 'slate', 'Détail')); }
      else add(c, await txt(v, i >= 2 ? 'priceS' : 'small', 'ink', LC[i][0]));
    }
  }
  const tot = F('Totaux', 'VERTICAL', { gap: 8 }); add(it, tot); fixW(tot, 300); it.counterAxisAlignItems = 'MAX';
  for (const [l, v, g] of [['Total excl. VAT', '5 432,00 €'], ['VAT 20 %', '1 086,40 €'], ['Total incl. VAT', '6 518,40 €', true]]) {
    const r = F(l, 'HORIZONTAL', { align: 'CENTER', pad: g ? [10, 0, 0, 0] : [0, 0] }); add(tot, r, 'FILL'); if (g) await stroke(r, 'line', 1, [1, 0, 0, 0]);
    add(r, await txt(l, g ? 'bold' : 'small', 'ink', 'Libellé')); grow(r); const t = await txt(v, 'priceS', 'ink', 'Montant'); if (g) t.fontSize = 18; add(r, t);
  }
  const sb = await boCard(a, 'Subscriptions created', 'Changes are made by the customer, refunds in Stripe');
  const ST = [['sub_48213', 'EDR Pro · 50 devices', '30/11/2027', true], ['sub_48214', 'SOC 24/7', '30/12/2026', true]];
  const sl = F('Abonnements', 'VERTICAL', {}); add(sb, sl, 'FILL');
  for (let r = -1; r < ST.length; r++) {
    const rw = F('Ligne', 'HORIZONTAL', { gap: 16, pad: [10, 0], align: 'CENTER' }); add(sl, rw, 'FILL'); await stroke(rw, 'line', 1, [0, 0, r < ST.length - 1 ? 1 : 0, 0]);
    const C = [['Subscription', 130], ['Product', 0], ['Next renewal', 120], ['Auto-renew', 100], ['Status', 90]];
    for (let i = 0; i < C.length; i++) {
      const c = F(C[i][0], 'HORIZONTAL', { align: 'CENTER' }); add(rw, c, C[i][1] ? undefined : 'FILL'); if (C[i][1]) fixW(c, C[i][1]);
      if (r < 0) { add(c, await txt(C[i][0], 'label', 'slate', 'Titre')); continue; }
      if (i === 3) { add(c, toggle(ST[r][3])); continue; }
      if (i === 4) { add(c, badge('Disponible', 'Active')); continue; }
      add(c, await txt(ST[r][i], i === 0 ? 'priceS' : 'small', 'ink', C[i][0]));
    }
  }
  const cu = await boCard(b, 'Customer', await txt('Open →', 'medium', 'teal', 'Lien'));
  const who = F('Client', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(cu, who, 'FILL');
  const av = F('Avatar', 'HORIZONTAL', { r: 20, align: 'CENTER', justify: 'CENTER' }); fixWH(av, 40, 40); await fill(av, 'teal'); add(av, await txt('CM', 'bold', 'white', 'Initiales')); add(who, av);
  const wn = F('Nom', 'VERTICAL', { gap: 1 }); add(who, wn, 'FILL'); add(wn, await txt('Claire Martin', 'bold', 'ink', 'Nom')); add(wn, await txt('claire.martin@exemple-industrie.fr', 'caption', 'slate', 'E-mail'));
  await kvList(cu, [['Company', 'Exemple Industrie SAS'], ['SIREN', '812 345 678', true], ['VAT no.', 'FR12 812345678', true], ['Billing address', '14 rue de la Mécanique\n69007 Lyon, France'], ['Customer since', '14/03/2025 · 4 orders']]);
  const st = await txt('stripe', 'bold', 'cXdr', 'Stripe');
  const pa = await boCard(b, 'Payment', st);
  await kvList(pa, [['Method', 'Visa •••• 1881'], ['3-D Secure', badge('Disponible', 'Passed')], ['Payment ID', 'pi_3QF…k2Ld', true], ['Stripe fee', '98,03 €', true]]);
  const hi = await boCard(b, 'History');
  const H = [['Order placed', '30/11 · 10:42'], ['Payment accepted', '30/11 · 10:42 · Stripe'], ['Invoice sent', '30/11 · 10:43 · claire.martin@…'], ['Licences created', '30/11 · 10:43 · 50 EDR, 1 SOC'], ['SOC welcome call', 'Planned 01/12 · 14:00', true]];
  const tl = F('Chronologie', 'VERTICAL', { gap: 0 }); add(hi, tl, 'FILL');
  for (let i = 0; i < H.length; i++) {
    const r = F(H[i][0], 'HORIZONTAL', { gap: 12 }); add(tl, r, 'FILL');
    const rail = F('Repère', 'VERTICAL', { align: 'CENTER' }); add(r, rail); rail.layoutSizingVertical = 'FILL';
    const d = figma.createEllipse(); d.name = 'Point'; d.resize(10, 10); await fill(d, H[i][2] ? 'line' : 'teal'); add(rail, d);
    if (i < H.length - 1) { const ln = rect('Trait', 2, 10); await fill(ln, 'line'); add(rail, ln, undefined, 'FILL'); }
    const tx = F('Texte', 'VERTICAL', { gap: 1, pad: [0, 0, 12, 0] }); add(r, tx, 'FILL');
    add(tx, await txt(H[i][0], 'bold', 'ink', 'Étape')); add(tx, await txt(H[i][1], 'caption', 'slate', 'Date'));
  }
}
// D16 Demandes de support (UC25)
{
  const { s, m } = await boShell('D16 · Back-office · Messages', 'msg'); BOS.msg = s;
  const { acts } = await boTop(m, 'Messages', { sub: 'Requests from the contact form and the assistant' });
  for (const [t, on_] of [['Open · 3', true], ['Waiting on customer · 2', false], ['Closed', false]]) add(acts, chip(t, on_));
  add(acts, await selectBox('Assigned: Anyone'));
  const ib = F('Boîte de réception', 'HORIZONTAL', { r: 12, clip: true, align: 'MIN' }); add(m, ib, 'FILL'); await fill(ib, 'white'); await stroke(ib, 'line', 1); await effect(ib, 'card');
  const ls = F('Liste', 'VERTICAL', {}); add(ib, ls); fixW(ls, 380); ls.layoutSizingVertical = 'FILL'; await stroke(ls, 'line', 1, [0, 1, 0, 0]);
  const sh = F('Recherche', 'HORIZONTAL', { pad: [12, 12] }); add(ls, sh, 'FILL'); await stroke(sh, 'line', 1, [0, 0, 1, 0]);
  const sf = F('Champ', 'HORIZONTAL', { gap: 8, pad: [8, 10], r: 6, align: 'CENTER' }); add(sh, sf, 'FILL'); await stroke(sf, 'line', 1.5);
  const si = COMP.i_search.createInstance(); si.rescale(0.6); add(sf, si); add(sf, await txt('Search messages', 'small', 'slate', 'Indication'));
  const MS = [['Sophie Leroy', '15:12', 'Facture de novembre introuvable', 'Je ne trouve pas la facture de mon abonnement…', 'Assistant', ['Maintenance', 'Open · 2 h'], true, true],
    ['Karim Benali', '11:40', 'Ajouter 20 postes en cours d’année', 'Bonjour, nous ouvrons un nouveau site à…', 'Contact form', ['Maintenance', 'Open · 5 h'], false, true],
    ['Lena Vogt', 'Yesterday', 'XDR trial: can we extend by 15 days?', 'Our pilot started late because of the…', 'Contact form', ['Maintenance', 'Open · 1 d']],
    ['Paul Girard', 'Yesterday', 'Mandat SEPA à mettre à jour', 'Notre trésorerie a changé de banque…', 'Assistant', ['Disponible', 'Waiting on customer']],
    ['Julie Barbier', '09/12', 'Prélèvement en attente', 'Le prélèvement de la commande 01480…', 'Contact form', ['Disponible', 'Waiting on customer']]];
  for (const [n, t, sj, ex, src, bd, on_, unread] of MS) {
    const it = F(n, 'VERTICAL', { gap: 4, pad: [12, 16] }); add(ls, it, 'FILL'); await stroke(it, on_ ? 'teal' : 'line', 1, on_ ? [0, 0, 0, 3] : [0, 0, 1, 0]);
    if (on_) await fill(it, 'teal50');
    const l1 = F('Ligne 1', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(it, l1, 'FILL');
    if (unread) { const d = figma.createEllipse(); d.name = 'Non lu'; d.resize(7, 7); await fill(d, 'amber'); add(l1, d); }
    add(l1, await txt(n, 'bold', 'ink', 'Nom')); grow(l1); add(l1, await txt(t, 'caption', 'slate', 'Heure'));
    add(it, await txt(sj, 'medium', 'ink', 'Sujet'), 'FILL'); add(it, await txt(ex, 'caption', 'slate', 'Extrait'), 'FILL');
    const l3 = F('Ligne 3', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(it, l3, 'FILL');
    const sc = F('Source', 'HORIZONTAL', { pad: [3, 6], r: 3 }); add(l3, sc); await fill(sc, src === 'Assistant' ? 'teal50' : 'white'); await stroke(sc, 'line', 1); add(sc, await txt(src, 'label', src === 'Assistant' ? 'tealDark' : 'slate', 'Libellé'));
    add(l3, badge(bd[0], bd[1]));
  }
  const th = F('Conversation', 'VERTICAL', {}); add(ib, th, 'FILL'); th.layoutSizingVertical = 'FILL';
  const hh = F('En-tête', 'VERTICAL', { gap: 8, pad: [16, 20] }); add(th, hh, 'FILL'); await stroke(hh, 'line', 1, [0, 0, 1, 0]);
  add(hh, await txt('Facture de novembre introuvable', 'h2', 'ink', 'Sujet'));
  const mr = F('Infos', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(hh, mr, 'FILL');
  add(mr, await txt('Sophie Leroy · Cabinet Leroy (12 people) · #MSG-0347 · 11/12 at 15:12', 'caption', 'slate', 'Détails')); grow(mr);
  add(mr, await selectBox('Inès (support)')); add(mr, await selectBox('Open'));
  const bd = F('Échanges', 'VERTICAL', { gap: 14, pad: [18, 20] }); add(th, bd, 'FILL'); bd.layoutSizingVertical = 'FILL'; await fill(bd, 'mist');
  const bl = F('Avant le transfert', 'VERTICAL', { gap: 4, pad: [10, 12], r: 8 }); add(bd, bl, 'FILL'); await fill(bl, 'white'); await stroke(bl, 'slate', 1); try { bl.dashPattern = [4, 3]; } catch (e) {}
  add(bl, await txt('Before the transfer · conversation with the assistant', 'label', 'tealDark', 'Titre'));
  add(bl, await txt('“Où trouver ma facture ?” → answer “Mes commandes > Facture PDF”, rated not helpful. Customer chose “Parler à un conseiller”.', 'caption', 'slate', 'Résumé'), 'FILL');
  const mm = F('Message client', 'HORIZONTAL', { gap: 10, align: 'MIN' }); add(bd, mm, 'FILL');
  const sa = F('Avatar', 'HORIZONTAL', { r: 16, align: 'CENTER', justify: 'CENTER' }); fixWH(sa, 32, 32); await fill(sa, 'amber'); add(sa, await txt('SL', 'bold', 'night', 'Initiales')); add(mm, sa);
  const bb = F('Bulle', 'VERTICAL', { gap: 6, pad: [12, 14], r: 12 }); add(mm, bb); fixW(bb, 460); bb.topLeftRadius = 2; await fill(bb, 'white'); await stroke(bb, 'line', 1);
  add(bb, await txt('Bonjour, je ne trouve pas la facture de novembre pour l’EDR Essentials, la ligne n’apparaît pas dans Mes commandes. Mon comptable en a besoin avant vendredi. Merci !', 'small', 'ink', 'Texte'), 'FILL');
  add(bb, await txt('sophie@cabinet-leroy.fr · from mobile', 'caption', 'slate', 'Origine'));
  add(bd, alertBox('Info', 'The November payment failed (order SNT-2026-01477, card expired). No invoice was issued.'), 'FILL');
  const rp = F('Réponse', 'VERTICAL', { gap: 10, pad: [14, 20, 18, 20] }); add(th, rp, 'FILL'); await stroke(rp, 'line', 1, [1, 0, 0, 0]);
  const bx = F('Zone de saisie', 'VERTICAL', { pad: [12, 14], r: 8 }); add(rp, bx, 'FILL'); await fill(bx, 'white'); await stroke(bx, 'teal', 2); await effect(bx, 'focus');
  add(bx, await txt('Bonjour Madame Leroy, le paiement de novembre n’a pas abouti car votre carte a expiré : aucune facture n’a donc été émise. Vous pouvez mettre à jour votre carte dans Mon compte > Moyens de paiement, puis…', 'small', 'ink', 'Brouillon'), 'FILL');
  const ra = F('Actions', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(rp, ra, 'FILL');
  add(ra, await txt('Sent by e-mail from support@sentivo.com. The customer answers by e-mail.', 'caption', 'slate', 'Aide'), 'FILL');
  add(ra, await button('+ FAQ answer', 'Fantôme')); add(ra, await button('Send and close', 'Secondaire')); add(ra, await button('Send'));
}
// D17 Réponses de l'assistant (UC26)
{
  const { s, m } = await boShell('D17 · Back-office · Chatbot FAQ', 'faq'); BOS.faq = s;
  const { acts } = await boTop(m, 'Chatbot FAQ', { sub: 'Guided answers written by the team. No generative AI in V1.' });
  add(acts, await selectBox('Language: FR')); add(acts, await button('+ New question'));
  await kpiRow(m, [['Conversations · 30 days', '1 284', '+6 %'], ['Solved without a human', '78 %', '+3 pts'], ['Sent to support', '9 %', '116 requests', 'neutral'], ['Questions with no answer', '23', 'Review below', 'bad']]);
  const [a, b] = twoCols(m, 400);
  const lc = F('Questions', 'VERTICAL', { r: 12, clip: true }); add(a, lc, 'FILL'); await fill(lc, 'white'); await stroke(lc, 'line', 1); await effect(lc, 'card');
  const hd = F('Colonnes', 'HORIZONTAL', { gap: 16, pad: [10, 16], align: 'CENTER' }); add(lc, hd, 'FILL'); await fill(hd, 'mist');
  const QC = [['', 10], ['Question', 0], ['Helpful', 110], ['Shown', 60, 'MAX']];
  for (const [t, w, al] of QC) { const c = F(t || 'Poignée', 'HORIZONTAL', { justify: al || 'MIN' }); add(hd, c, w ? undefined : 'FILL'); if (w) fixW(c, w); if (t) add(c, await txt(t, 'label', 'slate', 'Titre')); }
  const QS = [['Subscriptions', [['Comment ajouter des appareils à mon abonnement ?', '4 phrasings', 91, '312'], ['Puis-je passer de mensuel à annuel ?', '3 phrasings', 88, '204'], ['Comment résilier un abonnement ?', '5 phrasings', 72, '118']]],
    ['Payment and invoices', [['Quels moyens de paiement acceptez-vous ?', '6 phrasings', 94, '286', true], ['Où trouver mes factures ?', '4 phrasings', 61, '173']]],
    ['Installation', [['Comment installer l’agent EDR ?', '3 phrasings', 83, '141']]]];
  for (const [gname, list] of QS) {
    const gh = F(gname, 'HORIZONTAL', { pad: [12, 16, 6, 16] }); add(lc, gh, 'FILL'); await stroke(gh, 'line', 1, [1, 0, 0, 0]);
    add(gh, await txt(gname, 'label', 'slate', 'Groupe'));
    for (const [q, alt, pct, shown, on_] of list) {
      const r = F(q, 'HORIZONTAL', { gap: 16, pad: [10, 16], align: 'CENTER' }); add(lc, r, 'FILL'); await stroke(r, on_ ? 'teal' : 'line', 1, on_ ? [0, 0, 0, 3] : [1, 0, 0, 0]);
      if (on_) await fill(r, 'teal50');
      add(r, await grip());
      const qt = F('Question', 'VERTICAL', { gap: 2 }); add(r, qt, 'FILL'); add(qt, await txt(q, 'medium', 'ink', 'Texte'), 'FILL'); add(qt, await txt(alt, 'caption', 'slate', 'Variantes'));
      const hp = F('Utile', 'VERTICAL', { gap: 4 }); add(r, hp); fixW(hp, 110);
      add(hp, await txt(pct + ' %', 'priceS', 'ink', 'Taux'));
      const tr = F('Jauge', null, { r: 3, clip: true }); tr.resize(110, 6); await fill(tr, 'track'); add(hp, tr);
      const u = rect('Part', 110 * pct / 100, 6, 3); await fill(u, pct < 70 ? 'warn' : 'ok'); tr.appendChild(u);
      const sc = F('Affichages', 'HORIZONTAL', { justify: 'MAX' }); add(r, sc); fixW(sc, 60); add(sc, await txt(shown, 'priceS', 'ink', 'Nombre'));
    }
  }
  const mq = await boCard(a, 'Questions with no answer', 'Asked by visitors, last 30 days');
  for (const [q, n] of [['« Est-ce que vous faites des devis pour 2 000 postes ? »', '× 9'], ['« Le SOC couvre-t-il les week-ends ? »', '× 6'], ['« Compatible Windows Server 2012 ? »', '× 4']]) {
    const r = F(q, 'HORIZONTAL', { gap: 16, align: 'CENTER' }); add(mq, r, 'FILL');
    add(r, await txt(q, 'small', 'ink', 'Question'), 'FILL'); add(r, await txt(n, 'priceS', 'slate', 'Nombre'));
    const l = await txt('Create answer', 'medium', 'teal', 'Lien'); l.textDecoration = 'UNDERLINE'; add(r, l);
  }
  const ed = await boCard(b, 'Edit answer', badge('Disponible', 'Published'));
  await langTabs(ed, [['FR', true, true], ['EN', false, true]]);
  add(ed, field('Question', 'Quels moyens de paiement acceptez-vous ?', ''), 'FILL');
  add(ed, await txt('Other phrasings', 'medium', 'ink', 'Étiquette'));
  const ph = F('Formulations', 'HORIZONTAL', { gap: 8 }); add(ed, ph, 'FILL'); ph.layoutWrap = 'WRAP'; ph.counterAxisSpacing = 8;
  for (const t of ['payer par virement', 'carte acceptée', 'SEPA']) add(ph, tag(t)); await addTag(ph, '+ Add');
  add(ed, await txt('Answer', 'medium', 'ink', 'Étiquette'));
  await editor(ed, 'Carte bancaire (Visa, Mastercard, American Express) et prélèvement SEPA. Les paiements sont traités par Stripe.');
  add(ed, await txt('Follow-up buttons', 'medium', 'ink', 'Étiquette'));
  const fu = F('Suites', 'HORIZONTAL', { gap: 8 }); add(ed, fu, 'FILL'); fu.layoutWrap = 'WRAP'; fu.counterAxisSpacing = 8;
  for (const t of ['Ajouter une carte', 'Parler à un conseiller']) add(fu, tag(t));
  const ea = F('Actions', 'HORIZONTAL', { gap: 8, justify: 'MAX' }); add(ed, ea, 'FILL'); add(ea, await button('Cancel', 'Fantôme')); add(ea, await button('Save'));
  const pv = F('Aperçu', 'VERTICAL', { r: 12, clip: true }); add(b, pv, 'FILL'); await fill(pv, 'white'); await stroke(pv, 'line', 1); await effect(pv, 'card');
  const pvh = F('En-tête', 'HORIZONTAL', { gap: 8, pad: [10, 14], align: 'CENTER' }); add(pv, pvh, 'FILL'); await fill(pvh, 'night');
  add(pvh, svgNode('Symbole', SVG.mark, 22)); add(pvh, await txt('Preview', 'bold', 'white', 'Titre'));
  const pvb = F('Conversation', 'VERTICAL', { gap: 10, pad: [14, 14] }); add(pv, pvb, 'FILL');
  await bubble(pvb, 'me', 'Quels moyens de paiement acceptez-vous ?');
  await bubble(pvb, 'bot', 'Carte bancaire (Visa, Mastercard, American Express) et prélèvement SEPA. Les paiements sont traités par Stripe.');
  const qk = F('Suggestions', 'HORIZONTAL', { gap: 8, pad: [0, 0, 0, 36] }); add(pvb, qk, 'FILL');
  for (const t of ['Ajouter une carte', 'Parler à un conseiller']) { const q = F(t, 'HORIZONTAL', { pad: [6, 10], r: 999 }); await stroke(q, 'teal', 1.5); add(qk, q); add(q, await txt(t, 'caption', 'teal', 'Libellé')); }
}
// D18 Erreur 500 (site)
{
  const s = dscreen('D18 · Erreur 500');
  const b = await dheader(s, null);
  const row = F('Erreur', 'HORIZONTAL', { gap: 64, align: 'CENTER', pad: [72, 0, 96, 0] }); add(b, row, 'FILL');
  const l = F('Message', 'VERTICAL', { gap: 18 }); add(row, l, 'FILL');
  add(l, await txt('Erreur 500 · incident technique', 'label', 'err', 'Code'));
  add(l, await txt('Cette page ne répond pas pour le moment', 'display', 'ink', 'Titre'), 'FILL');
  add(l, await txt('Nos équipes sont prévenues automatiquement. Vos services de sécurité ne sont pas touchés : ils tournent sur une infrastructure séparée du site.', 'body', 'slate', 'Texte'), 'FILL');
  const br = F('Boutons', 'HORIZONTAL', { gap: 12 }); add(l, br);
  add(br, await button('Réessayer')); const hb = await button('Retour à l’accueil', 'Secondaire'); add(br, hb); await go(hb, D.home, TR.fade());
  const rf = F('Référence', 'HORIZONTAL', { pad: [6, 10], r: 6 }); add(l, rf); await fill(rf, 'white'); await stroke(rf, 'line', 1);
  const rt = await txt('Référence de l’incident : 7F3A-2C91 · 11/12/2026 15:42', 'priceS', 'slate', 'Texte'); rt.fontSize = 12; add(rf, rt);
  const sv = F('État des services', 'VERTICAL', { r: 12, clip: true }); add(row, sv); fixW(sv, 460); await fill(sv, 'white'); await stroke(sv, 'line', 1); await effect(sv, 'card');
  const sh = F('En-tête', 'HORIZONTAL', { pad: [12, 18], align: 'CENTER' }); add(sv, sh, 'FILL'); await fill(sh, 'mist');
  add(sh, await txt('État des services', 'label', 'slate', 'Titre')); grow(sh); add(sh, await txt('status.sentivo.com', 'label', 'teal', 'Lien'));
  for (const [n, st, l2] of [['Site et espace client', 'Maintenance', 'Perturbé'], ['Paiement et commandes', 'Disponible', 'Opérationnel'], ['Consoles EDR, XDR et Cloud', 'Disponible', 'Opérationnel'], ['SOC 24/7 et ligne d’urgence', 'Disponible', 'Opérationnel']]) {
    const r = F(n, 'HORIZONTAL', { pad: [14, 18], align: 'CENTER' }); add(sv, r, 'FILL'); await stroke(r, 'line', 1, [1, 0, 0, 0]);
    add(r, await txt(n, 'medium', 'ink', 'Service')); grow(r); add(r, badge(st, l2));
  }
  await dfooter(s);
  BOS.e500 = s;
}
// E01 à E04 · E-mails transactionnels (600 px)
async function mail(name, from, subject, pre, build, foot) {
  const s = F(name, 'VERTICAL', { gap: 8, pad: [24, 40, 32, 40] }); DP.appendChild(s); fixW(s, 680); await fill(s, 'track');
  const mt = F('Expéditeur', 'HORIZONTAL', { align: 'CENTER' }); add(s, mt, 'FILL');
  add(mt, await txt('De : ' + from + ' · Objet : ' + subject, 'caption', 'slate', 'Objet')); grow(mt); add(mt, await txt('11/12/2026', 'caption', 'slate', 'Date'));
  const c = F('E-mail', 'VERTICAL', { r: 10, clip: true }); add(s, c, 'FILL'); await fill(c, 'white'); await stroke(c, 'line', 1);
  const h = F('En-tête', 'HORIZONTAL', { pad: [18, 28], align: 'CENTER' }); add(c, h, 'FILL'); await fill(h, 'night');
  add(h, COMP.logoDark.createInstance()); grow(h); add(h, await txt(pre, 'label', 'onDark', 'Rubrique'));
  const b = F('Contenu', 'VERTICAL', { gap: 16, pad: [28, 28] }); add(c, b, 'FILL');
  await build(b);
  const f = F('Pied', 'VERTICAL', { gap: 6, pad: [18, 28] }); add(c, f, 'FILL'); await fill(f, 'mist'); await stroke(f, 'line', 1, [1, 0, 0, 0]);
  add(f, await txt(foot, 'caption', 'slate', 'Contexte'), 'FILL');
  add(f, await txt('Sentivo SAS · 21 quai Rambaud, 69002 Lyon · Centre d’aide · Confidentialité', 'caption', 'slate', 'Adresse'), 'FILL');
  return s;
}
async function mailBox(b, rows) {
  const bx = F('Récapitulatif', 'VERTICAL', { gap: 10, pad: [14, 16], r: 8 }); add(b, bx, 'FILL'); await fill(bx, 'mist'); await stroke(bx, 'line', 1);
  for (const [l, sub, v, g, sep] of rows) {
    const r = F(l, 'HORIZONTAL', { gap: 12, align: 'MIN', pad: sep || g ? [10, 0, 0, 0] : [0, 0] }); add(bx, r, 'FILL'); if (sep || g) await stroke(r, 'line', 1, [1, 0, 0, 0]);
    const lt = F('Libellé', 'VERTICAL', { gap: 1 }); add(r, lt, 'FILL'); add(lt, await txt(l, g ? 'bold' : 'small', 'ink', 'Nom'), 'FILL'); if (sub) add(lt, await txt(sub, 'caption', 'slate', 'Détail'), 'FILL');
    add(r, await txt(v, 'priceS', 'ink', 'Montant'));
  }
}
async function mailWarn(b, t) {
  const w = F('Avertissement', 'HORIZONTAL', { gap: 10, pad: [10, 12], r: 8 }); add(b, w, 'FILL'); await fill(w, 'warnBg');
  add(w, await txt('!', 'bold', 'warn', 'Signe')); add(w, await txt(t, 'small', 'ink', 'Texte'), 'FILL');
}
const MAILS = [];
MAILS.push(await mail('E01 · E-mail · Confirmation de commande', 'commandes@sentivo.com', 'Commande SNT-2026-01482 confirmée', 'Commande confirmée', async (b) => {
  add(b, await txt('Merci Claire, votre commande est confirmée', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Vos licences sont actives. La facture SNT-2026-01482.pdf est jointe à cet e-mail et disponible dans votre espace client.', 'body', 'ink', 'Texte'), 'FILL');
  await mailBox(b, [['Sentivo EDR Pro', 'Annuel, −15 % · 50 appareils', '4 542,00 €'], ['Sentivo SOC 24/7', 'Mensuel · forfait', '890,00 €'], ['Total HT', null, '5 432,00 €', false, true], ['TVA 20 %', null, '1 086,40 €'], ['Payé par Visa •••• 1881', null, '6 518,40 € TTC', true]]);
  const st = F('Étapes', 'HORIZONTAL', { gap: 10 }); add(b, st, 'FILL');
  for (const [n, t, d] of [['1', 'Déployer l’agent', 'Lien d’installation dans votre console.'], ['2', 'Appel d’accueil SOC', 'Un analyste vous appelle sous 24 h ouvrées.'], ['3', 'Gérer vos licences', 'Ajoutez des appareils à tout moment.']]) {
    const k = F(t, 'VERTICAL', { gap: 4, pad: [10, 12], r: 8 }); add(st, k, 'FILL'); await stroke(k, 'line', 1);
    add(k, await txt(n, 'priceS', 'teal', 'Numéro')); add(k, await txt(t, 'bold', 'ink', 'Titre'), 'FILL'); add(k, await txt(d, 'caption', 'slate', 'Texte'), 'FILL');
  }
  add(b, await button('Voir ma commande'));
}, 'Vous recevez cet e-mail parce que vous avez passé commande sur sentivo.com. C’est un e-mail de service : il n’y a pas de lien de désinscription.'));
MAILS.push(await mail('E02 · E-mail · Code de vérification', 'securite@sentivo.com', 'Votre code de vérification : 482 916', 'Vérification', async (b) => {
  add(b, await txt('Votre code de vérification', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Bonjour Claire, saisissez ce code sur sentivo.com pour vérifier votre adresse e-mail et poursuivre votre commande.', 'body', 'ink', 'Texte'), 'FILL');
  const cd = F('Code', 'HORIZONTAL', { gap: 8, justify: 'CENTER', pad: [8, 0] }); add(b, cd, 'FILL');
  for (const d of ['4', '8', '2', '9', '1', '6']) { const k = F('Chiffre', 'HORIZONTAL', { r: 8, align: 'CENTER', justify: 'CENTER' }); fixWH(k, 48, 58); await fill(k, 'mist'); await stroke(k, 'line', 1); add(cd, k); const t = await txt(d, 'price', 'ink', 'Chiffre'); add(k, t); }
  const ex = await txt('Ce code expire dans 10 minutes, à 15:52.', 'caption', 'slate', 'Expiration'); ex.textAlignHorizontal = 'CENTER'; add(b, ex, 'FILL');
  await mailWarn(b, 'Sentivo ne vous demandera jamais ce code par téléphone ou par chat. Si vous n’êtes pas à l’origine de cette demande, ignorez cet e-mail : sans le code, personne ne peut utiliser votre adresse.');
}, 'Demande faite le 11/12/2026 à 15:42 depuis Lyon, France (Chrome, Windows).'));
MAILS.push(await mail('E03 · E-mail · Réinitialisation du mot de passe', 'securite@sentivo.com', 'Réinitialisation de votre mot de passe', 'Sécurité du compte', async (b) => {
  add(b, await txt('Réinitialisez votre mot de passe', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Bonjour Claire, nous avons reçu une demande de réinitialisation pour le compte claire.martin@exemple-industrie.fr. Le bouton ci-dessous vous permet de choisir un nouveau mot de passe.', 'body', 'ink', 'Texte'), 'FILL');
  add(b, await button('Choisir un nouveau mot de passe'));
  add(b, await txt('Le lien est valable 24 heures, jusqu’au 12/12/2026 à 15:42, et ne fonctionne qu’une fois. Si le bouton ne marche pas, copiez cette adresse : https://sentivo.com/fr/reinitialiser?t=8f2c…', 'caption', 'slate', 'Aide'), 'FILL');
  await mailWarn(b, 'Vous n’avez rien demandé ? Votre mot de passe actuel reste valable. Par précaution, prévenez notre équipe.');
}, 'Demande faite le 11/12/2026 à 15:42 depuis Lyon, France (Safari, iPhone).'));
MAILS.push(await mail('E04 · E-mail · Rappel de renouvellement', 'abonnements@sentivo.com', 'Votre abonnement EDR Pro se renouvelle le 10/01/2027', 'Renouvellement J-30', async (b) => {
  add(b, await txt('Votre EDR Pro se renouvelle dans 30 jours', 'h1', 'ink', 'Titre'), 'FILL');
  add(b, await txt('Bonjour Karim, votre abonnement annuel sera renouvelé automatiquement le 10/01/2027. Vous n’avez rien à faire si rien ne change.', 'body', 'ink', 'Texte'), 'FILL');
  await mailBox(b, [['Formule', null, 'Annuel, −15 %'], ['Appareils couverts', null, '120'], ['Prochaine échéance', null, '10/01/2027'], ['Montant prélevé', null, '10 900,80 € HT', true]]);
  await mailWarn(b, 'Votre carte Visa •••• 5512 expire fin décembre 2026. Mettez-la à jour avant le 10/01 pour éviter une interruption.');
  const br = F('Boutons', 'HORIZONTAL', { gap: 12 }); add(b, br); add(br, await button('Mettre à jour ma carte')); add(br, await button('Gérer mon abonnement', 'Secondaire'));
  add(b, await txt('Vous pouvez ajuster le nombre d’appareils ou résilier jusqu’au 09/01/2027 depuis votre espace client. La résiliation prend effet à la fin de la période en cours.', 'caption', 'slate', 'Aide'), 'FILL');
}, 'Rappel envoyé 30 jours puis 7 jours avant chaque échéance annuelle.'));
// Liens du back-office
{
  const DEST = { dash: D.bo, prod: BOS.prod, home: BOS.home, ord: BOS.ord, msg: BOS.msg, faq: BOS.faq };
  for (const [it, k, scr] of BON) if (DEST[k] && DEST[k] !== scr) await go(it, DEST[k], TR.fade());
  await go(BOS.loginBtn, D.bo, TR.fade());
  await go(BOS.newBtn, BOS.newp, TR.fade());
  await go(BOS.rowMobile, BOS.edit, TR.fade());
  await go(BOS.newCrumb, BOS.prod, TR.fade()); await go(BOS.editCrumb, BOS.prod, TR.fade());
  await on(BOS.delBtn, CLICK, ovl(BOS.overlay, TR.fade()));
  await go(BOS.confirmDel, BOS.prod, TR.fade());
  await go(BOS.ordRow, BOS.det, TR.fade()); await go(BOS.detCrumb, BOS.ord, TR.fade());
}
// Placement : ligne 1 site, ligne 2 back-office, ligne 3 superposition, erreurs et e-mails
{
  const rowH = (list) => Math.max.apply(null, list.map(n => n.height));
  const site = [D.home, D.search, D.prod, D.cart, D.checkout, D.done, D.acct];
  const y2 = rowH(site) + 300;
  const bo = [BOS.login, D.bo, BOS.prod, BOS.newp, BOS.edit, BOS.home, BOS.ord, BOS.det, BOS.msg, BOS.faq];
  bo.forEach((n, i) => { n.x = i * 1600; n.y = y2; });
  const y3 = y2 + rowH(bo) + 300;
  BOS.overlay.x = 4 * 1600; BOS.overlay.y = y3;
  BOS.e500.x = 0; BOS.e500.y = y3;
  MAILS.forEach((n, i) => { n.x = 1600 + i * 800; n.y = y3 + 1100; });
}
DP.flowStartingPoints = [{ nodeId: D.home.id, name: 'Site desktop' }, { nodeId: D.checkout.id, name: 'Paiement desktop' }, { nodeId: BOS.login.id, name: 'Back-office' }, { nodeId: BOS.e500.id, name: 'Erreur 500' }];
say('Écrans desktop créés.');

// ---------------------------------------------------------------------------
// 10. Fin
// ---------------------------------------------------------------------------
await figma.setCurrentPageAsync(MP);
figma.viewport.scrollAndZoomIntoView(MP.children);
say('Terminé : ' + LINKS + ' interactions créées.');
say('Pour tester : page Mobile, bouton ▶ en haut à droite, flux « Site mobile ». Choisis un appareil iPhone dans l’onglet Prototype si besoin.');
if (FAILS.length) say('Points à vérifier (' + FAILS.length + ') :\n- ' + FAILS.slice(0, 15).join('\n- '));
