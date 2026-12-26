(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const raiz = document.documentElement, T = $('#tela'), P = $('#pessoa'), ln = $('#linha'), topo = $('#topo');
const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
const pc = () => innerWidth >= 900;

/* ---------- abertura: cenario, pessoa e texto presos um ao outro ---------- */
function curva(svg, volta, alto) { const w = svg.clientWidth, h = svg.clientHeight; if (w) svg.firstElementChild.setAttribute('d', `M3 ${h - 6}H${w - volta - 4}Q${w - 4} ${h - 6} ${w - 4} ${h - 6 - volta}V${h - alto}`); }
function mede() {
  const W = T.clientWidth, A = T.clientHeight, s = T.style, larg = W >= 600 && W / A >= 1.12, curto = !larg && A < 640, px = (k, v) => s.setProperty(k, v + 'px');
  T.classList.toggle('lado', larg); T.classList.toggle('pilha', !larg);
  const tt = $('.txt').offsetTop, Q = $('#quadro'); px('--n0', tt - (curto ? 74 : 150)); px('--n1', tt - (curto ? 12 : 34)); px('--n2', tt + 30);
  if (larg || W >= 480) {
    // o simbolo comeca depois do texto; o rosto termina antes da nevoa
    const o = document.createRange(); o.selectNodeContents($('h1')); const fim = Math.max(...[...o.getClientRects()].map(r => r.right)) + 22;
    const e = larg ? Math.min(Math.max(W / 1440, A / 900), Math.max((W - fim) / 772, .3)) : Math.max(W / 1440 * 1.02, Math.min(Math.max(W / 960 * .98, (tt + 150) / 900), (tt - 112) / 413)), qw = 1440 * e, qh = 900 * e, solto = larg && (qh < A - 1 || qw < W - 1);
    px('--qw', qw); px('--qh', qh); s.setProperty('--qx', larg ? `${W / 2 - qw}px` : `${-Math.min(960 * e, qw - W / 2)}px`); Q.style.top = larg ? Math.max(0, A - qh) + 'px' : ''; Q.classList.toggle('solto', solto);
    px('--ph', 690 * e); px('--pt', 251 * e); px('--gx', 1130 * e); px('--gy', 760 * e); px('--pl', 732 * e);
  } else {
    const e = Math.max(W / 390, Math.min(A / 844, (tt + 200) / 760)); px('--qw', 390 * e); px('--qh', 844 * e); s.setProperty('--qx', '-50%'); Q.style.top = curto ? (W < 350 ? '-6px' : '-30px') : ''; Q.classList.remove('solto');
    px('--ph', 620 * e); px('--pt', 177 * e); px('--pl', 5 * e);
  }
  const w = ln.clientWidth, h = ln.clientHeight; ln.firstElementChild.setAttribute('d', `M3 ${h - 6}H${w - 26}C${w - 8} ${h - 6} ${w - 4} ${h - 16} ${w - 4} ${h - 30}V${h - 46}`);
  curva($('.busca svg'), 22, 46); curva($('#envia svg'), 26, 56);
}

/* ---------- o tubo do logo: um caminho por sessao, a saida de uma e a entrada da outra ---------- */
const tubos = $$('section[data-de]').map(s => {
  const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('class', 'tubo'); v.setAttribute('aria-hidden', 'true');
  v.innerHTML = '<path class="a"/><path class="b"/><path class="c"/>'; s.prepend(v); return { s, v, ps: [...v.children], n: 1 };
});
function lados() { const W = raiz.clientWidth; return pc() ? { m: W * .71, e: Math.max(46, (W - 1180) / 2 - 74), d: W - Math.max(46, (W - 1180) / 2 - 74) } : { m: W / 2, e: 11, d: W - 11 }; }
function traca() {
  const L = lados(), g = pc() ? 18 : 10;
  tubos.forEach(t => {
    const W = t.s.clientWidth, H = t.s.offsetHeight, ds = t.s.dataset, de = L[pc() && ds.dePc || ds.de], ate = pc() && ds.atePc || ds.ate; let d;
    const vira = (x0, y, x1) => { const r = Math.min(pc() ? 46 : 24, Math.abs(x1 - x0) / 2), m = Math.sign(x1 - x0); return `V${y - r}Q${x0} ${y} ${x0 + m * r} ${y}H${x1 - m * r}Q${x1} ${y} ${x1} ${y + r}`; };
    if (ate === 'fim') { const f = $('#fachada').getBoundingClientRect(), b = t.s.getBoundingClientRect(); const cb = $('.conta').getBoundingClientRect().bottom - b.top, yf = pc() ? Math.max(cb, f.bottom - b.top) + 56 : f.top - b.top - 20, xf = pc() ? f.left - b.left + f.width * .5 : W * .62, r = pc() ? 46 : 0; d = pc() ? `M${de} -1V${yf - r}Q${de} ${yf} ${de + r} ${yf}H${xf - 26}Q${xf} ${yf} ${xf} ${yf - 26}V${f.bottom - b.top - 30}` : `M${de} -1V${f.bottom - b.top - 60}`; }
    else if (t.s.id === 'preparo' && pc()) { const p = $('.passos'), y = p.offsetTop + 4 + g / 2 - 2; d = `M${L.e} -1V${y - 46}Q${L.e} ${y} ${L.e + 46} ${y}H${L.d - 46}Q${L.d} ${y} ${L.d} ${y + 46}V${H + 1}`; $$('.parada').forEach(e => e.style.setProperty('--no', '0px')); }
    else if (de === L[ate]) d = `M${de} -1V${H + 1}`;
    else { const y = t.s.dataset.vira ? +t.s.dataset.vira : pc() ? 96 : 52; d = `M${de} -1${vira(de, t.s.classList.contains('frase') ? H - (pc() ? -20 : -34) - 0 : y, L[ate])}V${H + 1}`; if (t.s.classList.contains('frase')) d = `M${de} -1${vira(de, H - (pc() ? 92 : 62), L[ate])}V${H + 1}`; }
    t.ps.forEach(p => p.setAttribute('d', d)); t.tam = t.ps[0].getTotalLength(); t.ps.forEach(p => { p.style.strokeDasharray = t.tam + 2; }); poe(t, t.n);
  });
  if (!pc()) { $$('.parada').forEach(e => e.style.setProperty('--no', '-32px')); }
}
function poe(t, n) { t.n = n; const o = (t.tam + 2) * (1 - n); t.ps.forEach(p => p.style.strokeDashoffset = o); }

/* ---------- a mensagem se escreve com o que a pessoa toca ---------- */
const sel = { exame: [], consulta: [], plano: '', duvida: [], turno: '' };
const junta = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
const min = s => /^[A-ZÁÉÍÓÚ]{2}|^pH/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const envia = $('#envia'), conta = $('#pedidos');
function escreve() {
  const it = [...sel.exame.map(min), ...sel.consulta.map(c => 'consulta de ' + min(c))], M = x => `<mark>${x}</mark>`;
  const plano = p => !p ? '' : p === 'Particular' ? ', particular' : /^Cart/.test(p) ? `, com o ${p}` : `, pelo plano ${p}`;
  const monta = f => {
    let t = 'Olá, quero agendar ' + (it.length ? junta(it.map(f)) : 'um atendimento');
    if (sel.plano) t += plano(sel.plano).replace(sel.plano === 'Particular' ? 'particular' : sel.plano, f(sel.plano === 'Particular' ? 'particular' : sel.plano));
    if (sel.turno) t += ', ' + f(sel.turno); t += '.';
    if (sel.duvida.length) t += ' ' + (sel.duvida.length > 1 ? 'Minhas dúvidas: ' : 'Minha dúvida: ') + sel.duvida.map(f).join(' ');
    return t;
  };
  $('#carta').innerHTML = '“' + monta(M) + '”';
  envia.href = 'https://wa.me/5527998983888?text=' + encodeURIComponent(monta(x => x));
  const n = sel.exame.length + sel.consulta.length + (sel.plano ? 1 : 0) + sel.duvida.length + (sel.turno ? 1 : 0);
  $('#limpa').hidden = !n; conta.classList.toggle('tem', !!n); $('span', conta).textContent = pc() ? `Sua mensagem, ${n}` : `Pedido ${n}`; conta.setAttribute('aria-label', `Ver a sua mensagem, com ${n} ${n === 1 ? 'escolha' : 'escolhas'}`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-tipo]'); if (!b) return;
  const { tipo, nome } = b.dataset, on = b.getAttribute('aria-pressed') !== 'true';
  if (tipo === 'plano' || tipo === 'turno') { $$(`[data-tipo=${tipo}]`).forEach(x => x.setAttribute('aria-pressed', 'false')); sel[tipo] = on ? nome : ''; }
  else sel[tipo] = on ? [...sel[tipo], nome] : sel[tipo].filter(x => x !== nome);
  $$(`[data-tipo=${tipo}]`).forEach(x => { if (x.dataset.nome === nome) x.setAttribute('aria-pressed', on); });
  if (tipo === 'plano') $('#resp').innerHTML = on ? `<b>${nome} entrou na mensagem.</b>${nome === 'Particular' ? 'A equipe passa o valor no agendamento.' : 'A equipe confere a cobertura antes de marcar.'}` : 'Toque no seu para ele entrar na mensagem.';
  escreve();
});
$('#limpa').addEventListener('click', () => { Object.assign(sel, { exame: [], consulta: [], plano: '', duvida: [], turno: '' }); $$('[data-tipo][aria-pressed=true]').forEach(b => b.setAttribute('aria-pressed', 'false')); $('#resp').textContent = 'Toque no seu para ele entrar na mensagem.'; escreve(); });
escreve();

/* ---------- exames: grupos e busca que perdoa erro de escrita ---------- */
const grupos = $$('.grupo'); let refaz = 0;
const mudou = () => { clearTimeout(refaz); refaz = setTimeout(() => { traca(); window.ScrollTrigger && ScrollTrigger.refresh(); }, 600); };
const abreG = (g, v) => { g.classList.toggle('aberto', v); $('h3 button', g).setAttribute('aria-expanded', v); };
grupos.forEach(g => $('h3 button', g).addEventListener('click', () => { abreG(g, !g.classList.contains('aberto')); mudou(); }));
const limpo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').trim();
const som = s => limpo(s).replace(/ph(?!m)/g, 'f').replace(/y/g, 'i').replace(/[sc]h/g, 'x').replace(/ss|c(?=[ei])|z/g, 's').replace(/[kq]u?/g, 'c').replace(/h/g, '').replace(/(.)\1/g, '$1');
function dist(a, b) { let l = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = i - 1; l[0] = i; for (let j = 1; j <= b.length; j++) { const q = l[j]; l[j] = Math.min(l[j] + 1, l[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = q; } } return l[b.length]; }
const itens = $$('.dobra li').map(li => ({ li, w: som($('.item', li).dataset.nome + ' ' + li.dataset.k).split(' ').filter(Boolean), t: som($('.item', li).dataset.nome) }));
const bate = (q, i, solto) => i.t.includes(q) || i.w.some(w => w.startsWith(q) || (solto && q.length > 3 && (() => { const n = q.length > 7 ? 2 : 1; return dist(q, w.slice(0, q.length)) <= n || dist(q, w) <= n; })()));
$('#busca').addEventListener('input', e => {
  const qs = som(e.target.value).split(' ').filter(x => x.length > 1 && !['de', 'da', 'do', 'exame', 'para', 'com', 'eu', 'um'].includes(x)); let n = 0;
  const solto = !itens.some(i => qs.every(q => bate(q, i)));
  itens.forEach(i => { i.li.hidden = qs.length ? !qs.every(q => bate(q, i, solto)) : false; });
  grupos.forEach((g, k) => { const v = $$('li:not([hidden])', g).length; n += v; g.hidden = qs.length > 0 && !v; abreG(g, qs.length ? v > 0 : k === 1); });
  $('#nada').classList.toggle('v', qs.length > 0 && !n); mudou();
});

/* ---------- menu, tema e topo ---------- */
const folha = $('#folha'), abre = $('#abre'); let lenis = null;
function menu(v) { folha.classList.toggle('aberta', v); abre.setAttribute('aria-expanded', v); $('main').inert = v; topo.inert = v; if (lenis) v ? lenis.stop() : lenis.start(); else raiz.style.overflow = v ? 'hidden' : ''; (v ? $('#fecha') : abre).focus({ preventScroll: true }); }
abre.addEventListener('click', () => menu(true)); $('#fecha').addEventListener('click', () => menu(false));
$$('a[href^="#"]', folha).forEach(a => a.addEventListener('click', () => menu(false), true));
addEventListener('keydown', e => { if (e.key === 'Escape' && folha.classList.contains('aberta')) menu(false); });
const tema = $('#tema'), furo = $('#tema .furo');
const pintaTema = () => { const e = raiz.dataset.tema === 'escuro'; tema.setAttribute('aria-label', e ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'); $('meta[name=theme-color]').content = e ? '#0b1a31' : '#f5ede4'; furo.setAttribute('cx', e ? 16.5 : 30); furo.setAttribute('cy', e ? 10 : -4); $('#tema circle:not(.furo)').setAttribute('r', e ? 8.5 : 5); };
tema.addEventListener('click', () => { raiz.classList.remove('abrindo'); raiz.dataset.tema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro'; pintaTema(); try { localStorage.setItem('tema', raiz.dataset.tema); } catch (e) {} });
pintaTema();
let ult = 0; addEventListener('scroll', () => { const y = scrollY; topo.classList.toggle('solto', y > innerHeight * .82); if (Math.abs(y - ult) > 7) { topo.classList.toggle('some', y > ult && y > innerHeight * .5); ult = y; } }, { passive: true });

let lg = 0; addEventListener('resize', () => { mede(); if (innerWidth !== lg) { lg = innerWidth; traca(); escreve(); } });
mede(); traca(); lg = innerWidth; document.fonts && document.fonts.ready.then(() => { mede(); traca(); });
addEventListener('load', () => { mede(); traca(); window.ScrollTrigger && ScrollTrigger.refresh(); });
if (parado) return;

/* ---------- movimento ---------- */
gsap.registerPlugin(ScrollTrigger);
lenis = window.__lenis = new Lenis({ lerp: .11, anchors: true }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);

// 1. o simbolo abre as asas (render em 3D, 12 quadros) e ela aparece
const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
gsap.set('#linha path', { strokeDashoffset: 1 });
// a abertura espera a tela de carregamento sair
const vez = window.__carga || Promise.resolve(), textos = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
vez.then(() => textos.play());
textos.from('h1', { autoAlpha: 0, y: 22, duration: 1 }, .1).from('.txt .sub', { autoAlpha: 0, y: 16, duration: .8 }, .35).from('.agenda', { autoAlpha: 0, duration: .5 }, .55).to('#linha path', { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, .6);
if (raiz.classList.contains('abrindo')) {
  const cv = $('#asas'), g = cv.getContext('2d'), cel = innerWidth < 480, N = 12, im = [], o = { i: 0 };
  [cv.width, cv.height] = cel ? [585, 1266] : [1200, 750];
  const pinta = () => { const a = Math.min(N - 1, Math.floor(o.i)), f = o.i - a; g.globalAlpha = 1; g.drawImage(im[a], 0, 0); if (f > .02 && im[a + 1]) { g.globalAlpha = f; g.drawImage(im[a + 1], 0, 0); } };
  const carrega = k => new Promise((r, x) => { const i = new Image(); i.onload = () => { im[k] = i; if (!k) pinta(); r(); }; i.onerror = x; i.src = (window.__q || (k => `assets/q/${cel ? 'c' : 'p'}${String(k).padStart(2, '0')}.webp`))(k); });
  const pronto = () => { raiz.classList.remove('abrindo'); gsap.set([P, '.quem'], { clearProps: 'opacity,visibility,transform' }); };
  tl.to(o, { i: N - 1, duration: 1.9, ease: 'power2.inOut', onUpdate: pinta }, 0).fromTo(P, { autoAlpha: 0, x: 26 }, { autoAlpha: 1, x: 0, duration: 1.1 }, .95).fromTo('.quem', { autoAlpha: 0 }, { autoAlpha: 1, duration: .7 }, 1.5)
    .to('.cena:not(.e)', { opacity: 1, duration: .01 }, 1.92).to(cv, { opacity: 0, duration: .5, ease: 'none' }, 1.95).call(pronto);
  let limite = 0; vez.then(() => { limite = setTimeout(() => { if (!tl.isActive()) { pronto(); tl.kill(); } }, 4500); });
  carrega(0).then(() => Promise.all([...Array(N - 1).keys()].map(k => carrega(k + 1)))).then(() => vez).then(() => { if (raiz.classList.contains('abrindo')) { clearTimeout(limite); tl.play(); } }).catch(() => { clearTimeout(limite); pronto(); });
}
const fx = gsap.quickTo(P, 'x', { duration: 1, ease: 'power3' });
T.addEventListener('pointermove', e => { if (raiz.classList.contains('abrindo') || e.pointerType !== 'mouse') return; fx((e.clientX / T.clientWidth - .5) * -10); });
gsap.timeline({ scrollTrigger: { trigger: T, start: 'top top', end: 'bottom top', scrub: true }, defaults: { ease: 'none' } }).to('#quadro', { yPercent: 16 }, 0).to('.txt', { y: () => -innerHeight * .08 }, 0);

// 2. o tubo corre com a rolagem
tubos.forEach((t, i) => { poe(t, 0); ScrollTrigger.create({ trigger: t.s, start: i ? 'top 66%' : 'top 96%', end: () => i === tubos.length - 1 ? 'bottom bottom' : 'bottom 66%', scrub: true, onUpdate: s => poe(t, s.progress), onRefresh: s => poe(t, s.progress) }); });

// 3. a frase acende, as fotos tem profundidade, as paradas acendem
gsap.to('.frase .p', { opacity: 1, ease: 'none', stagger: .5, duration: 1, scrollTrigger: { trigger: '.frase p', start: 'top 82%', end: 'bottom 50%', scrub: true } });
$$('.fotos figure,.fachada').forEach(f => { gsap.fromTo(f, { '--py': '-4%' }, { '--py': '4%', ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }); gsap.fromTo($('.img', f), { clipPath: 'inset(16% 9% 16% 9% round 60px)' }, { clipPath: () => `inset(0% 0% 0% 0% round ${getComputedStyle($('.img', f)).borderRadius})`, ease: 'none', scrollTrigger: { trigger: f, start: 'top 98%', end: 'top 46%', scrub: true } }); });
addEventListener('roteiro', () => { traca(); ScrollTrigger.refresh(); });
$$('.rio .fala').forEach((b, i) => gsap.from(b, { opacity: 0, y: 26, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%' } }));
$$('h2').forEach(h => gsap.from(h, { opacity: 0, y: 30, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
$$('.busca path,#envia path').forEach(p => { p.setAttribute('pathLength', 1); p.style.strokeDasharray = 1; gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('svg'), start: 'top 86%' } }); });
})();
