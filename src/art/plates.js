// Drawings made from the letters themselves (outlines: Schibsted Grotesk 500). Colours come from CSS: --g ground, --l line, --d accent.
import G from './glyphs.json' with { type: 'json' };
const U = 2048, L = 'var(--l)', D = 'var(--d)';
const f = (n) => +n.toFixed(1), W = (c, s) => (G[c].w * s) / U;
const glyph = (d, x, y, s, c) => `<path fill="${c}" transform="translate(${f(x)} ${f(y)}) scale(${(s / U).toFixed(5)} ${(-s / U).toFixed(5)})" d="${d}"/>`;
const parts = (c) => G[c].d.split('Z').filter(Boolean).map((p) => p + 'Z');
const plate = (alt, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1250" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}><rect width="1000" height="1250" fill="var(--g)"/>${body}</svg>`;

/** dil, dil, dîl: the letters stay, the language changes, then the dot becomes a hat. */
export const dil = ({ alt, rows }) => plate(`${alt}: ${rows.map((r) => r.join(', ')).join('; ')}`, ['i', 'i', 'î'].map((v, i) => {
  const y = 402 + i * 380, s = 440, [body, hat] = parts(v), air = v === 'î' ? 0.04 * s : 0, t = -0.02 * s;
  const xi = 60 + W('d', s) + t + air, xl = xi + W(v, s) + t + air;
  const label = (text, dy, size) => `<text x="600" y="${y - dy}" fill="${L}" font-size="${size}">${text}</text>`;
  return glyph(G.d.d, 60, y, s, L) + glyph(body, xi, y, s, L) + glyph(hat, xi, y, s, v === 'î' ? D : L) + glyph(G.l.d, xl, y, s, L) + label(rows[i][0], 86, 32) + label(rows[i][1], 0, 82);
}).join(''));

const frame = (v, s = 600, y = 600) => {
  const x = (1000 - W('ş', s) - W(v, s) - W('r', s)) / 2, m = x + W('ş', s);
  return { m, k: s / U, y, word: glyph(G['ş'].d, x, y, s, L) + glyph(G[v].d, m, y, s, L) + glyph(G.r.d, m + W(v, s), y, s, L) };
};
/** şîr, şêr, şûr: milk drops from the î, the ş of the lion has a tail, the û of the sword has a blade. */
export const sir = () => {
  const a = frame('î'), b = frame('ê'), c = frame('û'), cx = f(a.m + W('î', 600) / 2), t = b.m - W('ş', 600) + 560 * b.k, x1 = f(c.m + 850 * c.k), x2 = f(c.m + 1053 * c.k);
  const drop = (r) => `M0 ${-2.9 * r}C${0.2 * r} ${-1.85 * r} ${r} ${-0.97 * r} ${r} 0A${r} ${r} 0 0 1 ${-r} 0C${-r} ${-0.97 * r} ${-0.2 * r} ${-1.85 * r} 0 ${-2.9 * r}Z`;
  return [
    plate('', `${a.word}<path fill="${D}" transform="translate(${cx} 1040)" d="${drop(64)}"/>`),
    plate('', `${b.word}<path fill="none" stroke="${D}" stroke-width="30" d="M${f(t)} 735C${f(t)} 1010 ${f(t + 190)} 1130 ${f(t + 360)} 1090C${f(t + 520)} 1050 ${f(t + 430)} 880 ${f(t + 590)} 850"/><path fill="${D}" transform="translate(${f(t + 610)} 838) rotate(52)" d="${drop(52)}"/>`),
    plate('', `${c.word}<path fill="${D}" d="M${x1} 626H${x2}V1080L${x1} 1180Z"/>`),
  ];
};

/**
 * Bê … … kî me?: the word welat is missing. Its place stays open, exactly as wide as the word, over half an arc: open, as on the home page.
 * ez, I, went with it: its place is empty too, and only the verb, me, still says who is asking.
 * The empty place of ez is a link. See gozeli.
 */
export const welat = () => {
  const s = 330, t = -0.03 * s, x0 = 70, line = (y) => 300 + y * 285;
  const set = (word, y, gone = 0) => { let x = x0, o = ''; for (const [i, c] of [...word].entries()) { if (c === ' ') { x += 0.2 * s; continue; } if (i >= gone) o += glyph(G[c].d, x, y, s, L); x += W(c, s) + t; } return o; };
  const w = [...'welat'].reduce((n, c) => n + W(c, s) + t, -t), y = line(1) - 0.62 * s;
  return plate('Bê … … kî me?', set('Bê', line(0)) + `<path fill="none" stroke="${D}" stroke-width="30" d="M${x0 + 15} ${f(y)}A${f(w - 30)} 150 0 0 0 ${f(x0 + w - 15)} ${f(y + 150)}"/>` + set('ez kî', line(2), 2) + set('me?', line(3)) + '<a href="/gozeli/" aria-label="Gozelî"><rect x="70" y="680" width="350" height="200" fill="transparent"/></a>').replace('role="img"', 'role="group"');
};

/** xal, kevan: the two marks of the site. The arc is a drawn bow, the dot is the head of its arrow. Blue arc and dark dot, as on the home page. */
export const kevan = () => plate('Xal û kevan', `<g transform="translate(430 750) rotate(35)" fill="none" stroke="${L}"><path stroke="${D}" stroke-width="66" d="M-330 0A330 250 0 0 1 330 0"/><path stroke-width="13" stroke-linejoin="round" d="M-330 0L0 260L330 0M0 260V-520"/><circle cy="-570" r="86" fill="${L}" stroke="none"/></g>`);

/** Gozelî, the owner's village, found only through the empty place in welat. Hats are roofs. ez stands exactly where it was missing, under the one in colour. */
export const gozeli = () => {
  const s = 330, x = 70, y = 870, hat = parts('î')[1];
  const roof = ([cx, base, w], c) => `<path fill="${c}" transform="translate(${f(cx - 259.5 * w / 661)} ${f(base + 1225 * w / 661)}) scale(${(w / 661).toFixed(5)} ${(-w / 661).toFixed(5)})" d="${hat}"/>`;
  const village = [[395, 215, 96], [560, 190, 96], [735, 235, 110], [545, 345, 140], [790, 390, 160], [640, 545, 200], [860, 640, 220], [660, 800, 230], [830, 1000, 250], [430, 1090, 270]];
  return plate('Gozelî', village.map((r) => roof(r, L)).join('') + roof([247, 655, 440], D) + glyph(G.e.d, x, y, s, L) + glyph(G.z.d, x + W('e', s) - 0.03 * s, y, s, L));
};

/** Hawar: the 31 letters of the alphabet of the magazine. The marks it gave to five of them are in colour. */
export const hawar = () => {
  const s = 138, abc = [...'abcçdeêfghiîjklmnopqrsştuûvwxyz'];
  return plate(abc.join(' '), abc.map((c, i) => {
    const x = 170 + (i % 4) * 220 - W(c, s) / 2, y = 150 + Math.floor(i / 4) * 146;
    if (!'çêîşû'.includes(c)) return glyph(G[c].d, x, y, s, L);
    const p = parts(c), mark = p.pop();
    return glyph(mark, x, y, s, D) + glyph(p.join(''), x, y, s, L);
  }).join(''));
};

/** Bîra Qederê: the î of bîr is the well. Its stem is the shaft, its hat the roof, and the dot it lost lies at the bottom. */
export const bir = () => {
  const k = 470 / 661;
  return plate('bîr', `<path fill="${L}" d="M0 470H390V1090H610V470H1000V1250H0Z"/><path fill="${D}" transform="translate(${f(500 - 259.5 * k)} ${f(400 + 1225 * k)}) scale(${k.toFixed(5)} ${(-k).toFixed(5)})" d="${parts('î')[1]}"/><circle cx="500" cy="1010" r="58" fill="${D}"/>`);
};

/** Mehmed Uzun: his seven novels, each spine as long as its title. The coloured one leads to its own entry. */
export const uzun = (href) => {
  const books = [['Tu', 130], ['Mirina Kalekî Rind', 530], ['Siya Evînê', 340], ['Rojek ji Rojên Evdalê Zeynikê', 800], ['Bîra Qederê', 385], ['Ronî Mîna Evînê, Tarî Mîna Mirinê', 910], ['Hawara Dîcleyê', 465]];
  return plate(books.map(([b]) => b).join(', '), books.map(([title, h], i) => {
    const x = 60 + i * 128, own = title === 'Bîra Qederê';
    const spine = `<rect x="${x}" y="${1190 - h}" width="112" height="${h}" fill="${own ? D : L}"/><text transform="translate(${x + 73} 1155) rotate(-90)" fill="var(--g)" font-size="50" font-weight="500">${title}</text>`;
    return own ? `<a href="${href}" aria-label="${title}">${spine}</a>` : spine;
  }).join('')).replace('role="img"', 'role="group"');
};

/** Gavur Mahallesi, by way of Nar Çiçekleri: an open pomegranate. Seeds of three colours, one skin. */
export const nar = () => {
  const seeds = [], P = 'var(--paper)', B = 'var(--pen)', K = 'var(--ink)';
  for (let row = -4; row <= 4; row++) for (let i = -4; i <= 4; i++) {
    const x = (i + (row % 2 ? 0.5 : 0)) * 78, y = row * 68;
    if (Math.hypot(x, y) < 265) seeds.push(`<circle cx="${f(500 + x)}" cy="${f(735 + y)}" r="29" fill="${[P, B, K][(((i - row) % 3) + 3) % 3]}"/>`);
  }
  return plate('', `<path fill="${D}" d="M405 420L345 175L445 265L500 150L555 265L655 175L595 420Z"/><circle cx="500" cy="735" r="360" fill="${D}"/>${seeds.join('')}`);
};

/** Selahaddin: a warrior who is also the city. His helmet is the dome, his shoulders are the walls. The sword in the gate is an î: its stem is the blade, its hat the guard. */
export const selah = () => {
  const K = 'var(--ink)', B = 'var(--pen)';
  const arch = (x, y, w, h) => `<path fill="${K}" d="M${x} ${y + h}V${f(y + w * 0.62)}Q${x} ${f(y + w * 0.2)} ${x + w / 2} ${y}Q${x + w} ${f(y + w * 0.2)} ${x + w} ${f(y + w * 0.62)}V${y + h}Z"/>`;
  // Half the width of the mail at height y: straight under the helmet, then out to the shoulders.
  const half = (y) => 182 + (y < 470 ? 0 : ((y - 470) / 250) ** 1.7 * 215), rows = Array.from({ length: 17 }, (_, i) => 400 + i * 20);
  const edge = [...rows.map((y) => [500 - half(y), y]), ...rows.reverse().map((y) => [500 + half(y), y])].map(([x, y]) => `${f(x)} ${y}`).join('L');
  let rings = '', wall = 'M45 1250V712';
  for (let r = 0; r < 4; r++) for (let i = -9; i <= 9; i++) {
    const x = 500 + (i + (r % 2 ? 0.5 : 0)) * 50, y = 552 + r * 43;
    if (Math.abs(x - 500) + 19 <= half(y + 4) - 16) rings += `M${x - 19} ${y}a19 19 0 0 0 38 0`;
  }
  for (let i = 0; i < 13; i++) wall += `V${i % 2 ? 762 : 712}H${45 + (i + 1) * 70}`;
  const eye = (d) => `<path fill="${L}" d="M${500 + d * 36} 480Q${500 + d * 78} 442 ${500 + d * 124} 468Q${500 + d * 80} 498 ${500 + d * 36} 480Z"/><circle cx="${500 + d * 80}" cy="471" r="13" fill="${K}"/>`;
  const rib = (q) => `M500 100C${500 + q * 150} 188 ${500 + q * 330} 258 ${500 + q * 266} 380`;
  const k = 212 / 661, sword = `<path fill="${L}" d="M474 880H526V1120Q526 1175 500 1226Q474 1175 474 1120ZM484 800H516V900H484Z"/><rect x="466" y="782" width="68" height="26" rx="13" fill="${L}"/><path fill="none" stroke="${K}" stroke-width="6" d="M480 818H520M480 836H520M500 960V1110"/><path fill="${D}" transform="translate(${f(500 - 259.5 * k)} ${f(922 + 1225 * k * 0.62)}) scale(${k.toFixed(5)} ${(-k * 0.62).toFixed(5)})" d="${parts('î')[1]}"/>`;
  return plate('Selahedîn', `<circle cx="500" cy="372" r="306" fill="${D}"/><path fill="${B}" d="M${edge}Z"/><path fill="none" stroke="${L}" stroke-width="8" stroke-linecap="round" d="${rings}"/>`
    + `<path fill="${K}" d="M352 420H648V474Q648 520 602 520H398Q352 520 352 474Z"/>${eye(-1)}${eye(1)}`
    + `<path fill="${L}" d="M312 380C268 243 372 173 500 90C628 173 732 243 688 380ZM492 30H508L516 108H484Z"/><circle cx="500" cy="70" r="17" fill="${L}"/><path fill="none" stroke="${K}" stroke-width="7" d="${[-0.68, -0.25, 0.25, 0.68].map(rib).join('')}"/>`
    + `<path fill="${K}" d="M296 374H704V430H296Z"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${324 + i * 44}" cy="402" r="9" fill="${L}"/>`).join('')}`
    + `<path fill="${L}" d="${wall}V1250Z"/>${[100, 220, 690, 810].map((x) => arch(x, 870, 90, 270)).join('')}<path fill="${K}" d="M45 1190H955V1202H45Z"/>${arch(355, 752, 290, 500)}${sword}`);
};

const P = 'var(--paper)', K = 'var(--ink)', B = 'var(--pen)', PINK = 'var(--pink)', GREEN = 'var(--green)';
const path = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
const line = (stroke, width, d) => `<path fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" d="${d}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}"/>`;

/** Mehdi: someone looking for himself is the i of his own name, alone on a dune. The steps behind him wander before they arrive. */
export const mehdi = () => {
  const s = 400, x = 640 - W('i', s) / 2, y = 745, [body, head] = parts('i');
  const steps = [[95, 1190], [205, 1150], [330, 1140], [450, 1105], [500, 1040], [440, 985], [345, 950], [330, 895], [405, 852], [495, 822], [570, 788]];
  return plate('i', dot(640, 470, 300, P)
    + path(B, 'M0 790C170 680 350 690 520 800S860 1060 1000 1250H0Z')
    + path(K, 'M0 1010C170 1000 420 760 640 738C800 760 890 1010 1000 1250H0Z')
    + steps.map(([a, b], i) => `<ellipse cx="${a}" cy="${b}" rx="${f(21 - i * 1.2)}" ry="${f(11 - i * 0.6)}" fill="${P}"/>`).join('')
    + glyph(body, x, y, s, K) + glyph(head, x, y, s, B));
};

/** Dut ağacı: beside the pomegranate of Mehmed Uzun, the same circle as a tree. Half of the mulberries are already on the ground. */
export const dut = () => {
  const berry = (x, y, c, t = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${t}) scale(1.35)" fill="${c}">${[[0, -30], [-13, -16], [13, -16], [-15, 4], [15, 4], [0, -4], [0, 9], [-9, 21], [9, 21], [0, 34]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="13"/>`).join('')}<path fill="none" stroke="${c}" stroke-width="6" d="M0 -40V-58"/></g>`;
  const up = [[325, 285], [480, 190], [640, 255], [765, 380], [230, 445], [400, 420], [570, 415], [700, 560], [300, 610]];
  const down = [[120, 1150, 70], [255, 1105, -40], [330, 1155, 95], [655, 1160, 60], [735, 1075, -75], [830, 1150, 35], [900, 1080, 100]];
  const c = [PINK, P, K];
  return plate('', dot(500, 460, 380, GREEN)
    + path(K, 'M465 1090L482 600Q500 575 518 600L535 1090Z') + line(K, 30, 'M492 900C480 790 390 770 335 700M508 850C520 750 635 730 690 650')
    + path(K, 'M465 1080C465 1160 420 1190 380 1205H620C580 1190 535 1160 535 1080Z') + path(K, 'M0 1200H1000V1212H0Z')
    + up.map(([x, y], i) => berry(x, y, c[i % 3], (i % 5) * 7 - 14)).join('') + down.map(([x, y, t], i) => berry(x, y - 6, i % 2 ? K : B, t)).join(''));
};

const lens = (x, y, w, open, white, black) => open
  ? path(white, `M${f(x - w)} ${y}Q${x} ${f(y - w * 1.05)} ${f(x + w)} ${y}Q${x} ${f(y + w * 1.05)} ${f(x - w)} ${y}Z`) + dot(x, y, f(w * 0.36), black)
  : line(white, 8, `M${f(x - w)} ${f(y - 4)}Q${x} ${f(y + w * 0.85)} ${f(x + w)} ${f(y - 4)}`);

/** Leyla Qasim: she said that thousands would wake. On her dress the eyes are shut at the hem and open as they come near her. */
export const leyla = () => {
  let eyes = '';
  for (let r = 0; r < 7; r++) for (let i = -6; i <= 6; i++) {
    const x = 500 + (i + (r % 2 ? 0.5 : 0)) * 104, y = 800 + r * 68, half = 190 + (y - 700) * 0.62;
    if (Math.abs(x - 500) + 34 > half || (r < 1 && Math.abs(i) < 1)) continue;
    eyes += lens(f(x), y, 34, r < 3 || (r === 3 && i % 2 === 0) || (r === 4 && i % 3 === 0), P, K);
  }
  const k = 300 / 661;
  return plate('Leyla Qasim', path(K, 'M500 130C300 130 235 300 245 470C255 620 215 720 190 800H810C785 720 745 620 755 470C765 300 700 130 500 130Z')
    + path(GREEN, 'M400 690C300 715 235 780 190 880L-10 1250H1010L810 880C765 780 700 715 600 690Z')
    + path(P, 'M430 600H570V700C570 770 430 770 430 700Z') + path(P, 'M500 235C375 235 335 330 342 440C350 560 425 660 500 660S650 560 658 440C665 330 625 235 500 235Z')
    + path(K, 'M335 400C360 300 430 262 500 250C570 262 640 300 665 400L690 330C660 220 590 190 500 190S340 220 310 330Z')
    + lens(430, 440, 44, true, K, P) + lens(570, 440, 44, true, K, P) + line(K, 9, 'M385 392Q430 366 474 388M526 388Q570 366 615 392') + line(K, 9, 'M466 575Q500 590 534 575M444 648Q500 684 556 648')
    + path(D, 'M282 300C330 200 410 160 500 160S670 200 718 300L690 330C650 255 580 225 500 225S350 255 310 330Z')
    + [...Array(9)].map((_, i) => { const a = Math.PI * (1.17 + i * 0.0825 * 1); return dot(500 + Math.cos(a) * 212, 372 + Math.sin(a) * 180, 11, K); }).join('')
    + eyes);
};

/** Delalîm: a record. One stretch of one groove is the word that was sung over. */
export const delalim = () => {
  const cx = 470, cy = 660, at = (r, a) => `${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`;
  const grooves = [395, 365, 335, 305, 275, 245, 215].map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join('');
  return plate('', dot(cx, cy, 430, K) + `<g fill="none" stroke="${P}" stroke-width="5" opacity=".55">${grooves}</g>` + dot(cx, cy, 150, P) + dot(cx, cy, 16, K)
    + `<path fill="none" stroke="${K}" stroke-width="22" d="M${at(305, -1.35)}A305 305 0 0 1 ${at(305, -0.12)}"/><path fill="none" stroke="${D}" stroke-width="22" stroke-linecap="round" d="M${at(305, -1.25)}A305 305 0 0 1 ${at(305, -0.2)}"/>`
    + line(P, 24, 'M890 150V420L738 520') + dot(890, 150, 62, P) + dot(890, 150, 22, 'var(--g)') + `<path fill="${P}" transform="translate(738 520) rotate(147)" d="M-20 -26H60V26H-20Z"/>`);
};

/** Li Qamişlo: four beloveds in four cities are one face, cut by borders. */
export const dilber = () => {
  const quarter = (n, [ground, hair, skin, mark], x, y, dx, dy) => `<clipPath id="q${n}"><path d="M${x} ${y}h500v625h-500z"/></clipPath><g transform="translate(${dx} ${dy})"><g clip-path="url(#q${n})">${path(ground, 'M0 0H1000V1250H0Z')}`
    + path(hair, 'M500 170C250 170 180 360 190 600C200 850 150 1000 90 1250H910C850 1000 800 850 810 600C820 360 750 170 500 170Z')
    + path(skin, 'M420 860H580V1010C700 1040 800 1120 830 1250H170C200 1120 300 1040 420 1010Z') + path(skin, 'M500 300C340 300 290 430 300 590C312 770 410 910 500 910S688 770 700 590C710 430 660 300 500 300Z')
    + path(hair, 'M285 560C300 400 390 330 500 300C610 330 700 400 715 560L740 420C700 270 610 230 500 230S300 270 260 420Z')
    + lens(405, 575, 56, true, mark, skin) + lens(595, 575, 56, true, mark, skin) + line(mark, 11, 'M345 505Q405 470 462 500M538 500Q595 470 655 505') + line(mark, 11, 'M452 775Q500 800 548 775M424 893Q500 934 576 893')
    + [...Array(7)].map((_, i) => dot(500 + (i - 3) * 62, 1088 - ((i - 3) ** 2) * 9, 17, mark)).join('') + `</g><path fill="none" stroke="var(--g)" stroke-width="5" d="M${x} ${y}h500v625h-500z"/></g>`;
  return plate('', quarter(1, [PINK, K, P, K], 0, 0, -16, -16) + quarter(2, [GREEN, K, PINK, K], 500, 0, 16, 10) + quarter(3, [K, B, PINK, B], 0, 625, -16, 6) + quarter(4, [PINK, B, P, B], 500, 625, 16, 32));
};
