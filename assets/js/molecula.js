/*
  Logo animada da página inicial.
  Os nove átomos e os três anéis têm as posições exatas da logo (medidas em logo.jpg, 447 px).
  Eles chegam soltos, ligam-se e formam a logo; depois crescem até virar as moléculas gigantes, e voltam.
*/
(function () {
  const canvas = document.querySelector('[data-molecula]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const palco = canvas.parentElement;
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CLARO = [237, 239, 243], CIANO = [25, 196, 232], CORAL = [255, 90, 79];
  const LOGO_ESQ = [4, 176, 230], LOGO_DIR = [2, 212, 228], LOGO_ANEL = [40, 226, 214];
  const CORES = [CLARO, CORAL, CIANO];
  const DISCO = 'rgb(54, 16, 84)';

  // Na logo: x, y (raio do disco = 1). No estado gigante: x, y, raio em um banner de 1440 x 650 e, no celular, de 390 x 844.
  const u = (v) => (v - 223.5) / 223.5;
  const atomo = (g, x, y, largo, alto) => ({ g, l: [u(x), u(y), 36 / 223.5], largo, alto });
  const atomos = [
    atomo(0, 130, 121, [430, 250, 62], [70, 245, 40]), atomo(0, 235, 85, [585, 172, 80], [172, 206, 50]), atomo(0, 261, 180, [715, 302, 66], [196, 322, 40]),
    atomo(1, 175, 221, [800, 440, 56], [104, 408, 36]), atomo(1, 97, 281, [720, 545, 46], [42, 474, 30]), atomo(1, 170, 364, [880, 600, 84], [138, 556, 50]),
    atomo(2, 245, 282, [1180, 400, 68], [272, 452, 40]), atomo(2, 338, 311, [1355, 470, 90], [352, 520, 50]), atomo(2, 364, 203, [1325, 205, 104], [332, 342, 62])
  ];
  const ligacoes = [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8]];
  const anel = (x, y, largo, alto) => ({ anel: true, l: [u(x), u(y), 22 / 223.5], largo, alto });
  const aneis = [anel(322, 118, [975, 215, 34], [258, 212, 15]), anel(84, 205, [190, 330, 34], [30, 350, 18]), anel(276, 370, [1080, 580, 28], [246, 572, 16])];
  const todos = atomos.concat(aneis);

  let L = 0, A = 0, cx = 0, cy = 0, R = 1;
  let relogio = 0, disco = 0, vDisco = 0, fase = 0;
  let ponteiro = null, rodando = false, visivel = true, anterior = 0;
  const DUR_LOGO = 6.5, DUR_GIGANTE = 7.5;


  // A logo cabe inteira no espaço livre do banner; as moléculas gigantes ocupam o banner todo.
  const quadroLogo = {}, quadroGigante = {};
  const LARGO = { x: 720, y: 325 }, ALTO = { x: 195, y: 405, h: 570 };
  function medir() {
    const c = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    L = c.width; A = c.height;
    canvas.width = Math.round(L * dpr); canvas.height = Math.round(A * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const largo = matchMedia('(min-width: 1001px)').matches;
    if (largo) {
      const topo = document.querySelector('.topo').offsetHeight;
      const r = Math.min(L * .262, (A - topo) / 2 - 24);
      Object.assign(quadroLogo, { R: r, cx: L - document.querySelector('.abertura h1').offsetLeft - r, cy: topo + (A - topo) / 2 - 8 });
    } else {
      const cima = document.querySelector('.topo').offsetHeight, baixo = document.querySelector('.abertura h1').getBoundingClientRect().top - c.top;
      const r = Math.min(L * .43, (baixo - cima) / 2 - 14);
      Object.assign(quadroLogo, { R: r, cx: L / 2, cy: (cima + baixo) / 2, s: Math.min(L / 390, (baixo - cima) / ALTO.h) });
    }
    // No computador as moléculas acompanham a largura e a altura do banner; no celular ficam entre o nome e o título
    const G = Object.assign(quadroGigante, { R: A * .42, cx: L / 2, cy: largo ? A / 2 : quadroLogo.cy });
    const ex = largo ? L / 1440 : quadroLogo.s, ey = largo ? A / 650 : quadroLogo.s, o = largo ? LARGO : ALTO, s = Math.min(ex, ey);
    // Cada molécula muda de lugar com o banner, mas mantém a própria forma
    const forma = (p) => largo ? p.largo : p.alto;
    todos.forEach((p) => {
      const grupo = p.anel ? [p] : atomos.filter((q) => q.g === p.g), centro = (k) => grupo.reduce((soma, q) => soma + forma(q)[k], 0) / grupo.length;
      const [x, y, r] = forma(p), mx = centro(0), my = centro(1);
      p.e = [((mx - o.x) * ex + (x - mx) * s) / G.R, ((my - o.y) * ey + (y - my) * s) / G.R, r * s / G.R];
    });
    enquadrar();
  }
  function enquadrar() {
    const m = (k) => quadroLogo[k] + (quadroGigante[k] - quadroLogo[k]) * fase;
    R = m('R'); cx = m('cx'); cy = m('cy');
  }

  const mistura = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgb = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  const suave = (t) => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);

  function passo(dt) {
    relogio += dt;
    const ciclo = relogio % (DUR_LOGO + DUR_GIGANTE);
    const gigante = ciclo > DUR_LOGO;
    const t = gigante ? ciclo - DUR_LOGO : ciclo;

    // Disco da logo: abre depois que os átomos chegam, fecha antes de eles crescerem
    const alvoDisco = gigante ? 0 : (t > .35 ? 1 : 0);
    vDisco += ((alvoDisco - disco) * 60 - vDisco * 14) * dt;
    disco = Math.max(0, disco + vDisco * dt);
    const alvoFase = gigante ? suave((t - .25) / .7) : 1 - suave(t / .6);
    fase = relogio < 1 ? 0 : fase + (alvoFase - fase) * Math.min(1, dt * 10);

    todos.forEach((p, i) => {
      const destino = (gigante && t > .12 + p.atraso) || (!gigante && t < p.atraso && relogio > 1) ? p.e : p.l;
      const amp = destino === p.e ? .028 : .006;
      const dx = destino[0] + Math.sin(relogio * .7 + i * 1.9) * amp;
      const dy = destino[1] + Math.cos(relogio * .6 + i * 2.7) * amp;
      let fx = (dx - p.x) * 34 - p.vx * 8.5, fy = (dy - p.y) * 34 - p.vy * 8.5;
      if (ponteiro) {
        const ox = p.x - ponteiro[0], oy = p.y - ponteiro[1], d = Math.hypot(ox, oy) || .001, alcance = p.r + .34;
        if (d < alcance) { const f = (1 - d / alcance) * 26; fx += ox / d * f; fy += oy / d * f; }
      }
      p.vx += fx * dt; p.vy += fy * dt; p.vr += ((destino[2] - p.r) * 40 - p.vr * 9) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.r = Math.max(.02, p.r + p.vr * dt);
    });
  }

  // Pescoço côncavo entre dois átomos: afina com a distância e some quando a ligação se rompe
  function ligar(a, b) {
    const ax = cx + a.x * R, ay = cy + a.y * R, ar = a.r * R, bx = cx + b.x * R, by = cy + b.y * R, br = b.r * R;
    const d = Math.hypot(bx - ax, by - ay), folga = d - ar - br, menor = Math.min(ar, br);
    const forca = Math.min(1, (1 - folga / (menor * 2.4)) * 1.7);
    if (forca <= 0 || d < 1) return;
    const n = menor * .31 * forca, ux = (bx - ax) / d, uy = (by - ay) / d, T = .66;
    const ponto = (x, y) => [ax + ux * x - uy * y, ay + uy * x + ux * y];
    const meio = ar + folga / 2;
    const lado = (r, dir) => {
      const px = r * Math.cos(T), py = r * Math.sin(T), corre = Math.max(0, (py - n) / Math.cos(T)) * Math.sin(T);
      const base = dir > 0 ? 0 : d;
      const limite = dir > 0 ? meio : d - meio;
      return { p: [base + dir * px, py], c: [base + dir * Math.min(px + corre, Math.max(px, limite)), n] };
    };
    const A1 = lado(ar, 1), B1 = lado(br, -1);
    ctx.beginPath();
    ctx.moveTo(...ponto(...A1.p));
    ctx.quadraticCurveTo(...ponto(...A1.c), ...ponto(meio, n));
    ctx.quadraticCurveTo(...ponto(...B1.c), ...ponto(...B1.p));
    ctx.lineTo(...ponto(B1.p[0], -B1.p[1]));
    ctx.quadraticCurveTo(...ponto(B1.c[0], -n), ...ponto(meio, -n));
    ctx.quadraticCurveTo(...ponto(A1.c[0], -n), ...ponto(A1.p[0], -A1.p[1]));
    ctx.closePath(); ctx.fill();
  }

  function desenhar() {
    enquadrar();
    ctx.clearRect(0, 0, L, A);
    if (disco > .004) { ctx.fillStyle = DISCO; ctx.beginPath(); ctx.arc(cx, cy, disco * R, 0, 7); ctx.fill(); }
    for (let g = 0; g < 3; g++) {
      const cor = ctx.createLinearGradient(cx - R * .72, 0, cx + R * .78, 0);
      cor.addColorStop(0, rgb(mistura(LOGO_ESQ, CORES[g], fase)));
      cor.addColorStop(1, rgb(mistura(LOGO_DIR, CORES[g], fase)));
      ctx.fillStyle = cor;
      ligacoes.forEach(([a, b]) => { if (atomos[a].g === g) ligar(atomos[a], atomos[b]); });
      atomos.forEach((p) => { if (p.g === g) { ctx.beginPath(); ctx.arc(cx + p.x * R, cy + p.y * R, p.r * R, 0, 7); ctx.fill(); } });
    }
    ctx.strokeStyle = rgb(mistura(LOGO_ANEL, CLARO, fase));
    aneis.forEach((p) => {
      ctx.lineWidth = p.r * R * (.2 + .16 * fase);
      ctx.beginPath(); ctx.arc(cx + p.x * R, cy + p.y * R, p.r * R, 0, 7); ctx.stroke();
    });
  }

  function quadro(agora) {
    if (!rodando) return;
    const dt = Math.min(.05, (agora - anterior) / 1000 || 0);
    anterior = agora;
    for (let i = 0; i < 2; i++) passo(dt / 2);
    desenhar();
    requestAnimationFrame(quadro);
  }
  function atualizar() {
    const deve = visivel && !reduzido && !document.hidden;
    if (deve && !rodando) { rodando = true; anterior = performance.now(); requestAnimationFrame(quadro); }
    if (!deve) rodando = false;
  }
  function logoParada() {
    todos.forEach((p) => { [p.x, p.y, p.r] = p.l; p.vx = p.vy = p.vr = 0; });
    disco = 1; fase = 0; relogio = 1.2; desenhar();
  }

  medir();
  // Começam espalhados, para fora do quadro
  todos.forEach((p, i) => {
    const ang = i * 2.4 + .6;
    p.x = Math.cos(ang) * 2.1; p.y = Math.sin(ang) * 1.7; p.r = p.e[2] * .7;
    p.vx = p.vy = p.vr = 0;
    p.atraso = (i % 9) * .05;
  });
  document.fonts.ready.then(() => { medir(); desenhar(); });
  if (reduzido) logoParada();
  new ResizeObserver(() => { medir(); desenhar(); }).observe(palco);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; atualizar(); }).observe(canvas);
  document.addEventListener('visibilitychange', atualizar);
  palco.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const c = canvas.getBoundingClientRect();
    ponteiro = [(e.clientX - c.left - cx) / R, (e.clientY - c.top - cy) / R];
  });
  palco.addEventListener('pointerleave', () => { ponteiro = null; });
  canvas.classList.add('pronta');
  atualizar();
})();
