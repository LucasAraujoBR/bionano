/* Monta as páginas a partir de assets/js/dados.js */
(function () {
  const D = window.BIONANO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const slug = (s) => semAcento(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const TIPO = { artigo: 'Artigo', tese: 'Tese', dissertacao: 'Dissertação', tcc: 'TCC', patente: 'Patente' };
  const TIPOS = { artigo: 'Artigos', tese: 'Teses', dissertacao: 'Dissertações', tcc: 'TCCs', patente: 'Patentes' };
  const pessoas = new Map(D.pessoas.map((p) => [p.nome, p]));
  const obras = (p) => D.trabalhos.filter((t) => t.autores.includes(p.nome));
  const externo = 'target="_blank" rel="noopener"';
  const seta = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
  const lattes = (p) => p.lattes
    ? `<a class="link-forte" href="http://lattes.cnpq.br/${p.lattes}" ${externo} aria-label="Currículo Lattes de ${esc(p.nome)}">Currículo Lattes ${seta}</a>`
    : '';

  /* ---------- Idioma ---------- */
  $$('.idioma [data-lang]').forEach((a) => {
    if (a.dataset.lang === document.documentElement.dataset.idioma) a.setAttribute('aria-current', 'true');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const u = new URL(location.href); u.searchParams.set('lang', a.dataset.lang);
      try { localStorage.setItem('idioma', a.dataset.lang); } catch (_) {}
      location.replace(u);
    });
  });

  /* ---------- Voltar ao topo ---------- */
  const subir = document.createElement('button');
  subir.type = 'button'; subir.className = 'subir'; subir.inert = true;
  subir.innerHTML = '<span>Voltar ao topo</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4M4.500 9.500 10 4l5.500 5.500"/></svg>';
  document.body.append(subir);
  const mostraSubir = () => { const v = scrollY > innerHeight * .8; subir.classList.toggle('visivel', v); subir.inert = !v; };
  addEventListener('scroll', mostraSubir, { passive: true }); mostraSubir();
  subir.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('.marca').focus({ preventScroll: true });
  });

  /* ---------- Cabeçalho ---------- */
  const topo = $('.topo'), menu = $('#menu'), abrir = $('.topo-abrir');
  const fecharSubs = (menos) => $$('.nav-grupo > button[aria-expanded="true"]').forEach((b) => { if (b !== menos) b.setAttribute('aria-expanded', 'false'); });
  $$('.nav-grupo').forEach((g) => {
    const b = $('button', g);
    const largo = () => matchMedia('(min-width: 1001px) and (hover: hover)').matches;
    let sai;
    b.addEventListener('click', () => { const a = b.getAttribute('aria-expanded') === 'true'; fecharSubs(b); b.setAttribute('aria-expanded', String(!a || (largo() && b.dataset.hover === '1'))); });
    g.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && largo()) { clearTimeout(sai); fecharSubs(b); b.dataset.hover = '1'; b.setAttribute('aria-expanded', 'true'); } });
    g.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && largo()) sai = setTimeout(() => { b.dataset.hover = ''; b.setAttribute('aria-expanded', 'false'); }, 160); });
    g.addEventListener('focusout', (e) => { if (!g.contains(e.relatedTarget)) b.setAttribute('aria-expanded', 'false'); });
  });
  const menuAberto = (v) => {
    topo.classList.toggle('aberto', v); abrir.setAttribute('aria-expanded', String(v));
    $('span', abrir).textContent = v ? 'Fechar' : 'Menu';
    document.documentElement.classList.toggle('travado', v);
    $('main').inert = $('.rodape').inert = v;
  };
  abrir.addEventListener('click', () => menuAberto(!topo.classList.contains('aberto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menuAberto(false); fecharSubs(); } });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const b = $('.nav-grupo > button[aria-expanded="true"]');
    if (b) { fecharSubs(); b.focus(); } else if (topo.classList.contains('aberto')) { menuAberto(false); abrir.focus(); }
  });
  const banner = $('.abertura');
  const rolou = () => {
    topo.classList.toggle('rolou', scrollY > 12);
    if (banner) topo.classList.toggle('no-banner', scrollY < banner.offsetHeight - topo.offsetHeight);
  };
  addEventListener('scroll', rolou, { passive: true }); rolou();
  matchMedia('(min-width: 1001px)').addEventListener('change', () => menuAberto(false));

  /* ---------- Redes sociais no rodapé ---------- */
  const REDES = {
    instagram: ['Instagram', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.2 6.8h.01"/>'],
    linkedin: ['LinkedIn', '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 10.500V17M7.5 7h.01M11.5 17v-6.500M11.5 13.500c0-4 5-4 5 0V17"/>'],
    youtube: ['YouTube', '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>'],
    facebook: ['Facebook', '<path d="M14 21v-8h3l.5-3.500H14V7.500c0-1.200.6-1.900 2-1.900h1.600V3H15c-3 0-4.600 1.700-4.600 4.500v2H7.500V13h2.900v8"/>'],
    x: ['X', '<path d="m4 4 16 16M20 4 4 20"/>'],
    site: ['Site', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>']
  };
  $('.redes').innerHTML = D.redes.filter((r) => r.link && REDES[r.rede]).map((r) => `<li><a href="${r.link}" ${externo}><svg viewBox="0 0 24 24" aria-hidden="true">${REDES[r.rede][1]}</svg><span>${esc(r.nome)}<small>${REDES[r.rede][0]}</small></span></a></li>`).join('');

  /* ---------- Molécula de uma pessoa: um átomo por trabalho ---------- */
  const COR_TIPO = { artigo: 'var(--ciano)', tese: 'var(--tinta)', dissertacao: 'var(--violeta)', tcc: 'var(--coral)', patente: 'var(--branco)' };
  function iniciais(n) { const w = n.split(' ').filter((x) => x.length > 2); return (w[0][0] + w[w.length - 1][0]).toUpperCase(); }
  function molecula(p) {
    const ts = obras(p), n = Math.min(ts.length, 8), fora = ts.length - n, giro = (slug(p.nome).length * 47) % 360;
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (giro + i * (n < 4 ? 78 : 360 / n)) * Math.PI / 180, x = 60 + Math.cos(a) * 44, y = 60 + Math.sin(a) * 44;
      s += `<path d="M60 60 ${x.toFixed(1)} ${y.toFixed(1)}" class="elo"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" style="fill:${COR_TIPO[ts[i].tipo]}" class="sat ${ts[i].tipo}"/>`;
    }
    // Do nono trabalho em diante, um segundo anel de átomos menores
    for (let i = 0; i < fora; i++) {
      const a = (giro + 22 + i * 360 / Math.max(fora, 8)) * Math.PI / 180, c = Math.cos(a), k = Math.sin(a), t = ts[n + i];
      s = `<path d="M${(60 + c * 28).toFixed(1)} ${(60 + k * 28).toFixed(1)} ${(60 + c * 65).toFixed(1)} ${(60 + k * 65).toFixed(1)}" class="elo fino"/><circle cx="${(60 + c * 65).toFixed(1)}" cy="${(60 + k * 65).toFixed(1)}" r="6" style="fill:${COR_TIPO[t.tipo]}" class="sat longe ${t.tipo}"/>` + s;
    }
    const id = 'f-' + slug(p.nome);
    const centro = p.foto
      ? `<clipPath id="${id}"><circle cx="60" cy="60" r="30"/></clipPath><image href="${esc(p.foto)}" x="30" y="30" width="60" height="60" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
      : `<circle cx="60" cy="60" r="29" class="nucleo"/><text x="60" y="61">${iniciais(p.nome)}</text>`;
    return `<svg class="mol" viewBox="${fora > 0 ? '-12 -12 144 144' : '0 0 120 120'}" aria-hidden="true">${s}${centro}</svg>`;
  }

  /* ---------- Trabalhos ---------- */
  const autores = (t) => t.autores.map((a) => pessoas.has(a) ? `<a href="equipe.html#${slug(a)}">${esc(a)}</a>` : esc(a)).join(', ');
  const destino = (t) => t.link.includes('doi.org') ? 'Abrir pelo DOI' : t.link.includes('instagram') ? 'Ver publicação da defesa' : 'Abrir no repositório da UFPE';
  const linhaObra = (t) => `<li class="obra">
      <p class="obra-tipo"><i style="background:${COR_TIPO[t.tipo]}" class="${t.tipo}"></i>${TIPO[t.tipo]}</p>
      <div>
        <h3><a href="${t.link}" ${externo}${` lang="${t.tipo === 'artigo' ? 'en' : 'pt-BR'}"`}>${esc(t.titulo)}</a></h3>
        <p class="obra-autores">${autores(t)}</p>
        <p class="obra-veiculo">${esc(t.veiculo)}, ${t.ano}</p>
      </div>
      <a class="obra-abrir" href="${t.link}" ${externo} tabindex="-1" aria-hidden="true">${destino(t)} ${seta}</a>
    </li>`;

  /* ---------- Início: contagem ---------- */
  const conta = (...ts) => D.trabalhos.filter((t) => ts.includes(t.tipo)).length;
  $$('[data-conta]').forEach((e) => { e.textContent = e.dataset.conta === 'pessoas' ? D.pessoas.length : e.dataset.conta === 'lattes' ? D.pessoas.filter((p) => p.lattes).length : conta(...e.dataset.conta.split(' ')); });

  /* ---------- Desenho técnico de um sensor (corte esquemático, 640 x 560) ---------- */
  const NS = 640, ALT = 560;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const passoX = (n, i) => (NS / n) * (i + .5);
  const onda = (y, a, n) => { const d = NS / n; return `<path d="M0 ${y}` + rep(n, (i) => `q${d / 2} ${i % 2 ? a : -a} ${d} 0`) + '"/>'; };
  // Cada camada devolve [altura, desenho com a base em y = 0]
  const CAM = {
    eletrodo: () => [54, `<rect x="1" y="-54" width="${NS - 2}" height="53"/>` + rep(33, (i) => { const x = i * 20 - 20; return `<path class="hach" d="M${Math.max(1, x)} ${x < 1 ? -1 - (1 - x) : -1}L${Math.min(NS - 1, x + 53)} ${-54 + Math.max(0, x + 53 - NS + 1)}"/>`; })],
    filme: () => [62, onda(-12, 16, 16) + onda(-25, 16, 14) + onda(-38, 16, 16) + onda(-51, 16, 14)],
    compositos: () => [76, rep(9, (i) => { const x = passoX(9, i), r = i % 2 ? 34 : 27; return `<circle cx="${x}" cy="${-r - 2}" r="${r}"/>` + rep(6, (k) => { const a = k * 60 * Math.PI / 180 + i; return `<circle class="leve" cx="${(x + Math.cos(a) * r * .58).toFixed(1)}" cy="${(-r - 2 + Math.sin(a) * r * .58).toFixed(1)}" r="4"/>`; }); })],
    esferas: () => [76, rep(9, (i) => { const r = i % 2 ? 34 : 27; return `<circle cx="${passoX(9, i)}" cy="${-r - 2}" r="${r}"/>`; })],
    tubos: () => [84, rep(3, (l) => rep(4 - l % 2, (i) => { const x = (l % 2 ? 84 : 4) + i * 160, y = -27 - l * 28; return `<rect x="${x}" y="${y}" width="150" height="22" rx="11"/><ellipse cx="${x + 11}" cy="${y + 11}" rx="5" ry="7.5"/>` + rep(10, (k) => `<path class="leve" d="M${x + 24 + k * 11.5} ${y}l11 22m0-22l-11 22"/>`); }))],
    pontos: () => [68, rep(2, (l) => rep(16 - l, (i) => `<circle cx="${20 + l * 20 + i * 40}" cy="${-18 - l * 32}" r="13"/><circle class="leve" cx="${20 + l * 20 + i * 40}" cy="${-18 - l * 32}" r="5"/>`))],
    dna: () => [104, rep(7, (i) => `<path d="M${passoX(7, i)} 0c22-18 22-34 0-52s-22-34 0-52"/>`)],
    lectina: () => [96, rep(7, (i) => { const x = passoX(7, i); return `<path d="M${x - 3} 0V-50M${x + 3} 0V-50M${x - 28}-94c0 58 56 58 56 0M${x - 20}-94c0 44 40 44 40 0M${x - 28}-94h8M${x + 28}-94h-8"/>`; })],
    proteina: () => [92, rep(7, (i) => { const x = passoX(7, i); return `<path d="M${x - 3} 0V-34M${x + 3} 0V-34M${x - 32}-66a32 32 0 1 0 64 0h-12a20 20 0 0 1-40 0z"/>`; })],
    peptideo: () => [92, rep(9, (i) => { const x = passoX(9, i); return rep(5, (k) => `<circle cx="${x + (k % 2 ? 6 : -6)}" cy="${-9 - k * 17}" r="8.500"/>`); })]
  };
  const ALVO = {
    'dna-alvo': () => '<path d="M0 52c-22-18-22-34 0-52s22-34 0-52"/><path class="leve" d="M-13 40h26M-16 26h32M-13 12h26M-13-12h26M-16-26h32M-13-40h26"/>',
    solta: () => '<path d="M0 52c-22-18-22-34 0-52s22-34 0-52"/>',
    proteina: () => '<circle r="19"/><circle class="leve" r="11"/>',
    celula: () => '<circle r="46"/><circle class="leve" r="41"/><circle r="16" cx="8" cy="-6"/>',
    virus: () => rep(12, (i) => `<g transform="rotate(${i * 30})"><path d="M0-28V-39"/><circle cy="-42" r="3.500"/></g>`) + '<circle r="28"/><path class="leve" d="m0-20 17.300 10v20L0 20l-17.300-10v-20z"/>',
    bacteria: () => '<rect x="-58" y="-24" width="116" height="48" rx="24"/><rect class="leve" x="-52" y="-18" width="104" height="36" rx="18"/><path class="leve" d="M-30 2c10-14 20 12 30 0s20-10 30 0"/>'
  };
  const POUSO = { 'dna-alvo': [[1, 52], [3, 52], [5, 52]], proteina: [[1, 26], [3, 26], [6, 26]], celula: [[1, -48], [4, -48]], virus: [[1, -36], [3, -36], [5, -36]], bacteria: [[1, -26], [4, -26], [7, -26]] };
  const TOPO_REC = { dna: 7, lectina: 7, proteina: 7, peptideo: 9 };
  function sensor(p) {
    const pilha = [['eletrodo', 'eletrodo', 'Eletrodo'], ...p.camadas.slice().reverse()], linhas = [];
    let y = ALT, html = '';
    pilha.forEach(([papel, forma, nome], k) => {
      const [h, d] = CAM[forma]();
      html += `<g transform="translate(0 ${y})"><g class="camada" style="--i:${k}">${d}</g></g>`;
      linhas.push({ papel, nome, y: y - h / 2 }); y -= h;
    });
    const n = TOPO_REC[p.camadas[0][1]];
    POUSO[p.forma].forEach(([col, dy], k) => {
      html += `<g transform="translate(${passoX(n, col)} ${y + dy})"><g class="alvo" style="--i:${k};--dx:${(k - 1) * 40 + 30}px">${ALVO[p.forma]()}</g></g>`;
    });
    const livre = ALVO[p.forma === 'dna-alvo' ? 'solta' : p.forma]();
    [[90, 70], [330, 48], [560, 96]].forEach(([x, yy], k) => { html += `<g transform="translate(${x} ${yy}) rotate(${k * 38 - 30}) scale(.8)"><g class="alvo solto" style="--i:${k}">${livre}</g></g>`; });
    linhas.push({ papel: 'alvo', nome: p.detecta, y: 96 });
    return { html, linhas, topo: y };
  }

  /* ---------- Início: explorador de sensores ---------- */
  const ex = $('#explorador');
  if (ex) {
    const svg = $('svg', ex), rot = $('.camadas', ex), abas = $('[role=tablist]', ex), painel = $('[role=tabpanel]', ex);
    abas.innerHTML = D.pesquisas.map((p, i) => `<button role="tab" id="aba-${i}" aria-controls="sensor" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${esc(p.alvo)}</button>`).join('');
    const tabs = $$('button', abas);
    function mostrar(i) {
      const p = D.pesquisas[i], { html, linhas } = sensor(p);
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      painel.setAttribute('aria-labelledby', 'aba-' + i);
      svg.innerHTML = html;
      const PAP = { alvo: 'Alvo', reconhecimento: 'Reconhecimento', nanomaterial: 'Nanomaterial', filme: 'Filme condutor', eletrodo: 'Base' };
      rot.innerHTML = linhas.reverse().map((l) => `<div style="--y:${(l.y / ALT * 100).toFixed(2)}%"><dt>${PAP[l.papel]}</dt><dd>${esc(l.nome)}</dd></div>`).join('');
      const t = D.trabalhos.find((x) => x.link.endsWith(p.artigo));
      $('.sensor-artigo', ex).innerHTML = `<p lang="en">${esc(t.titulo)}</p><p class="sensor-acoes"><a class="botao" href="${t.link}" ${externo}>Ler o artigo ${seta}</a><a class="link-forte" href="publicacoes.html?q=${encodeURIComponent(window.traduzir(p.alvo))}">Tudo sobre ${esc(p.alvo.toLowerCase().replace('hpv', 'HPV'))}</a></p>`;
    }
    tabs.forEach((b, i) => b.addEventListener('click', () => mostrar(i)));
    abas.addEventListener('keydown', (e) => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); const i = (tabs.indexOf(document.activeElement) + k + tabs.length) % tabs.length; mostrar(i); tabs[i].focus();
    });
    mostrar(0);
    let visto = false;
    new IntersectionObserver(([e]) => { ex.classList.toggle('vista', e.isIntersecting); if (e.isIntersecting && !visto) { visto = true; mostrar(0); } }, { threshold: .25 }).observe(ex);
  }

  /* ---------- Início: carrossel ---------- */
  const car = $('#carrossel');
  if (car) {
    const trilho = $('.trilho', car), [ant, prox] = $$('.car-botoes button', car);
    trilho.innerHTML = D.noticias.map((n) => `<li${n.foto ? '' : ' class="sem-foto"'}><a href="${n.link}" ${externo}><span><span class="car-data">${esc(n.data)}</span><strong>${esc(n.titulo)}</strong><span class="car-texto">${esc(n.texto)}</span></span>${n.foto ? `<img src="${n.foto}" alt="${esc(n.alt)}" loading="lazy" width="640" height="640"${n.foco ? ` style="object-position:${n.foco}"` : ''}>` : ''}</a></li>`).join('');
    const andar = (s) => {
      const x = trilho.scrollLeft, pos = [...new Set($$('li', trilho).map((l) => l.offsetLeft - trilho.firstElementChild.offsetLeft))];
      const alvo = s > 0 ? pos.find((p) => p > x + 8) : pos.filter((p) => p < x - 8).pop();
      trilho.scrollTo({ left: alvo ?? (s > 0 ? trilho.scrollWidth : 0) });
    };
    const estado = () => { ant.disabled = trilho.scrollLeft < 8; prox.disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 8; };
    ant.addEventListener('click', () => andar(-1)); prox.addEventListener('click', () => andar(1));
    trilho.addEventListener('scroll', estado, { passive: true }); addEventListener('resize', estado); estado();
  }

  const rec = $('#recentes');
  if (rec) {
    const [capa, ...outros] = D.trabalhos.filter((t) => t.tipo === 'artigo').slice(0, 5), p = D.pesquisas.find((x) => capa.link.endsWith(x.artigo));
    $('#destaque-artigo').innerHTML = `<div><h3><a href="${capa.link}" ${externo} lang="en">${esc(capa.titulo)}</a></h3>
      <p class="obra-autores">${autores(capa)}</p><p class="obra-veiculo">${esc(capa.veiculo)}, ${capa.ano}</p>
      <a class="link-forte" href="${capa.link}" ${externo}>${destino(capa)} ${seta}</a></div>
      ${p ? `<figure><svg class="tecnico" viewBox="-2 ${sensor(p).topo - 84} 644 ${ALT - sensor(p).topo + 86}" aria-hidden="true">${sensor(p).html}</svg><figcaption>Corte esquemático do sensor: ${p.camadas.map((c) => esc(c[2].toLowerCase())).join(', ')} e eletrodo.</figcaption></figure>` : ''}`;
    rec.innerHTML = outros.map(linhaObra).join('');
  }

  const faq = $('#faq');
  if (faq) faq.innerHTML = D.perguntas.map((p) => `<details name="faq"><summary><h3>${esc(p.pergunta)}</h3></summary><div><p>${esc(p.resposta)}</p>${p.link ? `<a class="link-forte" href="${p.link}">${esc(p.textoLink)}</a>` : ''}</div></details>`).join('');

  const des = $('#destaque-equipe');
  if (des) {
    const mais = D.pessoas.map((p) => [p, obras(p).length]).filter(([p]) => p.grupo !== 'coordenacao').sort((a, b) => b[1] - a[1]).slice(0, 6).map(([p]) => p);
    des.innerHTML = D.pessoas.filter((p) => p.grupo === 'coordenacao').concat(mais).map((p) => `<li><a href="equipe.html#${slug(p.nome)}">${molecula(p)}<strong>${esc(p.nome)}</strong><span>${esc(p.papel)}</span></a></li>`).join('');
  }

  /* ---------- Filtros (publicações e equipe) ---------- */
  const palavras = (q) => semAcento(q).split(/\s+/).filter((w) => w.length > 1);
  // Termos em português também encontram os títulos em inglês
  const SIN = {
    leukemia: 'leucemia oncogene', leucemie: 'leukemia leucemia oncogene', prostate: 'prostata', pancreatic: 'pancrea', arboviruses: 'arbov dengue zika chikungunya',
    bacteria: 'bacteri microorg microrg', bacteries: 'bacteri microorg microrg', schistosomiasis: 'schistosoma esquistossomose', schistosomiase: 'schistosoma esquistossomose',
    lectin: 'lectina', lectine: 'lectin', gold: 'ouro', graphene: 'grafeno',
    leucemia: 'leukemia oncogene', prostata: 'prostate', pancreas: 'pancreatic pancreaticas', arbovirus: 'arbovirus arboviroses dengue zika chikungunya', bacterias: 'bacteria bacterias microorganisms microrganismos', esquistossomose: 'schistosoma esquistossomose', cancer: 'cancer leukemia leucemia oncogene', grafeno: 'graphene grafeno', ouro: 'gold ouro', hpv: 'hpv papilomavirus', lectina: 'lectin lectina' };
  const VAZIAS = ['of', 'the', 'and', 'du', 'des', 'la', 'le', 'les', 'et', 'de', 'do', 'da', 'dos', 'das', 'e', 'em', 'para', 'com'];
  const indice = (t) => semAcento([t.titulo, t.autores.join(' '), t.veiculo, t.alvo, TIPO[t.tipo], t.ano].join(' '));
  const combina = (txt, q) => palavras(q).filter((w) => !VAZIAS.includes(w)).every((w) => [w, ...(SIN[w] || '').split(' ').filter(Boolean)].some((x) => txt.includes(x)));

  const pub = $('#publicacoes');
  if (pub) {
    const q = $('#q'), lista = $('#lista'), total = $('#total'), url = new URLSearchParams(location.search);
    const f = { q: url.get('q') || '', tipo: url.get('tipo') || '', alvo: url.get('alvo') || '' };
    const base = D.trabalhos.map((t) => [t, indice(t)]);
    const alvos = ['Câncer', 'Vírus', 'Bactérias e fungos', 'Parasitas', 'Alimentos', 'Outros'];
    const grupo = (el, chave, ops) => {
      el.innerHTML = ops.map(([v, r]) => `<button type="button" data-v="${esc(v)}">${esc(r)}</button>`).join('');
      el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { f[chave] = b.dataset.v; desenha(); } });
    };
    grupo($('#f-tipo'), 'tipo', [['', 'Todos'], ...Object.entries(TIPOS)]);
    grupo($('#f-alvo'), 'alvo', [['', 'Todos'], ...alvos.map((a) => [a, a])]);
    q.value = f.q;
    function desenha() {
      const r = base.filter(([t, i]) => (!f.tipo || t.tipo === f.tipo) && (!f.alvo || t.alvo === f.alvo) && combina(i, f.q)).map(([t]) => t);
      $$('#f-tipo button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === f.tipo)));
      $$('#f-alvo button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === f.alvo)));
      total.textContent = r.length === 1 ? '1 trabalho' : `${r.length} trabalhos`;
      const anos = [...new Set(r.map((t) => t.ano))];
      lista.innerHTML = r.length ? anos.map((a) => `<section class="ano"><h2>${a}</h2><ul>${r.filter((t) => t.ano === a).map(linhaObra).join('')}</ul></section>`).join('')
        : `<div class="vazio"><p>Nenhum trabalho encontrado${f.q ? ` para “${esc(f.q)}”` : ' com esses filtros'}.</p><button type="button" class="botao" id="limpar">Limpar busca e filtros</button></div>`;
      const p = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
      history.replaceState(null, '', location.pathname + (p.size ? '?' + p : ''));
    }
    q.addEventListener('input', () => { f.q = q.value; desenha(); });
    $('#busca').addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });
    lista.addEventListener('click', (e) => { if (e.target.id === 'limpar') { f.q = f.tipo = f.alvo = q.value = ''; desenha(); q.focus(); } });
    desenha();
  }

  const eq = $('#equipe');
  if (eq) {
    const GR = { coordenacao: 'Coordenação', doutorado: 'Doutorado', mestrado: 'Mestrado', graduacao: 'Graduação', colaboracao: 'Colaboração' };
    const q = $('#q'), lista = $('#lista'), total = $('#total'), filtro = $('#f-grupo');
    let g = '';
    const ficha = (p) => {
      const ts = obras(p), aberta = q.value.trim() || slug(p.nome) === decodeURIComponent(location.hash.slice(1));
      const item = (t) => `<li><i style="background:${COR_TIPO[t.tipo]}" class="${t.tipo}"></i><a href="${t.link}" ${externo}${` lang="${t.tipo === 'artigo' ? 'en' : 'pt-BR'}"`}>${esc(t.titulo)}</a> <span>${TIPO[t.tipo]}, ${t.ano}</span></li>`;
      return `<article class="pessoa" id="${slug(p.nome)}" tabindex="-1">${molecula(p)}<div>
        <h3>${esc(p.nome)}</h3><p class="pessoa-papel">${p.tratamento ? esc(p.tratamento) + ', ' : ''}${esc(p.tratamento ? p.papel.toLowerCase() : p.papel)}</p>
        ${p.lattes || p.email ? `<p class="pessoa-links">${lattes(p)}${p.email ? `<a class="link-forte" href="mailto:${p.email}">${p.email}</a>` : ''}</p>` : ''}
        ${ts.length ? `<details${aberta ? ' open' : ''}><summary>${ts.length} ${ts.length === 1 ? 'trabalho' : 'trabalhos'}</summary><ul class="pessoa-obras">${ts.map(item).join('')}</ul></details>` : ''}
      </div></article>`;
    };
    filtro.innerHTML = [['', 'Todos'], ...Object.entries(GR)].map(([v, r]) => `<button type="button" data-v="${v}">${r}</button>`).join('');
    function desenha() {
      const r = D.pessoas.filter((p) => (!g || p.grupo === g) && combina(semAcento(p.nome + ' ' + p.papel + ' ' + obras(p).map((t) => t.titulo + ' ' + t.alvo).join(' ')), q.value));
      $$('button', filtro).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === g)));
      total.textContent = r.length === 1 ? '1 pessoa' : `${r.length} pessoas`;
      lista.innerHTML = r.length ? Object.entries(GR).map(([k, n]) => { const s = r.filter((p) => p.grupo === k); return s.length ? `<section class="grupo ${k}"><h2>${n}</h2><div>${s.map(ficha).join('')}</div></section>` : ''; }).join('')
        : `<div class="vazio"><p>Ninguém encontrado para “${esc(q.value)}”.</p><button type="button" class="botao" id="limpar">Mostrar toda a equipe</button></div>`;
    }
    filtro.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { g = b.dataset.v; desenha(); } });
    q.addEventListener('input', desenha);
    $('#busca').addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });
    lista.addEventListener('click', (e) => { if (e.target.id === 'limpar') { g = q.value = ''; desenha(); q.focus(); } });
    const irPara = () => {
      const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
      if (GR[id]) { g = id; q.value = ''; desenha(); $('.filtros').scrollIntoView(); return; }
      if (!document.getElementById(id)) { g = q.value = ''; desenha(); }
      const el = document.getElementById(id); if (el) { const d = $('details', el); if (d) d.open = true; el.scrollIntoView(); el.focus({ preventScroll: true }); }
    };
    desenha(); irPara(); addEventListener('hashchange', irPara);
  }
})();
