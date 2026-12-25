/* All drawings. Each scene is a function that returns SVG for a 400 x 300 stage.
   The child's colours come from CSS variables (--skin, --hair, --shirt), and
   window.CHILD ('boy' or 'girl') decides the hair. Movement is CSS only: see
   the "Movement" part of style.css for what each class does.                    */
(() => {
  const L = k => window.CONTENT.labels[k];
  // wrap in a moving group: m('bob', svg, duration, delay)
  const m = (c, s, t, d, extra = '') => `<g class="an ${c}" style="${t ? `--t:${t}s;` : ''}${d ? `--d:-${d}s;` : ''}${extra}">${s}</g>`;
  const at = (x, y, s, r = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const c = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
  const e = (x, y, rx, ry, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
  const r = (x, y, w, h, f, rx = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${o}/>`;
  const p = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
  const l = (d, col, w = 3, o = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const label = (x, y, k, tx, ty, dark) => {
    const t = L(k), w = t.length * 7.6 + 18;
    return (tx != null ? l(`M${x} ${y}L${tx} ${ty}`, dark ? '#12343b' : '#fff', 2.5) + c(tx, ty, 4, dark ? '#12343b' : '#fff') : '')
      + `<g transform="translate(${x} ${y})">${r(-w / 2, -13, w, 26, '#fff', 13)}<text y="5" text-anchor="middle" class="lab">${t}</text></g>`;
  };

  /* ---------- the child ---------- */
  const INK = '#2b1d1a';
  const EYES = {
    open: s => c(-15, -140, 5.5, INK) + c(15, -140, 5.5, INK) + c(-13, -142, 2, '#fff') + c(17, -142, 2, '#fff'),
    wide: s => c(-15, -141, 9, '#fff') + c(15, -141, 9, '#fff') + c(-15, -140, 4.5, INK) + c(15, -140, 4.5, INK),
    shut: s => l('M-22 -140Q-15 -134 -8 -140M8 -140Q15 -134 22 -140', INK, 3),
    glad: s => l('M-22 -138Q-15 -147 -8 -138M8 -138Q15 -147 22 -138', INK, 3.4),
    tight: s => l('M-21 -146L-9 -140L-21 -135M21 -146L9 -140L21 -135', INK, 3.2),
    tired: s => c(-15, -139, 5.5, INK) + c(15, -139, 5.5, INK) + p('M-23 -148h16v8q-8 -3 -16 0zM7 -148h16v8q-8 -3 -16 0z', 'var(--skin-d)')
  };
  const MOUTH = {
    smile: l('M-10 -122Q0 -112 10 -122', INK, 3),
    big: p('M-13 -124Q0 -128 13 -124Q11 -107 0 -107Q-11 -107 -13 -124Z', '#7a1f2b') + e(0, -110, 7, 3.5, '#ff7a7a'),
    sad: l('M-9 -115Q0 -124 9 -115', INK, 3),
    wavy: l('M-12 -118q4 -5 8 0t8 0t8 0', INK, 3),
    o: e(0, -117, 6, 7, '#7a1f2b'),
    yawn: e(0, -114, 11, 13, '#7a1f2b') + e(0, -106, 7, 4, '#ff7a7a'),
    grit: r(-11, -123, 22, 10, '#fff', 4, `stroke="${INK}" stroke-width="2"`) + l('M-4 -123v10M4 -123v10', INK, 1.5),
    foam: p('M-13 -124Q0 -128 13 -124Q11 -110 0 -110Q-11 -110 -13 -124Z', '#fff', `stroke="${INK}" stroke-width="2"`) + c(-12, -113, 6, '#fff') + c(2, -109, 7, '#fff') + c(13, -114, 5, '#fff'),
    none: ''
  };
  // arm paths for the right side; the left side is mirrored
  const ARM = {
    down: ['M24 -92Q40 -76 38 -54', 38, -54], up: ['M24 -92Q52 -104 54 -136', 54, -136], fwd: ['M24 -92Q42 -70 64 -82', 64, -82],
    nose: ['M24 -92Q60 -84 12 -127', 12, -127], mouth: ['M24 -92Q62 -78 11 -114', 11, -114], tummy: ['M24 -92Q50 -62 12 -66', 12, -66],
    head: ['M24 -92Q66 -116 38 -166', 38, -166], elbow: ['M24 -92Q54 -120 6 -118Q-22 -116 -30 -134', -30, -134], arm: ['M24 -92Q42 -84 -14 -76', -14, -76],
    knee: ['M24 -92Q48 -64 22 -38', 22, -38]
  };
  const FRONT = ['up', 'nose', 'mouth', 'tummy', 'elbow', 'head', 'arm', 'knee'];
  const arm = (k, side, o) => {
    const [d, hx, hy] = ARM[k], a = o.anim && o.anim[side];
    const s = l(d, o.coat || 'var(--skin)', 13) + (o.coat ? c(hx, hy, 8, 'var(--skin)') : c(hx, hy, 8, 'var(--skin)'))
      + l(o.coat ? '' : d, 'var(--shirt)', 17, 'pathLength="100" stroke-dasharray="24 200" style="stroke-linecap:butt"') + (o[side + 'item'] ? at(hx, hy, o[side + 'item']) : '');
    return `<g ${side === 'l' ? 'transform="scale(-1 1)"' : ''}>${a ? m(a, s, .7, 0, 'transform-box:view-box;transform-origin:24px -92px;') : s}</g>`;
  };
  function hair(front) {
    const girl = window.CHILD === 'girl', H = 'var(--hair)', D = 'var(--hair-d)';
    if (!front) return girl
      ? p('M-46 -146Q-48 -196 0 -196Q48 -196 46 -146Q50 -112 34 -104L-34 -104Q-50 -112 -46 -146Z', D)
        + p('M-40 -160Q-78 -168 -72 -128Q-70 -104 -56 -98Q-52 -124 -40 -140Z', H) + p('M40 -160Q78 -168 72 -128Q70 -104 56 -98Q52 -124 40 -140Z', H)
        + c(-44, -156, 7, '#ff5a4d') + c(44, -156, 7, '#ff5a4d')
      : p('M-43 -140Q-46 -190 0 -190Q46 -190 43 -140Z', D);
    return girl
      ? p('M-43 -142Q-46 -192 0 -192Q46 -192 43 -142Q36 -168 4 -176Q-22 -166 -43 -142Z', H) + l('M4 -190Q2 -182 5 -176', D, 2)
      : p('M-43 -144Q-50 -182 -20 -188Q-14 -202 10 -198Q46 -196 43 -144Q38 -160 28 -166Q8 -158 -6 -168Q-20 -160 -30 -164Q-40 -158 -43 -144Z', H) + l('M-12 -190Q4 -184 14 -190', D, 2.5);
  }
  function kid(x, y, k, o = {}) {
    const f = { eyes: 'open', mouth: 'smile', l: 'down', r: 'down', ...o };
    const legs = f.legs === 'run'
      ? m('step', l('M-10 -46L-22 -24L-40 -14', 'var(--skin)', 14) + e(-44, -10, 13, 8, '#fff'), .5) + m('step', l('M10 -46L26 -28L22 -6', 'var(--skin)', 14) + e(28, -3, 13, 8, '#fff'), .5, .25)
      : f.legs === 'none' ? '' : l('M-14 -48V-10M14 -48V-10', 'var(--skin)', 15) + p('M-30 0q-2 -13 13 -13q12 0 12 13zM30 0q2 -13 -13 -13q-12 0 -12 13z', '#fff') + r(-30, -3, 25, 4, '#ff5a4d', 2) + r(5, -3, 25, 4, '#ff5a4d', 2);
    const body = legs + p('M-27 -66H27L31 -34H3L0 -46L-3 -34H-31Z', f.coat || '#234e73') + r(-8, -110, 16, 16, 'var(--skin-d)')
      + p('M-26 -98Q-20 -104 -8 -104Q0 -96 8 -104Q20 -104 26 -98L29 -58Q0 -52 -29 -58Z', f.coat || 'var(--shirt)')
      + (f.coat ? l('M0 -98V-56', '#fff', 2) + c(0, -86, 2, '#fff') : '') + (f.torso || '');
    const face = e(-42, -138, 7, 9, 'var(--skin-d)') + e(42, -138, 7, 9, 'var(--skin-d)') + e(0, -142, 42, 39, 'var(--skin)')
      + e(-25, -127, 8, 5.5, f.hot ? '#f0483e' : '#ff7f6b', `opacity="${f.hot ? .8 : .45}"`) + e(25, -127, 8, 5.5, f.hot ? '#f0483e' : '#ff7f6b', `opacity="${f.hot ? .8 : .45}"`)
      + hair(true) + (f.brow ? l(f.brow === 'sad' ? 'M-23 -152L-10 -157M23 -152L10 -157' : 'M-23 -155Q-15 -160 -8 -156M23 -155Q15 -160 8 -156', 'var(--hair-d)', 3) : '')
      + `<g class="${f.eyes === 'open' ? 'an blink' : ''}">${EYES[f.eyes]()}</g>` + e(0, -130, 5, 4, f.rednose ? '#ef4136' : 'var(--skin-d)') + MOUTH[f.mouth] + (f.face || '');
    const back = ['l', 'r'].filter(s => !FRONT.includes(f[s])), fr = ['l', 'r'].filter(s => FRONT.includes(f[s]));
    if (f.only === 'head') return at(x, y, m('breathe', hair(false) + face, 3), 0, k);
    const all = back.map(s => arm(f[s], s, f)).join('') + body + m(f.head || '', hair(false) + face + (f.hat || ''), f.ht || 3, 0, 'transform-box:view-box;transform-origin:0 -104px;') + fr.map(s => arm(f[s], s, f)).join('') + (f.over || '');
    return at(x, y, (f.legs === 'none' ? '' : e(0, 2, 40, 6, '#000', 'opacity=".14"')) + m(f.cls || 'breathe', all, f.ct || 3), 0, k);
  }

  /* ---------- creatures and things ---------- */
  const mean = `${l('M-7 -6L-2 -3M7 -6L2 -3', INK, 2)}${c(-4, 0, 2.2, INK)}${c(4, 0, 2.2, INK)}${l('M-4 7Q0 3 4 7', INK, 2)}`;
  const virus = (x, y, k = 1, col = '#7a4fd0') => at(x, y, m('wob', rep(8, i => `<g transform="rotate(${i * 45})">${r(-2, -20, 4, 9, col)}${c(0, -21, 4, col)}</g>`) + c(0, 0, 14, col) + e(-5, -7, 4, 2.5, '#fff', 'opacity=".35"') + mean, 2.4, (x % 7) / 3), 0, k);
  const germ = (x, y, k = 1, col = '#5fae3a') => at(x, y, m('wob', l('M-17 2q-7 4 -6 9M17 0q8 2 8 -5M-8 12q-2 6 -7 7M8 12q3 6 8 5', col, 3) + p('M-18 0Q-18 -14 0 -14Q18 -14 18 0Q18 14 0 14Q-18 14 -18 0Z', col) + e(-7, -8, 5, 2.5, '#fff', 'opacity=".4"') + mean, 2, (y % 7) / 3), 0, k);
  const guard = (x, y, k = 1, face = 'smile', d = 0) => at(x, y, m('bob', p('M-26 4Q-34 -12 -20 -20Q-12 -34 4 -28Q22 -32 26 -14Q36 0 24 14Q18 30 0 26Q-20 32 -26 4Z', '#fff', 'stroke="#bcd9ea" stroke-width="3"')
    + c(-8, -4, 3.5, INK) + c(8, -4, 3.5, INK) + (face === 'smile' ? l('M-7 6Q0 13 7 6', INK, 2.6) : e(0, 9, 5, 6, '#7a1f2b')) + p('M14 4h18v10q0 9 -9 13q-9 -4 -9 -13z', '#1c8fd6') + l('M23 9v11M18 14h10', '#fff', 3), 2.2, d), 0, k);
  const tap = (x, y, s) => `<g class="tap" transform="translate(${x} ${y})" tabindex="0" role="button"><circle r="26" fill="transparent"/><g class="pop">${s}</g></g>`;
  const drop = (x, y, k = 1, col = '#4fb6ea') => at(x, y, p('M0 -10Q8 1 8 6A8 8 0 0 1 -8 6Q-8 1 0 -10Z', col) + e(-3, 5, 2, 3, '#fff', 'opacity=".6"'), 0, k);
  const bub = (x, y, q) => c(x, y, q, '#fff', 'opacity=".85" stroke="#9fdcf0" stroke-width="2"') + c(x - q * .3, y - q * .3, q * .22, '#9fdcf0');
  const foam = (x, y, n, w, h = 24) => rep(n, i => m('bob', bub(x + (i * 37 % w) - w / 2, y + (i * 23 % h) - h / 2, 8 + i * 5 % 9), 1.6, i * .3));
  const heart = (x, y, k = 1) => at(x, y, m('pulse', p('M0 10C-22 -4 -12 -20 0 -9C12 -20 22 -4 0 10Z', '#ff5a4d'), 1.2), 0, k);
  const cloud = (x, y, k = 1, f = '#fff') => at(x, y, p('M-40 12a16 16 0 0 1 4 -31a24 24 0 0 1 44 -5a18 18 0 0 1 24 36z', f), 0, k);
  const star = (x, y, k = 1) => at(x, y, m('twinkle', p('M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z', '#ffe9a8'), 2, x % 5 / 2), 0, k);
  const zzz = (x, y) => rep(3, i => m('float', `<text x="${x + i * 16}" y="${y - i * 18}" class="z" font-size="${18 + i * 6}">z</text>`, 3, i));
  const plaster = (x, y, q = 0, k = 1) => at(x, y, r(-20, -7, 40, 14, '#f3b27a', 7) + r(-8, -7, 16, 14, '#ffe0bd') + c(-3, -2, 1, '#c9854a') + c(3, -2, 1, '#c9854a') + c(-3, 3, 1, '#c9854a') + c(3, 3, 1, '#c9854a'), q, k);
  const glass = (x, y) => at(x, y, p('M-10 -16H10L8 14H-8Z', '#dff4fb', 'stroke="#8ec9de" stroke-width="2"') + p('M-9 -6H9L8 13H-8Z', '#5cc0ea'));
  const brush = '<g transform="rotate(-90)">' + r(-3, -6, 7, 52, '#ff5a4d', 3) + r(-9, -10, 9, 18, '#fff', 2) + l('M-9 -6h7M-9 -1h7M-9 4h7', '#9fdcf0', 1.5) + '</g>';
  const tissue = p('M-14 -8Q-6 -16 2 -10Q12 -16 15 -4Q18 8 6 11Q-6 16 -13 7Z', '#fff', 'stroke="#c9d6da" stroke-width="2"');
  const brain = (x, y, k = 1, face = '') => at(x, y, p('M-44 8Q-58 -14 -38 -28Q-32 -48 -8 -42Q8 -54 26 -40Q50 -38 48 -14Q60 8 40 20Q30 36 8 28Q-10 38 -24 26Q-42 26 -44 8Z', '#f59ab0') + l('M-2 -40Q-10 -26 0 -16Q10 -6 0 6M-36 -14Q-24 -20 -20 -8M22 -30Q18 -16 32 -12M-30 14Q-18 6 -10 16M18 14Q28 4 40 8', '#d9708b', 3.5) + face, 0, k);
  const brainFace = c(-14, 2, 3.5, INK) + c(14, 2, 3.5, INK) + l('M-7 11Q0 18 7 11', INK, 3);
  const stomach = 'M-10 -70Q-8 -40 -34 -36Q-74 -22 -62 24Q-50 66 -4 62Q44 58 58 26Q66 6 56 -8Q48 -4 44 6Q30 18 18 0Q8 -20 10 -70Z';
  const tooth = 'M-38 -40Q-40 -66 -14 -62Q0 -56 14 -62Q40 -66 38 -40Q38 -10 28 26Q24 50 14 46Q8 40 4 18Q0 10 -4 18Q-8 40 -14 46Q-24 50 -28 26Q-38 -10 -38 -40Z';
  const thermo = (x, y, hot, rot = 0, k = 1) => at(x, y, r(-7, -70, 14, 84, '#fff', 7, 'stroke="#c9d6da" stroke-width="2"') + c(0, 18, 14, '#fff', 'stroke="#c9d6da" stroke-width="2"') + c(0, 18, 9, '#ef4136') + (hot ? m('fill', r(-3, -58, 6, 72, '#ef4136', 3), 4) : r(-3, -20, 6, 34, '#ef4136', 3)), rot, k);

  /* ---------- places ---------- */
  const room = (w = '#ffd873', f = '#e59a4c') => r(0, 0, 400, 300, w) + r(0, 236, 400, 64, f) + r(0, 232, 400, 6, '#fff', 0, 'opacity=".6"');
  const win = (x, y, sky = '#8ed8f2') => r(x, y, 74, 80, '#fff', 6) + r(x + 7, y + 7, 60, 66, sky, 3) + l(`M${x + 37} ${y + 7}v66M${x + 7} ${y + 40}h60`, '#fff', 5);
  const park = (sky = '#8fdcf5') => r(0, 0, 400, 300, sky) + m('drift', cloud(80, 60, .9) + cloud(300, 44, .7), 16) + p('M0 210Q90 150 200 196T400 176V300H0Z', '#8cc84b') + p('M0 246Q130 212 260 238T400 232V300H0Z', '#5fae3a');
  const tree = (x, y, k = 1) => at(x, y, r(-7, -40, 14, 42, '#8a5a35', 3) + c(0, -70, 36, '#3f8f35') + c(-24, -52, 22, '#4da23f') + c(22, -50, 24, '#4da23f'), 0, k);
  const sun = (x, y, k = 1) => at(x, y, m('spin', rep(10, i => `<g transform="rotate(${i * 36})">${r(-4, -58, 8, 18, '#ffb01f', 4)}</g>`), 20) + c(0, 0, 34, '#ffc83d') + c(-10, -4, 3, INK) + c(10, -4, 3, INK) + l('M-8 7Q0 14 8 7', INK, 3), 0, k);
  const bath = () => r(0, 0, 400, 300, '#a6e3e0') + rep(5, j => rep(8, i => r(i * 52 - (j % 2) * 26, j * 46, 48, 42, '#b8ebe8', 4))) + r(0, 236, 400, 64, '#4d9fa6');
  const night = () => r(0, 0, 400, 300, '#2c2a63') + r(0, 236, 400, 64, '#1f1d4a') + r(270, 30, 96, 100, '#efe7ff', 6) + r(278, 38, 80, 84, '#14123a', 3) + p('M328 56a20 20 0 1 0 14 34a24 24 0 0 1 -14 -34z', '#ffe9a8') + star(296, 62, .7) + star(300, 104, .5) + l('M318 38v84M278 80h80', '#efe7ff', 4);
  const inside = (a = '#d94b5b', b = '#ef7381', d = '#a82f42') => r(0, 0, 400, 300, b) + p('M0 0H400V56Q350 84 300 58T190 62T80 54T0 72Z', a) + p('M0 300H400V236Q340 214 290 238T170 234T60 242T0 226Z', a) + p('M0 0H400V26Q340 46 280 28T150 30T0 34Z', d) + p('M0 300H400V270Q330 256 270 270T120 268T0 262Z', d);
  // a slice through the skin; opts: hole, tube colour, top y
  const slice = (o = {}) => r(0, 0, 400, 300, o.sky || '#8fdcf5') + p('M0 118Q100 110 200 118T400 116V300H0Z', 'var(--skin)') + p('M0 152Q100 142 200 152T400 150V300H0Z', '#f58f8f') + p('M0 240Q100 230 200 240T400 236V300H0Z', '#ffd77a')
    + rep(9, i => e(24 + i * 46, 272, 21, 18, '#ffe6a6')) + (o.tube === false ? '' : l('M-10 206Q100 190 200 206T410 204', '#c62839', 30) + l('M-10 200Q100 184 200 200T410 198', '#e5505f', 12) + rep(5, i => m('flow', e(0, 204, 9, 6, '#8e1525'), 5, i)));
  const bed = (face, o = {}) => (o.night === false ? room('#ffe2a0', '#d98b48') + win(290, 36) : night())
    + r(40, 150, 14, 120, '#a8653a', 4) + r(50, 206, 306, 46, '#c97f4a', 6) + r(346, 180, 14, 90, '#a8653a', 4) + p('M56 170Q100 152 146 170L150 208H56Z', '#fff')
    + at(116, 312, kidHead(face), -6, 1) + p('M128 208Q150 168 214 176Q300 178 346 190V236H128Z', 'var(--shirt)') + p('M128 208Q150 168 214 176L204 194Q160 186 140 236H128Z', '#fff', 'opacity=".5"') + r(50, 232, 306, 16, '#a8653a', 4);
  const kidHead = (o) => `<g>${kid(0, 0, .95, { ...o, only: 'head' })}</g>`;
  const finger = (dirt, extra = '') => p('M118 320V128Q118 34 200 34Q282 34 282 128V320Z', 'var(--skin)') + p('M250 320V120Q250 66 226 42Q282 56 282 128V320Z', 'var(--skin-d)', 'opacity=".55"')
    + p('M142 206V112Q142 58 200 58Q258 58 258 112V206Q200 226 142 206Z', '#ffc9bd') + p('M142 118V108Q142 46 200 46Q258 46 258 108V118Q200 78 142 118Z', '#fffaf2') + p('M160 196V130Q162 112 172 106V198Z', '#fff', 'opacity=".5"')
    + (dirt ? p('M144 104Q146 48 200 48Q254 48 256 104Q200 62 144 104Z', '#7b4a24') + c(176, 68, 4, '#4f2d13') + c(204, 60, 5, '#4f2d13') + c(230, 74, 4, '#4f2d13') : '')
    + p('M138 200Q200 236 262 200V216Q200 250 138 216Z', 'var(--skin-d)', 'opacity=".6"') + extra;
  const hand = (x, y, k, q = 0) => at(x, y, [[-52, -40, -28, 84], [-24, -86, -10, 104], [4, -96, 2, 110], [32, -82, 14, 100]].map(([a, b, t, h]) => `<g transform="rotate(${t / 2.2} ${a + 13} 20)">${r(a - 2, b, 27, h, 'var(--skin)', 13)}${r(a + 4, b + 4, 15, 14, '#ffc9bd', 6)}</g>`).join('')
    + r(-54, -10, 114, 104, 'var(--skin)', 34) + `<g transform="rotate(52 58 50)">${r(44, -26, 28, 88, 'var(--skin)', 14)}</g>` + r(-34, 66, 74, 120, 'var(--skin)') + l('M-34 30Q0 12 34 34M-30 52Q0 40 20 66', 'var(--skin-d)', 3), q, k);
  const mouthRow = (extra) => r(0, 0, 400, 300, '#7a1f2b') + p('M0 0H400V70Q200 110 0 70Z', '#ee8193') + p('M0 300H400V226Q200 196 0 226Z', '#ee8193')
    + rep(6, i => r(22 + i * 61, 54 + Math.abs(2.5 - i) * -7 + 16, 54, 74, '#fffdf6', 16)) + rep(6, i => r(22 + i * 61, 170 + Math.abs(2.5 - i) * 5, 54, 66, '#fff6e2', 16)) + e(200, 292, 90, 34, '#ff7a7a') + extra;
  const torso = (organ, mood = {}) => r(0, 0, 400, 300, '#ffc83d') + kid(200, 392, 2.2, { eyes: 'open', ...mood, over: '' }) + p('M120 176Q200 160 280 176L290 300H110Z', '#ffe9d9', 'opacity=".97"') + organ;
  const earInside = (extra) => r(0, 0, 400, 300, 'var(--skin)') + p('M0 60Q50 80 70 120Q200 96 330 116L336 212Q200 226 70 208Q46 250 0 262Z', '#f7b8a6') + p('M0 84Q40 96 60 134Q200 114 326 130L330 198Q200 210 60 194Q38 232 0 240Z', '#b5574c')
    + r(322, 112, 12, 102, '#f7efe2', 6) + p('M334 120Q400 110 400 164T334 206Z', '#f59ab0') + extra;
  const wax = (x, y, k = 1) => at(x, y, p('M-30 10Q-36 -8 -16 -10Q-6 -22 8 -12Q30 -14 30 6Q24 18 0 15Q-22 20 -30 10Z', '#e8a21c') + e(-6, -4, 9, 4, '#ffd36b'), 0, k);
  const louse = (x, y, k = 1, q = 0) => at(x, y, m('wob', l('M-8 -4l-12 -7M-9 2h-13M-8 8l-11 7M8 -4l12 -7M9 2h13M8 8l11 7', '#5e3a22', 3) + e(0, 6, 10, 15, '#a06a42') + l('M-8 4h16M-8 11h16', '#7d4d2c', 2) + c(0, -11, 7, '#8a5a35') + c(-3, -12, 1.6, '#fff') + c(3, -12, 1.6, '#fff') + l('M-3 -17l-4 -5M3 -17l4 -5', '#5e3a22', 2), 1.2), q, k);
  const strands = () => r(0, 0, 400, 300, 'var(--hair-d)') + rep(9, i => l(`M${i * 52 - 10} -10Q${i * 52 + 34} 140 ${i * 52 - 4} 310`, 'var(--hair)', 17) + l(`M${i * 52 - 14} -10Q${i * 52 + 30} 140 ${i * 52 - 8} 310`, '#fff', 2.5, 'opacity=".22"'));
  const comb = (x, y) => at(x, y, r(-70, -18, 140, 22, '#1c8fd6', 8) + rep(17, i => r(-66 + i * 8, 2, 4, 48, '#1c8fd6', 2)));
  const veg = {
    carrot: (x, y, k = 1, q = 0) => at(x, y, l('M0 -30q-10 -16 -14 -20M0 -30q0 -18 2 -24M0 -30q10 -14 15 -18', '#5fae3a', 6) + p('M-15 -28Q0 -38 15 -28Q10 14 0 36Q-10 14 -15 -28Z', '#ff8a2a') + l('M-12 -14h10M3 -2h7M-8 8h7', '#d96a12', 2.5), q, k),
    broccoli: (x, y, k = 1) => at(x, y, p('M-9 34L-7 0H7L9 34Z', '#9ccf5b') + c(-18, -4, 15, '#3f9a3a') + c(18, -4, 15, '#3f9a3a') + c(0, -16, 19, '#4db045') + c(-8, -20, 5, '#79cc62') + c(10, -10, 4, '#79cc62'), 0, k),
    pepper: (x, y, k = 1) => at(x, y, p('M0 -18Q24 -30 28 -4Q28 30 8 32Q0 28 -8 32Q-28 30 -28 -4Q-24 -30 0 -18Z', '#e8372c') + l('M0 -18Q-2 -28 6 -34', '#3f8f35', 6) + e(-14, -4, 4, 10, '#ff8a7a')),
    pea: (x, y) => c(x, y, 8, '#6cc04a') + c(x - 2, y - 2, 2.5, '#b5e59a')
  };
  const sink = r(120, 214, 170, 26, '#fff', 12) + p('M140 238H270L250 300H160Z', '#e4f4f6') + l('M262 214V176Q262 160 242 160H232V172', '#8fa9b3', 11);
  const bucket = at(0, 0, p('M-26 -14H26L20 30H-20Z', '#1c8fd6') + e(0, -14, 26, 7, '#0f6ba6') + l('M-26 -12Q0 26 26 -12', '#0b4f7c', 3));
  const doctor = (x, y, k) => at(x, y, e(0, 2, 40, 6, '#000', 'opacity=".14"') + l('M-12 -50V-8M12 -50V-8', '#234e73', 17) + p('M-32 -118Q0 -134 32 -118L38 -30H-38Z', '#fff') + l('M0 -122V-32', '#cfdde2', 2) + l('M-28 -108Q-54 -96 -66 -76', '#fff', 17) + c(-68, -74, 9, '#a5673f')
    + l('M28 -108Q44 -84 36 -58', '#fff', 17) + c(36, -54, 9, '#a5673f') + l('M-14 -124Q-12 -92 4 -90M14 -124Q14 -100 4 -90', '#234e73', 4) + c(4, -86, 6, '#8fa9b3') + c(0, -154, 34, '#2b1d1a') + e(0, -150, 30, 29, '#a5673f') + p('M-32 -154Q-26 -186 4 -184Q32 -180 32 -152Q18 -168 -4 -168Q-22 -168 -32 -154Z', '#2b1d1a') + c(30, -176, 14, '#2b1d1a') + c(-11, -150, 4, INK) + c(11, -150, 4, INK) + l('M-9 -136Q0 -127 9 -136', INK, 3), 0, k);

  /* ---------- the scenes, four per topic ---------- */
  const T = {
    'dirty-nails': [
      () => park() + tree(350, 220, 1) + p('M40 300Q60 236 200 240T370 300Z', '#e8bd6d') + kid(180, 268, 1.12, { l: 'fwd', r: 'fwd', mouth: 'big', eyes: 'glad', cls: 'bob', ct: 1.2, anim: { l: 'scrub', r: 'scrub' }, face: c(-28, -122, 4, '#8a5a35') + c(30, -132, 3, '#8a5a35') + c(20, -118, 3, '#8a5a35') })
        + e(262, 270, 44, 16, '#7b4a24') + e(108, 272, 34, 13, '#7b4a24') + rep(6, i => m('hop', c(236 + i * 12, 250, 4 + i % 3, '#7b4a24'), 1.3, i * .27)) + at(320, 268, p('M-18 -30H18L14 10H-14Z', '#ff5a4d') + l('M-18 -28Q0 -62 18 -28', '#fff', 4)),
      () => r(0, 0, 400, 300, '#1fa3a3') + finger(true) + at(180, 84, germ(0, 0, .5)) + at(222, 88, germ(0, 0, .45, '#d6447e')) + label(338, 60, 'dirt', 240, 66) + label(338, 160, 'nail', 246, 156),
      () => r(0, 0, 400, 300, '#ffb3a0') + kid(170, 420, 1.95, { r: 'mouth', mouth: 'o', eyes: 'open' }) + rep(3, i => m('tomouth', at(0, 0, germ(0, 0, .62, ['#5fae3a', '#d6447e', '#7a4fd0'][i])), 3.6, i * 1.2)),
      () => r(0, 0, 400, 300, '#8fdcf5') + finger(false) + m('scrubx', at(210, 34, r(-60, -30, 120, 24, '#ff5a4d', 10) + rep(15, i => r(-56 + i * 8, -8, 4, 24, '#fff', 2))), .7) + foam(90, 230, 6, 110, 60) + foam(320, 220, 6, 110, 70)
        + tap(164, 84, p('M-16 6Q-10 -14 8 -10Q20 -2 12 10Q-4 16 -16 6Z', '#7b4a24') + c(0, 0, 3, '#4f2d13')) + tap(204, 74, p('M-14 8Q-14 -12 4 -10Q18 -6 14 8Q0 14 -14 8Z', '#7b4a24') + c(3, 0, 3, '#4f2d13')) + tap(244, 92, germ(0, 0, .75)) + tap(200, 150, germ(0, 0, .8, '#d6447e'))
    ],
    'wash-hands': [
      () => r(0, 0, 400, 300, '#ffb01f') + hand(170, 170, 1.35) + m('sway', at(230, 120, c(0, 0, 62, '#e7f8ff', 'opacity=".95"') + germ(-18, -14, .9) + virus(22, 10, .8) + germ(-14, 28, .7, '#d6447e') + c(0, 0, 62, 'none', 'stroke="#12343b" stroke-width="10"') + l('M46 46L92 94', '#12343b', 17)), 5),
      () => r(0, 0, 400, 300, '#a6e3e0') + r(0, 206, 400, 94, 'var(--skin)') + p('M0 206Q50 192 100 206T200 206T300 206T400 206V222H0Z', '#ffd36b', 'opacity=".9"') + m('lift', germ(110, 178, 1.15), 4) + m('lift', virus(210, 174, 1.15), 4, 1.3) + m('lift', germ(310, 178, 1.1, '#d6447e'), 4, 2.6) + foam(200, 202, 12, 380, 26) + at(56, 74, m('bob', r(-36, -20, 72, 42, '#ff8fa3', 18) + r(-26, -13, 52, 12, '#ffc1cc', 6), 3)) + label(136, 74, 'soap') + label(200, 256, 'oil', 200, 214, true),
      () => bath() + r(150, 24, 100, 112, '#fff', 50) + r(158, 32, 84, 96, '#d6f3fb', 42) + kid(80, 276, 1.05, { l: 'fwd', r: 'fwd', mouth: 'big', eyes: 'glad', anim: { r: 'scrub', l: 'scrub' } }) + sink + m('fall', drop(232, 184), .9) + m('fall', drop(232, 184), .9, .45) + foam(168, 204, 7, 90, 16) + at(334, 100, c(0, 0, 44, '#fff') + `<circle r="36" fill="none" stroke="#ff5a4d" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="100" class="an ring" transform="rotate(-90)"/>` + `<text y="11" text-anchor="middle" class="num">20</text>`),
      () => bath() + hand(200, 190, 1.4) + rep(4, i => m('fall', drop(130 + i * 46, 10, 1.4), 1.3, i * .3)) + tap(140, 116, germ(0, 0, .95)) + tap(204, 92, virus(0, 0, .85)) + tap(196, 190, germ(0, 0, 1.05, '#d6447e')) + tap(262, 176, virus(0, 0, .85, '#ef6a1f')) + tap(150, 226, germ(0, 0, .9, '#1c8fd6'))
    ],
    'brush-teeth': [
      () => mouthRow(at(120, 124, germ(0, 0, .95)) + at(268, 198, germ(0, 0, 1, '#d6447e')) + at(330, 118, germ(0, 0, .8, '#1c8fd6')) + m('bob', at(200, 160, `<g transform="rotate(20)">${p('M-46 -14L-24 0L-46 14ZM46 -14L24 0L46 14Z', '#ff5a4d')}${c(0, 0, 25, '#ff8fa3')}${l('M-14 -14Q0 0 -12 16M4 -22Q18 0 6 22', '#fff', 5)}</g>`), 2.4)),
      () => r(0, 0, 400, 300, '#ee8193') + at(200, 158, p(tooth, '#fffdf6') + p('M24 -58Q40 -56 38 -40Q38 -10 28 26Q26 40 20 46Q24 0 18 -30Z', '#efe3c4') + m('grow', p('M-16 -52Q2 -66 16 -50Q14 -28 0 -24Q-16 -30 -16 -52Z', '#5b3a24'), 5), 0, 2.1) + m('tilt', at(142, 52, germ(0, 0, 1.2)), 2) + m('tilt', at(262, 50, germ(0, 0, 1.1, '#7a4fd0')), 2, .8) + m('fall2', drop(176, 72, 1, '#b7d63b'), 1.8) + m('fall2', drop(228, 70, 1, '#b7d63b'), 1.8, .9) + label(344, 120, 'hole', 224, 84, true) + label(56, 180, 'enamel', 134, 174, true),
      () => bath() + kid(200, 420, 1.95, { mouth: 'foam', eyes: 'glad', r: 'mouth', anim: { r: 'scrubx' }, ritem: at(-4, 0, brush, 0, .95) }) + rep(5, i => m('rise', bub(90 + i * 56, 250, 9 + i % 3 * 4), 4, i * .8)),
      () => mouthRow(m('scrubx', at(200, 268, r(-60, -14, 104, 28, '#fff', 8) + r(-60, 8, 250, 18, '#1c8fd6', 9)), .8) + tap(64, 116, germ(0, 0, 1)) + tap(174, 104, germ(0, 0, .95, '#7a4fd0')) + tap(302, 112, germ(0, 0, 1, '#d6447e')) + tap(118, 202, germ(0, 0, 1, '#ef6a1f')) + tap(258, 198, germ(0, 0, 1, '#1c8fd6')))
    ],
    'smelly-sweat': [
      () => park() + sun(344, 62, .8) + tree(60, 222, 1) + m('ball', c(290, 258, 17, '#fff', `stroke="${INK}" stroke-width="2"`) + p('M290 249l8 6l-3 9h-10l-3 -9z', INK), 1.2) + kid(190, 266, 1.15, { legs: 'run', l: 'fwd', r: 'up', mouth: 'big', hot: 1, cls: 'bob', ct: .5 }) + rep(5, i => m('spray', drop(170 + i * 14, 70 + i % 2 * 22, .8), 1.4, i * .3, `--x:${-30 + i * 18}px;`)),
      () => slice({ tube: false }) + rep(3, i => at(90 + i * 110, 0, l('M0 118V190Q-20 206 0 218Q22 226 6 240Q-14 246 0 254', '#4fb6ea', 8) + m('sweat', drop(0, 112, 1.5), 2.6, i * .8) + m('steam', l('M-8 74q8 -10 0 -20t0 -20', '#fff', 5), 2.6, i * .8 + 1))) + label(200, 280, 'pore', 200, 196, true),
      () => slice({ tube: false, sky: '#ffd873' }) + rep(4, i => drop(60 + i * 96, 106, 1.5)) + germ(96, 92, 1.1) + germ(206, 90, 1.25, '#d6447e') + germ(318, 92, 1.1, '#ef6a1f') + rep(4, i => m('steam', l(`M${70 + i * 88} 58q10 -9 0 -18t0 -18`, '#7da33a', 6), 2.4, i * .6)),
      () => bath() + kid(200, 306, 1.2, { mouth: 'big', eyes: 'glad', r: 'up', anim: { r: 'wave' }, hat: c(-14, -192, 14, '#fff') + c(6, -198, 17, '#fff') + c(22, -188, 11, '#fff') }) + p('M70 196H330Q330 280 280 280H120Q70 280 70 196Z', '#fff') + r(58, 186, 284, 18, '#e4f4f6', 9) + foam(200, 184, 14, 250, 24) + at(308, 170, m('bob', p('M-22 6Q-24 -10 -6 -8Q-6 -24 10 -22Q24 -18 18 -6Q24 14 0 14Q-18 14 -22 6Z', '#ffc83d') + p('M20 -14l12 3l-12 4z', '#ef6a1f') + c(11, -14, 2.4, INK), 2)) + r(96, 276, 18, 14, '#8fa9b3', 4) + r(286, 276, 18, 14, '#8fa9b3', 4)
    ],
    'earwax': [
      () => earInside(wax(150, 184) + wax(210, 142, .8) + rep(3, i => m('sound', l(`M${20 + i * 14} 140q14 24 0 48`, '#fff', 5), 1.8, i * .3)) + label(292, 52, 'drum', 326, 128, true) + label(150, 246, 'wax', 152, 190, true)),
      () => earInside(wax(190, 180, 1.5) + wax(230, 138, 1.2) + rep(5, i => m('stick', at(0, 0, c(0, 0, 5 + i % 3, '#6b6b6b') + l('M-6 0h12M0 -6v12', '#6b6b6b', 2)), 3.4, i * .7, `--y:${140 + i * 11}px;`)) + at(190, 182, germ(0, 0, .7))),
      () => earInside(m('waxout', wax(0, 184, 1), 6) + m('waxout', wax(0, 150, .7), 6, 3)) + m('chew', at(326, 256, p('M-44 -10Q0 -30 44 -10Q40 22 0 26Q-40 22 -44 -10Z', '#fff') + p('M-34 -8Q0 -20 34 -8Q30 14 0 16Q-30 14 -34 -8Z', '#7a1f2b') + r(-22, -13, 12, 9, '#fff', 2) + r(-6, -15, 12, 9, '#fff', 2) + r(10, -13, 12, 9, '#fff', 2)), .8),
      () => r(0, 0, 400, 300, '#ffc83d') + kid(140, 400, 1.85, { eyes: 'open' }) + at(306, 110, c(0, 0, 60, '#fff') + `<g transform="rotate(-40)">${r(-34, -4, 68, 8, '#5cc0ea', 4)}${e(-36, 0, 12, 9, '#eef3f5', 'stroke="#c9d6da" stroke-width="2"')}${e(36, 0, 12, 9, '#eef3f5', 'stroke="#c9d6da" stroke-width="2"')}</g>` + m('pulse', c(0, 0, 56, 'none', 'stroke="#e8372c" stroke-width="10"') + l('M-38 -38L38 38', '#e8372c', 10), 2)) + at(306, 226, l('M-16 2L-4 14L20 -14', '#2f8f3a', 11)) + at(262, 226, p('M-26 -16H16L22 18H-20Z', '#ff8fa3') + l('M-20 -6H16', '#fff', 3))
    ],
    'cold': [
      () => room('#a9dcf0', '#4c8fb0') + win(296, 40, '#cfe6ee') + m('snow', rep(5, i => c(308 + i * 12, 56 + i * 9, 2.5, '#fff')), 3) + kid(180, 412, 1.95, { eyes: 'tired', brow: 'sad', mouth: 'wavy', rednose: 1, head: 'sneeze', ht: 3, r: 'nose', ritem: tissue, over: '' }) + m('drip', drop(172, 172, .9, '#b9e0a5'), 1.6),
      () => inside() + rep(9, i => l(`M${30 + i * 44} 56q${i % 2 ? 7 : -7} 20 0 ${34 + i % 3 * 7}`, '#7a1f2b', 4)) + m('flyin', virus(0, 150, 1.8), 5) + m('flyin', virus(0, 190, 1.1, '#5f3bb0'), 5, 1.7, '--rx:300px;') + rep(5, i => at(60 + i * 74, 246, r(-32, -14, 64, 46, '#ffb1ba', 16) + c(-8, 2, 2.6, INK) + c(8, 2, 2.6, INK) + e(0, 10, 3.5, 4, '#7a1f2b'))),
      () => inside() + p('M0 226Q60 200 120 222T240 220T400 216V300H0Z', '#b9e0a5') + m('wavex', p('M-60 244Q0 226 60 244T180 244T300 244T420 244T540 244V300H-60Z', '#9fd086'), 4) + guard(62, 190, 1.25) + guard(338, 184, 1.2, 'o', 1) + tap(140, 118, virus(0, 0, 1.15)) + tap(226, 98, virus(0, 0, 1, '#d6447e')) + tap(196, 176, virus(0, 0, 1.2)) + tap(282, 136, virus(0, 0, 1, '#ef6a1f')) + label(200, 272, 'snot'),
      () => bed({ eyes: 'shut', mouth: 'smile', rednose: 1 }, { night: false }) + zzz(170, 120) + at(250, 158, p('M-18 -14H18V8Q18 20 0 20Q-18 20 -18 8Z', '#fff', 'stroke="#c9d6da" stroke-width="2"') + l('M18 -8q14 2 0 16', '#c9d6da', 4) + e(0, -14, 18, 4, '#c98a3a') + m('steam', l('M-6 -26q6 -7 0 -14M6 -26q6 -7 0 -14', '#fff', 4), 2.4)) + heart(230, 74, 1.1)
    ],
    'sneeze': [
      () => inside() + rep(9, i => m('sway2', l(`M${30 + i * 44} 54q${i % 2 ? 8 : -8} 26 0 ${46 + i % 3 * 8}`, '#7a1f2b', 5), 1.2, i * .2)) + rep(9, i => m('flyin', c(0, 100 + i * 14, 5 + i % 4, i % 2 ? '#ffe9a8' : '#e8c98a'), 4, i * .5, `--rx:${40 + i * 83 % 330}px;`)),
      () => r(0, 0, 400, 300, '#1fa3a3') + kid(110, 412, 1.9, { eyes: 'tight', mouth: 'yawn', rednose: 1, head: 'sneeze', ht: 2.4 }) + rep(12, i => m('burst', drop(156, 186, .5 + i % 3 * .25, '#dff6ff'), 2.4, 0, `--x:${110 + i * 17 % 120}px;--y:${-90 + i * 53 % 170}px;`)),
      () => room('#ffd873', '#e59a4c') + r(206, 206, 170, 12, '#a8653a', 4) + r(222, 216, 12, 66, '#8a5030') + r(350, 216, 12, 66, '#8a5030') + kid(66, 276, 1.02, { eyes: 'tight', mouth: 'yawn', rednose: 1, head: 'sneeze', ht: 3 }) + at(256, 190, r(-18, -18, 34, 34, '#1c8fd6', 4) + `<text x="-1" y="8" text-anchor="middle" class="num" fill="#fff" style="fill:#fff">A</text>`) + at(318, 192, c(0, -2, 17, '#ff5a4d') + l('M-16 -2h32', '#fff', 4)) + rep(9, i => m('burst', at(100, 144, virus(0, 0, .34)), 3, 0, `--x:${90 + i * 29}px;--y:${-60 + i * 37 % 110}px;`)),
      () => r(0, 0, 400, 300, '#8cc84b') + kid(190, 416, 1.95, { eyes: 'tight', mouth: 'none', r: 'elbow', head: 'sneeze', ht: 2.6 }) + at(340, 74, m('pulse', c(0, 0, 34, '#fff') + l('M-14 2L-4 12L16 -12', '#2f8f3a', 9), 1.8))
    ],
    'fever': [
      () => room('#ffb3a0', '#d6655a') + kid(170, 412, 1.95, { eyes: 'tired', brow: 'sad', mouth: 'wavy', hot: 1, cls: 'shiver', ct: .25, hat: p('M-30 -176Q0 -190 30 -176L28 -160Q0 -172 -28 -160Z', '#cfeefa') }) + thermo(336, 170, true, 0, 1.5) + rep(3, i => m('steam', l(`M${116 + i * 50} 42q8 -9 0 -18`, '#ef4136', 5), 2, i * .5)),
      () => r(0, 0, 400, 300, '#5a2a6b') + brain(150, 140, 1.9, brainFace) + label(150, 252, 'brain') + at(312, 140, c(0, 0, 54, '#fff') + l('M-30 28A41 41 0 1 1 30 28', '#ffd873', 10) + l('M8 -40A41 41 0 0 1 30 28', '#ef4136', 10) + m('dial', r(-5, -34, 10, 40, '#12343b', 5) + c(0, 0, 11, '#12343b'), 4, 0, 'transform-box:view-box;transform-origin:0 0;')) + m('msg', virus(238, 58, .8), 3),
      () => inside('#e2622f', '#ff9a52', '#b8401c') + guard(70, 150, 1.4, 'smile') + guard(334, 170, 1.3, 'o', .6) + tap(152, 110, virus(0, 0, 1.1)) + tap(228, 172, virus(0, 0, 1.2, '#5f3bb0')) + tap(252, 90, virus(0, 0, .95, '#d6447e')) + tap(152, 200, germ(0, 0, 1.1)) + rep(5, i => m('steam', l(`M${50 + i * 76} 246q8 -9 0 -18`, '#fff', 4), 2.2, i * .4)),
      () => bed({ eyes: 'open', mouth: 'smile', hot: 1 }, { night: false }) + m('sip', glass(196, 142), 3) + heart(250, 78, 1.3) + rep(3, i => m('rise', heart(238 + i * 16, 130, .5), 3.4, i * 1.1))
    ],
    'throw-up': [
      () => room('#c3e28a', '#7da33a') + kid(200, 416, 1.95, { eyes: 'tired', brow: 'sad', mouth: 'wavy', l: 'tummy', r: 'tummy', cls: 'sway', ct: 3 }) + rep(3, i => m('spinrise', l(`M${90 + i * 110} 66q14 -12 0 -22t-14 -16`, '#5f7f22', 5), 3, i)),
      () => torso(at(204, 238, m('squeeze', p(stomach, '#ee8193') + p('M-56 20Q-20 8 20 22T52 20Q40 52 -4 56Q-46 58 -56 20Z', '#b7d63b') + at(-22, 32, germ(0, 0, .9)) + at(20, 38, virus(0, 0, .7)), 2.4), 0, .9) + label(330, 206, 'stomach', 252, 238, true), { eyes: 'tired', mouth: 'sad' }),
      () => bath() + kid(150, 412, 1.8, { eyes: 'tight', mouth: 'yawn', cls: 'lurch', ct: 2.4, l: 'tummy' }) + at(290, 230, bucket, 0, 1.9) + rep(4, i => m('barf', c(172, 196, 8 + i % 2 * 3, i % 2 ? '#b7d63b' : '#d8c24a'), 2.4, i * .12)),
      () => bed({ eyes: 'open', mouth: 'smile' }, { night: false }) + m('sip', glass(196, 142), 3) + at(286, 262, bucket, 0, .9) + heart(240, 76, 1.1)
    ],
    'head-lice': [
      () => r(0, 0, 400, 300, '#ff9a52') + kid(200, 424, 2, { eyes: 'tight', mouth: 'wavy', l: 'head', r: 'head', anim: { l: 'scratch', r: 'scratch' } }) + rep(6, i => m('flicker', l(`M${96 + i * 42} ${36 - i % 2 * 12}l${(i - 2.5) * 5} -14`, '#12343b', 5), 1, i * .2)),
      () => strands() + louse(214, 128, 2.6, 18) + rep(5, i => e(58 + i * 74, 60 + i * 53 % 190, 8, 13, '#fff4d6', 'stroke="#c9a86a" stroke-width="2"')) + label(326, 78, 'louse', 252, 112) + label(120, 262, 'nit', 132, 118),
      () => park() + kid(140, 402, 1.7, { eyes: 'glad', mouth: 'big' }) + `<g style="--hair:#c96a2a;--hair-d:#98491a;--skin:#f3c9a5;--skin-d:#dba27b;--shirt:#7a4fd0">${kid(268, 402, 1.7, { eyes: 'glad', mouth: 'smile' })}</g>` + m('walk', louse(128, 82, .8, 90), 5),
      () => strands() + m('combdown', comb(300, 60), 3.4) + tap(70, 80, louse(0, 0, 1.2)) + tap(160, 150, louse(0, 0, 1.3, 40)) + tap(106, 226, louse(0, 0, 1.2, -30)) + tap(236, 236, louse(0, 0, 1.2, 10)) + tap(206, 58, louse(0, 0, 1.1, -50))
    ],
    'scraped-knee': [
      () => park() + p('M0 262H400V300H0Z', '#c9b48e') + at(312, 260, l('M-30 -4L34 -4M22 -4L36 -50M26 -50H48', '#1c8fd6', 7) + c(-26, 4, 11, INK) + c(30, 4, 11, INK) + c(-26, 4, 4, '#fff') + c(30, 4, 4, '#fff'), 78, .9) + kid(160, 280, 1.28, { eyes: 'tight', brow: 'sad', mouth: 'sad', r: 'knee', l: 'down', over: e(14, -28, 8, 7, '#e8372c') + m('drip', drop(14, -14, .5, '#e8372c'), 2) + drop(-22, -122, .5) + drop(24, -122, .5) }) + rep(5, i => m('flicker', l(`M${206 + i * 6} ${228 + i * 12}l16 ${-6 + i * 4}`, '#e8372c', 4), .9, i * .15)),
      () => slice() + p('M150 108H250L226 196Q200 206 176 196Z', '#a81d2e') + rep(7, i => m('plug', at(168 + i * 11, 146 + i % 3 * 16, p('M0 -10L3 -4L10 -3L5 3L6 10L0 6L-6 10L-5 3L-10 -3L-3 -4Z', '#ffd36b')), 3, i * .4)) + l('M156 126Q200 146 244 124M164 146Q200 126 236 148M170 166Q200 178 230 162', '#fff', 2.5, 'opacity=".8"') + guard(306, 86, .85) + germ(110, 98, .8) + label(200, 78, 'helpers', 200, 134, true) + label(66, 250, 'blood', 86, 206, true),
      () => slice() + p('M150 110H250L236 154H164Z', '#ff9db0') + m('newskin', p('M150 116H250L240 150H160Z', 'var(--skin)'), 6) + m('scab', p('M140 118Q150 92 180 100Q200 86 222 98Q250 92 260 118Q200 132 140 118Z', '#8a3b22') + l('M164 108q10 6 20 0M206 104q12 8 26 4', '#5e2413', 3), 6) + label(86, 62, 'scab', 160, 102, true) + label(316, 62, 'newskin', 226, 136, true),
      () => room('#8fdcf5', '#3f8fb0') + p('M60 300L96 152Q110 88 180 84Q262 78 300 142L352 300H262L224 190L160 300Z', 'var(--skin)') + p('M96 40Q84 110 110 132Q180 88 268 116L300 20H90Z', '#234e73') + m('stickon', plaster(198, 132, -8, 2.5), 4) + rep(3, i => m('fall', drop(320 + i * 18, 60), 1.4, i * .4)) + heart(82, 214, 1.7) + star(318, 210, 2) + star(120, 180, 1.3)
    ],
    'bruise': [
      () => room('#ffd873', '#e59a4c') + r(262, 170, 116, 14, '#a8653a', 4) + r(270, 182, 13, 100, '#8a5030') + r(356, 182, 13, 100, '#8a5030') + kid(178, 280, 1.28, { eyes: 'tight', mouth: 'grit', r: 'knee', cls: 'hopx', ct: .9 }) + m('pulse', at(248, 238, p('M0 -24L7 -8L24 -12L12 2L22 16L5 12L0 28L-6 12L-22 16L-12 2L-24 -12L-7 -8Z', '#ff5a4d')), .9),
      () => slice() + m('leak', e(200, 172, 62, 28, '#5a2b8c', 'opacity=".75"'), 5) + rep(5, i => m('ooze', c(200, 196, 7, '#a81d2e'), 3, i * .6, `--x:${-44 + i * 22}px;`)) + l('M194 192l6 -10l7 9', '#fff', 3) + label(316, 82, 'leak', 214, 188, true) + label(70, 252, 'blood', 86, 206, true),
      () => r(0, 0, 400, 300, '#1fa3a3') + [['#c93a4a', '#e2697a', 'day1'], ['#3b3f9e', '#6a4aa8', 'day3'], ['#6f9e3a', '#c9b93f', 'day7'], ['', '', 'day12']].map(([a, b, k], i) => at(54 + i * 98, 0, r(-36, -10, 72, 210, 'var(--skin)', 0) + r(-36, 150, 72, 60, '#fff', 8) + l('M-36 164h72', '#ff5a4d', 6) + p('M-38 206h76q22 20 22 40h-98z', '#ff5a4d', 'transform="scale(.9) translate(0 22)"') + (a ? m('pulse', e(0, 84, 25, 22, b) + e(-3, 82, 16, 14, a), 2.4, i * .5) : star(0, 84, 2)) + label(0, 274, k))).join(''),
      () => room('#ff9a86', '#c9544a') + at(200, 190, r(-190, -52, 380, 96, 'var(--skin)', 44) + e(6, -6, 40, 26, '#6a4aa8', 'opacity=".65"') + m('stickon', r(-62, -48, 136, 74, '#5cc0ea', 20) + r(-50, -38, 112, 54, '#a5e1f5', 14) + l('M6 -34v46M-14 -22l40 22M-14 0l40 -22', '#fff', 5) + p('M-70 22H82V44Q6 60 -70 44Z', '#fff'), 4)) + star(66, 70, 1.8) + star(340, 60, 1.6)
    ],
    'nosebleed': [
      () => r(0, 0, 400, 300, '#8fdcf5') + kid(200, 420, 2, { eyes: 'wide', brow: 'up', mouth: 'o', face: p('M-4 -127Q-7 -118 -3 -112Q0 -118 -1 -127Z', '#e8372c') }) + m('drip', drop(194, 196, .9, '#e8372c'), 1.5) + m('drip', drop(194, 196, .9, '#e8372c'), 1.5, .75),
      () => inside('#f08a94', '#f7b0b4', '#d9606e') + l('M0 90Q60 70 90 110T180 110T260 140T400 100M90 110Q100 160 150 190T260 200T400 220M180 110Q190 150 220 160T300 190M0 200Q50 180 80 200T150 190', '#c62839', 7) + l('M0 90Q60 70 90 110T180 110T260 140T400 100', '#ef5a68', 2.5) + m('pulse', at(222, 160, p('M0 -22L6 -7L22 -10L11 2L20 15L4 11L0 26L-5 11L-20 15L-11 2L-22 -10L-6 -7Z', '#e8372c')), 1.1) + m('drip', drop(222, 188, 1.4, '#c62839'), 1.4),
      () => room('#ffd873', '#e59a4c') + r(110, 214, 120, 14, '#a8653a', 5) + r(120, 226, 12, 58, '#8a5030') + r(208, 226, 12, 58, '#8a5030') + `<g transform="rotate(13 180 260)">${kid(172, 282, 1.3, { eyes: 'shut', mouth: 'o', r: 'nose', cls: '' })}</g>` + at(332, 96, c(0, 0, 44, '#fff') + c(0, 0, 44, 'none', 'stroke="#ff5a4d" stroke-width="8"') + l('M0 0V-26', INK, 5) + m('spin', l('M0 0V-32', '#ff5a4d', 4), 6, 0, 'transform-box:view-box;transform-origin:0 0;') + c(0, 0, 5, INK)),
      () => r(0, 0, 400, 300, '#5fae3a') + kid(150, 416, 1.95, { eyes: 'glad', mouth: 'smile' }) + at(316, 112, c(0, 0, 58, '#fff') + p('M-12 -40Q0 -46 12 -40Q14 -14 30 -4Q38 12 22 18Q8 22 0 16Q-8 22 -22 18Q-38 12 -30 -4Q-14 -14 -12 -40Z', 'var(--skin)', 'stroke="var(--skin-d)" stroke-width="3"') + e(-13, 9, 7, 5, '#7a1f2b') + e(13, 9, 7, 5, '#7a1f2b') + l('M-20 52L-13 14', 'var(--skin-d)', 15) + l('M-20 52L-13 14', 'var(--skin)', 10) + c(0, 0, 54, 'none', 'stroke="#e8372c" stroke-width="9"') + l('M-37 -37L37 37', '#e8372c', 9)) + m('bob', at(316, 230, tissue, 0, 2), 2.4)
    ],
    'poo': [
      () => room('#ffd873', '#e59a4c') + kid(150, 412, 1.9, { mouth: 'big', eyes: 'glad', cls: 'bob', ct: 1 }) + m('eat', at(0, 0, c(0, 0, 21, '#e8372c') + l('M0 -18q2 -10 10 -12', '#5e3a22', 4) + p('M4 -24q12 -8 16 2q-10 6 -16 -2z', '#5fae3a')), 3) + r(256, 226, 144, 12, '#a8653a', 4) + e(326, 220, 50, 9, '#fff') + veg.carrot(300, 196, .8, 60) + veg.broccoli(344, 192, .8),
      () => r(0, 0, 400, 300, '#ffe9d9') + l('M70 -10V44Q70 70 110 70H300Q342 70 342 104T300 138H110Q66 138 66 174T110 210H300Q342 210 342 246V320', '#d9606e', 52) + l('M70 -10V44Q70 70 110 70H300Q342 70 342 104T300 138H110Q66 138 66 174T110 210H300Q342 210 342 246V320', '#ffb1ba', 36) + rep(5, i => m('gut', at(0, 0, e(0, 0, 15, 10, ['#ff8a2a', '#6cc04a', '#e8c98a', '#e8372c', '#c98a3a'][i])), 11, i * 2.2)) + rep(6, i => m('sparkup', c(110 + i * 38, i % 2 ? 100 : 168, 4.5, ['#ffc83d', '#1c8fd6', '#5fae3a'][i % 3]), 2, i * .33)) + label(200, 272, 'gut'),
      () => r(0, 0, 400, 300, '#a6e3e0') + p('M40 0H150V150Q150 170 180 170H400V280H160Q40 280 40 160Z', '#d9606e') + p('M58 0H132V156Q134 188 176 188H400V262H164Q58 262 58 160Z', '#ffb1ba') + rep(4, i => m('water', drop(200 + i * 44, 186, 1.1), 2.2, i * .5)) + m('slide', at(210, 226, p('M-52 26Q-66 4 -40 0Q-42 -22 -14 -20Q-8 -42 12 -34Q28 -28 20 -16Q44 -18 40 2Q62 8 50 26Z', '#8a5a35') + e(-14, -8, 12, 4, '#a8754a') + c(-10, 6, 4.5, '#fff') + c(12, 6, 4.5, '#fff') + c(-9, 7, 2.2, INK) + c(13, 7, 2.2, INK) + l('M-8 15Q2 23 12 15', INK, 3)), 6),
      () => bath() + r(236, 78, 76, 74, '#fff', 8) + r(290, 70, 16, 8, '#8fa9b3', 3) + p('M214 174H318Q318 246 280 250L286 282H232L238 250Q214 240 214 174Z', '#eef6f8') + r(206, 166, 120, 13, '#fff', 6) + kid(266, 262, 1.02, { mouth: 'smile', eyes: 'glad', legs: 'none', l: 'tummy', r: 'tummy' }) + l('M250 204V246M280 204V246', 'var(--skin)', 15) + p('M234 262q0 -16 18 -16h4v16zM296 262q0 -16 -18 -16h-4v16z', '#fff') + r(222, 262, 88, 20, '#ff5a4d', 6) + r(350, 130, 26, 26, '#fff', 13) + r(352, 142, 22, 40, '#fff') + veg.broccoli(66, 224, 1.2) + m('bob', glass(130, 230), 2) + r(30, 252, 132, 12, '#a8653a', 4) + r(40, 262, 10, 30, '#8a5030') + r(142, 262, 10, 30, '#8a5030')
    ],
    'hiccups': [
      () => r(0, 0, 400, 300, '#ff8fa3') + kid(180, 416, 1.95, { eyes: 'wide', brow: 'up', mouth: 'o', cls: 'hic', ct: 1.8 }) + m('hicword', p('M262 40Q330 20 366 54Q388 96 330 110Q300 116 288 108L262 128L268 100Q232 74 262 40Z', '#fff') + `<text x="312" y="84" text-anchor="middle" class="num">${L("hic")}</text>`, 1.8),
      () => torso(l('M200 160V186', '#8fa9b3', 12) + m('lungs', p('M192 178Q150 176 144 232Q144 258 168 254Q192 252 192 230Z', '#f59ab0') + p('M208 178Q250 176 256 232Q256 258 232 254Q208 252 208 230Z', '#f59ab0'), 1.8, 0, 'transform-box:view-box;transform-origin:200px 180px;') + m('diaph', p('M128 278Q200 236 272 278L268 290Q200 254 132 290Z', '#c62839'), 1.8) + label(334, 212, 'lungs', 246, 222, true) + label(74, 226, 'muscle', 146, 272, true), { eyes: 'wide', mouth: 'o' }),
      () => r(0, 0, 400, 300, '#ff9db0') + p('M120 0H280V300H120Z', '#a82f42') + r(110, 0, 18, 300, '#d9606e') + r(272, 0, 18, 300, '#d9606e') + rep(5, i => m('windin', l(`M${148 + i * 26} -10v34m-7 -9l7 10l7 -10`, '#dff6ff', 5), 1.8, i * .05)) + m('doorl', p('M126 150H202V172Q160 180 126 168Z', '#fff1d6'), 1.8, 0, 'transform-box:view-box;transform-origin:126px 160px;') + m('doorr', p('M274 150H198V172Q240 180 274 168Z', '#fff1d6'), 1.8, 0, 'transform-box:view-box;transform-origin:274px 160px;') + m('hicword', `<text x="200" y="250" text-anchor="middle" class="num" style="fill:#fff;font-size:46px">${L("hic")}</text>`, 1.8) + label(344, 120, 'door', 262, 160),
      () => room('#a6e3e0', '#4d9fa6') + kid(190, 412, 1.95, { eyes: 'glad', mouth: 'smile', r: 'mouth', ritem: at(-10, 0, glass(0, 0), 14), anim: {} }) + rep(3, i => m('rise', drop(306 + i * 22, 210, .9), 3.4, i))
    ],
    'goosebumps': [
      () => r(0, 0, 400, 300, '#9fcfe8') + p('M0 220Q100 190 210 214T400 206V300H0Z', '#fff') + tree(340, 230, .9) + p('M310 160q30 -38 60 0q-30 -10 -60 0z', '#fff') + kid(170, 272, 1.25, { eyes: 'tight', mouth: 'grit', l: 'arm', r: 'arm', cls: 'shiver', ct: .2 }) + rep(12, i => m('snowfall', c(18 + i * 34, -8, 3 + i % 3, '#fff'), 4 + i % 3, i * .7, `--ry:${20 + i * 67 % 200}px;`)),
      () => r(0, 0, 400, 300, '#cfeaf5') + p('M0 150Q40 150 66 146Q92 112 118 146Q150 154 176 146Q202 112 228 146Q260 154 286 146Q312 112 338 146Q370 152 400 150V300H0Z', 'var(--skin)') + p('M0 210H400V300H0Z', '#f58f8f') + rep(3, i => at(92 + i * 110, 0, p('M-9 130Q-12 220 0 236Q12 220 9 130Z', 'var(--skin-d)') + m('hairup', l('M0 226V52', '#5e3a22', 7), 3, 0, 'transform-box:view-box;transform-origin:0 226px;') + m('tug', l('M6 206L44 160', '#c62839', 11), 3, 0, 'transform-box:view-box;transform-origin:44px 160px;'))) + label(64, 34, 'hair', 92, 78, true) + label(200, 270, 'tinymuscle', 222, 188, true),
      () => room('#8fb8e8', '#4b6fa8') + win(40, 36, '#d6e9f5') + at(210, 262, m('puff', rep(22, i => `<g transform="translate(0 -72) rotate(${i * 16.4})">${p('M-10 -52L0 -84L10 -52Z', '#ef8a2f')}</g>`), 2.6, 0, 'transform-box:view-box;transform-origin:0 -72px;') + e(0, -56, 58, 58, '#ef8a2f') + p('M-46 -112L-40 -156L-12 -130ZM46 -112L40 -156L12 -130Z', '#ef8a2f') + p('M-38 -122L-36 -142L-22 -130ZM38 -122L36 -142L22 -130Z', '#ff9db0') + e(0, -98, 48, 40, '#f7a14c') + e(0, -40, 32, 34, '#ffe0bd') + c(-17, -102, 7, INK) + c(17, -102, 7, INK) + c(-15, -104, 2.4, '#fff') + c(19, -104, 2.4, '#fff') + p('M-5 -90h10l-5 6z', '#d6447e') + l('M0 -84q-6 8 -12 2M0 -84q6 8 12 2M-26 -88h-26M-26 -82l-24 7M26 -88h26M26 -82l24 7', INK, 2.4) + m('tail', l('M52 -20Q108 -30 92 -84', '#ef8a2f', 22), 2.6, 0, 'transform-box:view-box;transform-origin:52px -20px;') + e(-22, -2, 16, 9, '#f7a14c') + e(22, -2, 16, 9, '#f7a14c')),
      () => r(0, 0, 400, 300, '#9fcfe8') + p('M0 220Q100 190 210 214T400 206V300H0Z', '#fff') + kid(180, 272, 1.25, { eyes: 'glad', mouth: 'big', coat: '#ff5a4d', r: 'up', anim: { r: 'wave' }, hat: p('M-44 -160Q-44 -206 0 -206Q44 -206 44 -160Z', '#1c8fd6') + r(-48, -168, 96, 16, '#fff', 8) + c(0, -210, 11, '#fff'), over: r(-24, -108, 48, 14, '#ffc83d', 7) + r(8, -102, 13, 32, '#ffc83d', 5) }) + at(320, 260, c(0, -16, 30, '#fff', 'stroke="#c4dde8" stroke-width="2"') + c(0, -62, 21, '#fff', 'stroke="#c4dde8" stroke-width="2"') + c(-7, -66, 2.6, INK) + c(7, -66, 2.6, INK) + p('M0 -61l18 4l-18 3z', '#ef6a1f') + c(0, -24, 2.6, INK) + c(0, -12, 2.6, INK)) + rep(9, i => m('snowfall', c(20 + i * 46, -8, 3 + i % 3, '#fff'), 5 + i % 3, i * .8, `--ry:${20 + i * 67 % 200}px;`))
    ],
    'sleep': [
      () => night() + kid(150, 412, 1.95, { eyes: 'shut', mouth: 'yawn', r: 'up', head: 'sway', ht: 5 }) + rep(4, i => star(40 + i * 60, 34 + i % 2 * 24, .8)),
      () => r(0, 0, 400, 300, '#2c2a63') + rep(7, i => star(24 + i * 58, 24 + i * 47 % 60, .8)) + brain(130, 150, 1.8, l('M-20 2Q-14 8 -8 2M8 2Q14 8 20 2', INK, 3) + l('M-6 12Q0 17 6 12', INK, 3)) + rep(3, j => r(270, 84 + j * 62, 110, 8, '#a8653a', 3)) + r(266, 60, 8, 180, '#8a5030') + r(376, 60, 8, 180, '#8a5030') + [['#ff5a4d', 290, 72], ['#ffc83d', 326, 72], ['#5fae3a', 354, 134], ['#1c8fd6', 296, 134], ['#ff8fa3', 330, 196]].map(([f, x, y], i) => m('store', r(x - 13, y - 14, 26, 26, f, 4) + star(x, y, .7), 5, i * .5, `--x:${200 - x}px;--y:${130 - y}px;`)).join(''),
      () => night() + r(34, 40, 34, 230, '#ffc83d', 4) + rep(11, i => l(`M34 ${54 + i * 20}h${i % 2 ? 12 : 20}`, '#7a4d10', 3)) + m('growup', kid(158, 270, 1.2, { eyes: 'shut', mouth: 'smile' }), 5, 0, 'transform-box:view-box;transform-origin:158px 270px;') + rep(4, i => m('rise', star(110 + i * 34, 230, 1.1), 3, i * .7)) + zzz(222, 90),
      () => bed({ eyes: 'shut', mouth: 'smile' }) + zzz(174, 116) + at(224, 168, c(0, 0, 17, '#a8754a') + c(-13, -13, 7, '#a8754a') + c(13, -13, 7, '#a8754a') + e(0, 5, 8, 6, '#e8c98a') + c(-5, -3, 2, INK) + c(5, -3, 2, INK) + c(0, 3, 2, INK))
    ],
    'vegetables': [
      () => room('#ffd873', '#e59a4c') + kid(130, 412, 1.8, { mouth: 'big', eyes: 'glad' }) + r(214, 220, 186, 14, '#a8653a', 4) + m('bob', veg.carrot(254, 176, 1.1, 10), 2) + m('bob', veg.broccoli(308, 178, 1.15), 2, .6) + m('bob', veg.pepper(362, 184), 2, 1.2),
      () => r(0, 0, 400, 300, '#1fa3a3') + kid(200, 404, 1.8, { eyes: 'open', mouth: 'smile' }) + m('bob', veg.carrot(58, 74, 1.2, 20), 2.4) + m('march', l('M88 92L158 142', '#ff8a2a', 6, 'stroke-dasharray="4 14"'), 1) + m('bob', veg.broccoli(60, 210, 1.2), 2.4, .8) + m('march', l('M94 214L156 262', '#9be07a', 6, 'stroke-dasharray="4 14"'), 1) + m('bob', veg.pepper(346, 120), 2.4, 1.5) + m('march', l('M322 146L262 240', '#ff8a7a', 6, 'stroke-dasharray="4 14"'), 1) + label(60, 132, 'eyes') + label(62, 272, 'bloodl') + label(344, 178, 'skinl'),
      () => r(0, 0, 400, 300, '#ffe9d9') + r(-10, 78, 420, 150, '#d9606e') + r(-10, 96, 420, 114, '#ffb1ba') + rep(6, i => c(240 + i * 28 % 130, 128 + i * 31 % 66, 9 + i % 3 * 3, '#a8754a')) + m('sweep', at(120, 150, l('M-46 -70L10 20', '#a8653a', 10) + p('M-6 10L24 4L52 50Q24 66 0 58Z', '#6cc04a') + l('M10 18L16 54M20 14L34 50', '#3f8f35', 3) + c(4, -2, 0, '#fff')), 1.8) + label(100, 40, 'fibre') + rep(3, i => veg.pea(60 + i * 40, 190)),
      () => r(0, 0, 400, 300, '#ff9a52') + kid(200, 414, 1.95, { eyes: 'open', brow: 'up', mouth: 'o', cls: 'bob', ct: 2 }) + m('bite', at(286, 168, r(-4, -2, 80, 9, '#cfd9dd', 4) + l('M-20 -8H-2M-20 2H-2M-20 12H-2', '#cfd9dd', 5) + r(-4, -10, 8, 24, '#cfd9dd', 4) + veg.broccoli(-26, -6, .75)), 3.6)
    ],
    'sunscreen': [
      () => r(0, 0, 400, 300, '#7fd4f2') + sun(200, 92, 1.5) + p('M0 214Q100 200 200 212T400 208V300H0Z', '#1fa3c4') + p('M0 246Q120 226 240 246T400 240V300H0Z', '#f3d38a') + rep(6, i => m('ray', l('M0 0q6 8 0 16t0 16t0 16', '#7a4fd0', 5), 2, i * .3, `--x:${50 + i * 60}px;`)) + at(70, 264, p('M-30 4A30 26 0 0 1 30 4Z', '#ff5a4d') + p('M-10 4Q-8 -18 0 -22Q8 -18 10 4Z', '#fff')),
      () => slice() + sun(56, 40, .7) + rep(5, i => m('raydown', l('M0 0q6 8 0 16t0 16t0 16', '#7a4fd0', 6), 1.8, i * .36, `--x:${110 + i * 56}px;`)) + m('glow', p('M0 118Q100 110 200 118T400 116V156Q300 152 200 154T0 154Z', '#f0483e', 'opacity=".75"'), 2.4),
      () => slice() + sun(56, 40, .7) + p('M0 118Q100 110 200 118T400 116V104Q300 96 200 104T0 104Z', '#fff') + label(200, 180, 'cream', 200, 112, true) + tap(128, 66, m('wob', l('M0 -22q6 7 0 15t0 15t0 15', '#7a4fd0', 7), 1.4)) + tap(196, 48, m('wob', l('M0 -22q6 7 0 15t0 15t0 15', '#7a4fd0', 7), 1.4, .4)) + tap(262, 68, m('wob', l('M0 -22q6 7 0 15t0 15t0 15', '#7a4fd0', 7), 1.4, .8)) + tap(332, 48, m('wob', l('M0 -22q6 7 0 15t0 15t0 15', '#7a4fd0', 7), 1.4, 1.1)),
      () => r(0, 0, 400, 300, '#7fd4f2') + sun(350, 50, .7) + p('M0 236Q120 216 240 236T400 230V300H0Z', '#f3d38a') + r(236, 90, 8, 190, '#fff') + p('M100 116Q130 34 240 32Q350 34 380 116Q340 98 308 116Q274 98 240 116Q206 98 172 116Q136 98 100 116Z', '#ff5a4d') + p('M172 116Q186 44 240 32Q294 44 308 116Q274 98 240 116Q206 98 172 116Z', '#fff') + kid(150, 284, 1.1, { eyes: 'glad', mouth: 'big', r: 'up', anim: { r: 'wave' }, hat: p('M-40 -160Q-40 -202 0 -202Q40 -202 40 -160Z', '#ffc83d') + e(0, -162, 62, 11, '#f0ae1a'), face: l('M-30 -128h12M18 -128h12', '#fff', 5) }) + at(330, 250, r(-20, -46, 40, 62, '#ffc83d', 8) + r(-10, -60, 20, 16, '#fff', 4) + `<text y="-8" text-anchor="middle" class="num" style="font-size:20px">30</text>`)
    ],
    'injection': [
      () => room('#a6e3e0', '#4d9fa6') + r(26, 30, 74, 60, '#fff', 6) + l('M63 44v32M47 60h32', '#e8372c', 9) + doctor(290, 280, 1.2) + kid(150, 280, 1.2, { eyes: 'open', brow: 'up', mouth: 'smile' }) + m('jab', at(208, 172, r(0, -6, 38, 12, '#dff4fb', 3, 'stroke="#8ec9de" stroke-width="2"') + r(4, -4, 18, 8, '#5cc0ea', 2) + l('M-14 0H0', '#8fa9b3', 2.5) + l('M38 0H52M52 -7V7', '#8fa9b3', 4)), 3),
      () => r(0, 0, 400, 300, '#c9544a') + r(196, 34, 180, 150, '#12343b', 8) + r(196, 34, 180, 150, 'none', 8, 'stroke="#c97f4a" stroke-width="9"') + at(286, 108, virus(0, 0, 2, '#b7a4e8')) + label(286, 212, 'practice') + guard(120, 126, 1.5, 'smile') + m('nudge', l('M160 122L214 112', '#e8c98a', 6), 1.6) + guard(66, 246, 1, 'o', .7) + guard(166, 254, 1, 'smile', 1.2) + guard(330, 262, .95, 'o', .3),
      () => inside() + guard(52, 150, 1.4, 'smile') + guard(352, 160, 1.4, 'smile', .7) + rep(4, i => m('bob', l(`M${100 + i * 62} 238v-16m0 0l-9 -11m9 11l9 -11`, '#ffe066', 6), 1.6, i * .3)) + tap(124, 104, virus(0, 0, 1.2)) + tap(202, 168, virus(0, 0, 1.3)) + tap(280, 108, virus(0, 0, 1.15)) + tap(202, 84, virus(0, 0, 1)),
      () => room('#ffd873', '#e59a4c') + kid(180, 412, 1.95, { eyes: 'glad', mouth: 'big', r: 'up', anim: { r: 'wave' }, over: `<g>${plaster(-31, -76, 78, .55)}</g>` }) + heart(336, 78, 1.8) + at(66, 80, m('bob', p('M0 -30L9 -9L32 -7L14 8L20 30L0 18L-20 30L-14 8L-32 -7L-9 -9Z', '#ff5a4d'), 2)) + rep(4, i => m('rise', star(300 + i * 24, 220, 1.4), 3, i * .7))
    ]
  };

  const svg = (inner, cls = '', name = '') => `<svg viewBox="0 0 400 300" class="${cls}" ${name ? `role="group" aria-label="${name}"` : 'aria-hidden="true"'} preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  window.SCENES = {
    draw: (id, i, name) => svg(T[id][i](), '', name),
    thumb: id => svg(T[id][id === 'sneeze' ? 1 : 0](), 'still'),
    // the big child on the start page: every topic with a "spot" gets a dot and a line to its button
    spots: [['hair', -18, -186], ['eyes', -17, -146], ['ear', -43, -138], ['mouth', -6, -117], ['shoulder', -25, -97], ['upperarm', -33, -82], ['hand', -38, -54], ['shin', -14, -22]].map(a => [...a, 0])
      .concat([['forehead', 22, -166], ['nails', 55, -143], ['nose', 4, -130], ['arm', 49, -112], ['armpit', 26, -86], ['tummy', 6, -72], ['knee', 14, -42]].map(a => [...a, 1])),
    hero: () => {
      const S = window.SCENES.spots, n = [S.filter(a => !a[3]).length, S.filter(a => a[3]).length], k = 2.35, i = [0, 0];
      return `<svg viewBox="0 0 440 540" aria-hidden="true">${e(220, 506, 130, 15, '#000', 'opacity=".14"')}${kid(220, 504, k, { mouth: 'big', eyes: 'open', r: 'up' })}`
        + S.map(([, x, y, side]) => { const ly = (i[side]++ + .5) * 540 / n[side], X = 220 + x * k, Y = 504 + y * k; return l(`M${side ? 372 : 68} ${ly}L${X} ${Y}`, '#fff', 5) + l(`M${side ? 372 : 68} ${ly}L${X} ${Y}`, '#12343b', 2) + c(X, Y, 8, '#ff5a4d', 'stroke="#fff" stroke-width="3"'); }).join('') + '</svg>';
    },
    face: which => { const old = window.CHILD; window.CHILD = which; const s = `<svg viewBox="0 0 200 130" aria-hidden="true">${kid(100, 214, 1.02, { mouth: 'big', cls: '', legs: 'none' })}</svg>`; window.CHILD = old; return s; },
    count: id => T[id].length
  };
})();
