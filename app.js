/* The app: start page, topic page, quiz, and the settings. Text comes from
   content.*.js and drawings from scenes.js.                                  */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const SKIN = [['#ffdcc2', '#eeb797'], ['#f1c09a', '#d79c72'], ['#cf9566', '#b0774a'], ['#a5673f', '#85502e'], ['#70432c', '#54301e']];
  const HAIR = [['#f2c14e', '#cf9a2b'], ['#c96a2a', '#98491a'], ['#8a5a35', '#65401f'], ['#4a2d1d', '#331d11'], ['#2a2326', '#141013']];
  const SHIRT = ['#1c8fd6', '#ff5a4d', '#2fa36b', '#8a5bd6'];
  const KEY = 'but-why';

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = { lang: (navigator.language || '').startsWith('nl') ? 'nl' : 'en', who: 'girl', skin: 1, hair: 3, shirt: 1, old: false, calm, stars: [] };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* storage is off: start fresh */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* fine without */ } };

  let C, U, topic = null, step = 0, quiz = { i: 0, wrong: [], right: false };
  const find = id => C.topics.find(t => t.id === id);

  function apply() {
    C = window.CONTENT = window.LANGS[S.lang] || window.LANGS.en; U = C.ui;
    window.CHILD = S.who;
    root.lang = S.lang; root.classList.toggle('calm', S.calm);
    const v = { '--skin': SKIN[S.skin][0], '--skin-d': SKIN[S.skin][1], '--hair': HAIR[S.hair][0], '--hair-d': HAIR[S.hair][1], '--shirt': SHIRT[S.shirt] };
    for (const k in v) root.style.setProperty(k, v[k]);
  }

  /* ---------- small pieces ---------- */
  const ICON = {
    left: '<path d="M15 5l-7 7l7 7"/>', right: '<path d="M9 5l7 7l-7 7"/>', sound: '<path d="M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6M19 6q5 6 0 12"/>', stop: '<path d="M7 7h10v10H7z"/>',
    pause: '<path d="M8 6v12M16 6v12"/>', play: '<path d="M8 5l11 7l-11 7z"/>', find: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>', star: '<path class="fill" d="M12 3l2.700 6l6.300.6l-4.800 4.200l1.500 6.200L12 16.700L6.300 20l1.500-6.200L3 9.600L9.300 9z"/>'
  };
  const icon = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const pick = (name, list, cur) => `<fieldset class="dots"><legend>${U[name]}</legend>${list.map((x, i) => `<button type="button" data-set="${name}" data-v="${i}" aria-pressed="${i === cur}" aria-label="${U[name]}, ${U.colour} ${i + 1}" style="background:${Array.isArray(x) ? x[0] : x}"></button>`).join('')}</fieldset>`;
  const levels = () => `<fieldset class="seg"><legend>${U.level}</legend><button type="button" data-old="0" aria-pressed="${!S.old}">${U.young}</button><button type="button" data-old="1" aria-pressed="${S.old}">${U.old}</button></fieldset>`;
  const card = t => `<a class="card" href="#${t.id}"><i class="pic" data-pic="${t.id}"></i><span>${t.q}</span>${S.stars.includes(t.id) ? `<b aria-label="${U.done}">${icon('star')}</b>` : ''}</a>`;

  // a card's picture is drawn when it is almost on screen: there are too many to draw at once
  const near = new IntersectionObserver(all => all.forEach(x => {
    if (!x.isIntersecting) return;
    near.unobserve(x.target); x.target.innerHTML = SCENES.thumb(x.target.dataset.pic);
  }), { rootMargin: '500px' });
  const pictures = () => { near.disconnect(); $$('.pic').forEach(p => near.observe(p)); };

  function frame() {
    $('#top').innerHTML = `<a class="name" href="#start" ${topic ? '' : 'hidden'}>${U.name}</a>
      <span class="stars" aria-label="${S.stars.length} ${U.stars}">${icon('star')}<span>${S.stars.length}/${C.topics.length}</span></span>
      <button type="button" class="round" id="motion" aria-label="${S.calm ? U.play : U.pause}" title="${S.calm ? U.play : U.pause}">${icon(S.calm ? 'play' : 'pause')}</button>
      <div class="seg lang" role="group" aria-label="${U.lang}"><button type="button" data-lang="nl" lang="nl" aria-label="Nederlands" aria-pressed="${S.lang === 'nl'}">NL</button><button type="button" data-lang="en" lang="en" aria-label="English" aria-pressed="${S.lang === 'en'}">EN</button></div>`;
    $('#foot').innerHTML = `<p>${U.note}</p><p>${U.remember}</p>`;
  }

  /* ---------- start page ---------- */
  function home() {
    document.title = U.name;
    const side = n => `<div class="side">${SCENES.spots.filter(s => s[3] === n).map(([k]) => { const t = C.topics.find(t => t.spot === k); return `<a href="#${t.id}" aria-label="${U.parts[k]}: ${t.q}">${U.parts[k]}</a>`; }).join('')}</div>`;
    $('#app').innerHTML = `<section class="hero"><div class="intro"><h1>${U.name}</h1><p>${U.lead}</p>
        <fieldset class="who"><legend>${U.me}</legend>${['girl', 'boy'].map(w => `<button type="button" data-who="${w}" aria-pressed="${S.who === w}">${SCENES.face(w)}<span>${U[w]}</span></button>`).join('')}</fieldset>
        <div class="looks">${pick('skin', SKIN, S.skin)}${pick('hair', HAIR, S.hair)}${pick('shirt', SHIRT, S.shirt)}</div>${levels()}</div>
        <div class="body">${side(0)}${SCENES.hero()}${side(1)}</div></section>
      <section class="list"><h2>${U.all}</h2><label class="find"><span>${U.search}</span><span class="box">${icon('find')}<input id="search" type="search" autocomplete="off" placeholder="${U.hint}"></span></label>
        <div id="hits" aria-live="polite"></div>
        <div id="groups"><nav class="jump" aria-label="${U.jump}">${C.groups.map(g => `<button type="button" data-jump="${g.id}">${g.name}</button>`).join('')}</nav>${C.groups.map(g => `<h3 id="group-${g.id}" tabindex="-1">${g.name}</h3><div class="cards">${C.topics.filter(t => t.group === g.id).map(card).join('')}</div>`).join('')}</div></section>`;
    pictures();
  }
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  function search(q) {
    const words = plain(q).split(/[^a-z0-9']+/).filter(w => w.length > 1), box = $('#hits');
    $('#groups').hidden = words.length > 0;
    if (!words.length) { box.innerHTML = ''; return; }
    const hits = [];
    for (const t of C.topics) {
      const score = (title, rest) => words.reduce((n, w) => n + (plain(title).includes(w) ? 3 : plain(rest).includes(w) ? 1 : -4), 0);
      hits.push([score(t.q + ' ' + t.short, t.steps.flat().join(' ')) + 1, t, t.q, '']);
      t.why.forEach(([a, b], i) => hits.push([score(a, b), t, a, i]));
    }
    const good = hits.filter(h => h[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 8);
    box.innerHTML = good.length ? `<ul>${good.map(([, t, a, i]) => `<li><a href="#${t.id}" data-why="${i}">${a}<small>${t.short}</small></a></li>`).join('')}</ul>` : `<p>${U.none}</p>`;
  }

  /* ---------- topic page ---------- */
  // the eight questions that follow this one in its group
  const others = t => { const g = C.topics.filter(x => x.group === t.group), i = g.indexOf(t); return [...g.slice(i + 1), ...g.slice(0, i)].slice(0, 8); };
  function page(open) {
    const t = topic;
    document.title = t.q;
    $('#app').innerHTML = `<section class="topic"><a class="back" href="#start">${icon('left')}${U.back}</a><h1>${t.q}</h1>
        <div class="show"><div class="stage" id="stage"></div><div class="say"><div id="words" aria-live="polite"></div>
        <div class="go"><button type="button" class="big light" id="prev">${icon('left')}${U.prev}</button><ol class="steps">${t.steps.map((s, i) => `<li><button type="button" data-step="${i}" aria-label="${U.step} ${i + 1} ${U.of} ${t.steps.length}: ${s[0]}"></button></li>`).join('')}</ol><button type="button" class="big" id="next">${U.next}${icon('right')}</button></div></div></div>${levels()}</section>
      <section class="ask"><h2 id="whys">${U.whys}</h2><div>${t.why.map(([q, a], i) => `<details ${open === i ? 'open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
      <section class="quiz" id="quizbox"></section>
      <section class="adult"><h2>${U.adult}</h2><div class="two"><div><h3>${U.tip}</h3><p>${t.adult.tip}</p></div><div><h3>${U.help}</h3><p>${t.adult.help}</p></div></div><p>${U.src}: <a href="${t.adult.src[1]}" target="_blank" rel="noopener">${t.adult.src[0]}</a></p></section>
      <section class="list"><h2>${C.groups.find(g => g.id === t.group).name}</h2><div class="cards">${others(t).map(card).join('')}</div></section>`;
    show(); ask(); pictures();
  }
  function show(quiet) {
    const [title, s, m] = topic.steps[step], n = topic.steps.length;
    hush();
    $('#stage').innerHTML = SCENES.draw(topic.id, step, title);
    $('#words').innerHTML = `<h2>${title}</h2><p>${s}</p>${S.old ? `<p class="more">${m}</p>` : ''}${'speechSynthesis' in window ? `<button type="button" class="big light" id="read">${icon('sound')}<span>${U.read}</span></button>` : ''}`;
    $$('[data-step]').forEach((b, i) => b.toggleAttribute('aria-current', i === step));
    $('#prev').disabled = step === 0;
    $('#next').innerHTML = (step === n - 1 ? U.quiz : U.next) + icon('right');
    const taps = $$('#stage .tap');
    taps.forEach(g => g.setAttribute('aria-label', U.tapname));
    if (taps.length) $('#stage').insertAdjacentHTML('beforeend', `<p class="count" role="status">${U.tapleft} ${taps.length}</p>`);
    if (aloud && !quiet) read();
  }
  function tapped(g) {
    if (g.classList.contains('gone')) return;
    g.classList.add('gone'); g.removeAttribute('tabindex'); g.setAttribute('aria-hidden', 'true');
    const left = $$('#stage .tap:not(.gone)');
    if (left.length) { $('.count').textContent = `${U.tapleft} ${left.length}`; if (document.activeElement === g || document.activeElement === document.body) left[0].focus({ preventScroll: true }); }
    else { $('.count').innerHTML = `${U.tapdone} <button type="button" id="again">${U.again}</button>`; $('.count').classList.add('win'); }
  }
  const go = i => { step = Math.max(0, Math.min(topic.steps.length - 1, i)); show(); };

  /* ---------- quiz ---------- */
  function ask(focus) {
    const all = topic.quiz, box = $('#quizbox');
    if (quiz.i >= all.length) {
      box.innerHTML = `<h2>${U.quiz}</h2><div class="won"><span class="bigstar">${icon('star')}</span><p role="status" tabindex="-1">${S.stars.length === C.topics.length ? U.doneAll : U.done}</p><button type="button" class="big light" id="redo">${U.again}</button></div>`;
    } else {
      const [q, a, why] = all[quiz.i], turn = (topic.id.length + quiz.i) % a.length, order = a.map((_, i) => (i + turn) % a.length);
      box.innerHTML = `<h2>${U.quiz}</h2><p class="n">${U.q} ${quiz.i + 1} ${U.of} ${all.length}</p><h3 tabindex="-1">${q}</h3><div class="ans">${order.map(i => `<button type="button" data-a="${i}" ${quiz.right || quiz.wrong.includes(i) ? 'disabled' : ''} class="${quiz.right && i === 0 ? 'yes' : quiz.wrong.includes(i) ? 'no' : ''}">${a[i]}</button>`).join('')}</div>
        <div class="reply" role="status">${quiz.right ? `<p><b>${U.good}</b> ${why}</p>` : quiz.wrong.length ? `<p>${U.almost}</p>` : ''}</div>${quiz.right ? `<button type="button" class="big" id="more">${U.more}${icon('right')}</button>` : ''}`;
    }
    if (focus) box.querySelector(focus)?.focus({ preventScroll: true });
  }

  /* ---------- reading aloud ---------- */
  // "aloud" stays on from "read aloud" until "stop", so every next picture is read too
  let aloud = false, now = null, wait = 0;
  const readButton = on => { const b = $('#read'); if (b) b.innerHTML = `${icon(on ? 'stop' : 'sound')}<span>${on ? U.stop : U.read}</span>`; };
  function hush() {
    clearTimeout(wait); now = null; readButton(false);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  function read() {
    hush();
    const [a, b, m] = topic.steps[step], u = now = new SpeechSynthesisUtterance([a, b, S.old ? m : ''].join('. '));
    u.lang = S.lang === 'nl' ? 'nl-NL' : 'en-GB'; u.rate = .9;
    const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(S.lang)); if (v) u.voice = v;
    u.onend = u.onerror = () => { if (now === u) { now = null; readButton(false); } };
    readButton(true);
    // Android can lose speech that starts in the same moment as cancel()
    wait = setTimeout(() => speechSynthesis.speak(u), 80);
  }

  /* ---------- wiring ---------- */
  let openWhy = null;
  function route() {
    hush();
    const t = find(location.hash.slice(1));
    topic = t || null; step = 0; quiz = { i: 0, wrong: [], right: false };
    frame();
    if (t) page(openWhy); else home();
    if (openWhy != null && t) $('#whys').scrollIntoView(); else scrollTo(0, 0);
    openWhy = null;
  }
  // redraw in place after a setting changed, keeping the search text and focus
  function redraw(sel) {
    const q = $('#search')?.value, open = $$('.ask details').map(d => d.open);
    apply(); save(); frame();
    if (topic) { topic = find(topic.id); page(); $$('.ask details').forEach((d, i) => { d.open = !!open[i]; }); }
    else { home(); if (q) { $('#search').value = q; search(q); } }
    $(sel)?.focus({ preventScroll: true });
  }
  document.addEventListener('click', ev => {
    const g = ev.target.closest('.tap'); if (g) return tapped(g);
    const a = ev.target.closest('a[data-why]'); if (a) { openWhy = a.dataset.why === '' ? null : +a.dataset.why; return; }
    const b = ev.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.lang) { S.lang = d.lang; redraw(`[data-lang="${d.lang}"]`); }
    else if (d.who) { S.who = d.who; redraw(`[data-who="${d.who}"]`); }
    else if (d.set) { S[d.set] = +d.v; redraw(`[data-set="${d.set}"][data-v="${d.v}"]`); }
    else if (d.old) { S.old = d.old === '1'; redraw(`[data-old="${d.old}"]`); }
    else if (d.jump) { const h = $('#group-' + d.jump); h.scrollIntoView({ behavior: S.calm ? 'auto' : 'smooth' }); h.focus({ preventScroll: true }); }
    else if (b.id === 'motion') { S.calm = !S.calm; apply(); save(); frame(); $('#motion').focus(); }
    else if (d.step) go(+d.step);
    else if (b.id === 'prev') go(step - 1);
    else if (b.id === 'next') { if (step < topic.steps.length - 1) go(step + 1); else $('#quizbox').scrollIntoView({ behavior: S.calm ? 'auto' : 'smooth' }); }
    else if (b.id === 'again') show(true);
    else if (b.id === 'read') { aloud = !now; if (aloud) read(); else hush(); }
    else if (d.a) { if (d.a === '0') quiz.right = true; else quiz.wrong.push(+d.a); ask(quiz.right ? '#more' : '.ans button:not(:disabled)'); }
    else if (b.id === 'more') {
      quiz = { i: quiz.i + 1, wrong: [], right: false };
      if (quiz.i >= topic.quiz.length && !S.stars.includes(topic.id)) { S.stars.push(topic.id); save(); frame(); }
      ask(quiz.i >= topic.quiz.length ? '.won p' : 'h3');
    } else if (b.id === 'redo') { quiz = { i: 0, wrong: [], right: false }; ask('h3'); }
  });
  document.addEventListener('input', ev => { if (ev.target.id === 'search') search(ev.target.value); });
  document.addEventListener('keydown', ev => {
    const g = ev.target.closest?.('.tap');
    if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); tapped(g); }
    else if (topic && !ev.target.matches('input') && ev.key === 'ArrowRight') go(step + 1);
    else if (topic && !ev.target.matches('input') && ev.key === 'ArrowLeft') go(step - 1);
  });
  addEventListener('hashchange', route);
  apply(); route();
}
