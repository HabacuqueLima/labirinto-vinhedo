// Tela, câmera, controles e partida. As regras de movimento ficam em regras.js.
{
  const COLS = CIDADE.colunas, LARG = CIDADE.larg, ALT = CIDADE.alto, VEL = 400, VELESC = 330, PE = 12, D = Desenho;
  const $ = i => document.getElementById(i), tela = $('tela'), vista = $('vista'), G = vista.getContext('2d', { alpha: false }), mapa = $('mapa'), eu = $('eu'), vira = $('vira'), alvo = $('alvo'), dica = $('dica'), acha = $('acha'), fim = $('fim');
  const dedos = new Map(), teclas = new Set(), toque = matchMedia('(pointer:coarse)').matches, calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, lim = (v, a, b) => Math.min(b, Math.max(a, v));
  let M, J, cenario, gente, p, L = 0, A = 0, z = 1, cx = 0, cy = 0, plano = [], acabou = false, venceu = false, saiu = true, ms = 0, comecou = false, segue = true, vx = 0, vy = 0, antes = 0, lado = 1, toqueEm = null, relogio = 0;
  const som = Sons(), achou = new Set(), obras = new Map(), visitou = new Set(), passou = new Set(); let onde = -1, trilha = 0, tranco = 0, batida = 0, alem = null, espera = 0;
  const NOMES = new Map(CIDADE.pontos.map(q => [q.id, q])), ICONE = {}, PECA = { chapeu: ['Chapéu de palha', 'Ficou ótimo nela!'], sombrinha: ['Sombrinha', 'Para passear no sol de Vinhedo.'], patins: ['Patins', 'Agora ela anda mais rápido!'], luneta: ['Luneta', 'Use o botão da luneta para ver mais longe.'], giz: ['Giz mágico', 'Marca por onde ela já passou. O X é beco sem saída.'] };
  const quantos = t => [...achou].filter(i => M.achados[i].tipo === t).length, tem = t => quantos(t) > 0, chaves = () => quantos('chave') - obras.size, plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

  // ---------- cenário em ladrilhos, pintados só perto da câmera ----------
  const LAD = 500, ladrilhos = new Map(), MINI = .28; let mini = null, escala = 1, fila = [];
  const pintaMini = () => { mini = document.createElement('canvas'); mini.width = Math.round(LARG * MINI); mini.height = Math.round(ALT * MINI); cenario.pinta(mini.getContext('2d'), 0, 0, LARG, ALT, MINI); };
  function ladrilho(n) { const c = document.createElement('canvas'), i = n % 100, j = Math.floor(n / 100); c.width = c.height = Math.ceil((LAD + 2) * escala); cenario.pinta(c.getContext('2d'), i * LAD, j * LAD, i * LAD + LAD + 2, j * LAD + LAD + 2, escala); return c; }
  function fundo(x0, y0, x1, y1, s) {
    G.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); G.imageSmoothingQuality = 'medium'; G.drawImage(mini, 0, 0, LARG, ALT); const quer = [];
    for (let j = Math.max(0, Math.floor((y0 - 200) / LAD)); j * LAD < Math.min(ALT, y1 + 200); j++) for (let i = Math.max(0, Math.floor((x0 - 200) / LAD)); i * LAD < Math.min(LARG, x1 + 200); i++) { const n = j * 100 + i, c = ladrilhos.get(n); if (c) { ladrilhos.delete(n); ladrilhos.set(n, c); G.drawImage(c, i * LAD, j * LAD, LAD + 2, LAD + 2); } else quer.push([Math.hypot(i * LAD + 250 - cx, j * LAD + 250 - cy), n]); }
    fila = quer.sort((a, b) => a[0] - b[0]).map(q => q[1]); const t = performance.now(); while (fila.length && performance.now() - t < 9) { const n = fila.shift(), c = ladrilho(n); ladrilhos.set(n, c); G.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); G.drawImage(c, n % 100 * LAD, Math.floor(n / 100) * LAD, LAD + 2, LAD + 2); }
    while (ladrilhos.size > 34) ladrilhos.delete(ladrilhos.keys().next().value); D.usa(G);
  }
  const centro = i => J.xy({ r: Math.floor(i / COLS), x: i % COLS * 500 + 250 });
  function giz() { // riscos no chão por onde ela já passou
    G.save(); G.strokeStyle = '#fffdf2'; G.globalAlpha = .9; G.lineWidth = 6.5; G.setLineDash([20, 19]); const visto = new Set();
    for (const v of passou) { const [a, b] = v.split('_').map(Number), [ax, ay] = centro(a), [bx, by] = centro(b); visto.add(a); visto.add(b); G.beginPath(); if (b - a === 1) for (let i = 0; i <= 10; i++) { const x = ax + 50 * i; G.lineTo(x, J.xy({ r: Math.floor(a / COLS), x })[1] - 6); } else { const e = M.escadas.find(q => q[1] * COLS + q[0] === b); G.moveTo(bx, by - 6); G.lineTo(e[2], by - 6); G.lineTo(e[3], ay - 6); G.lineTo(ax, ay - 6); } G.stroke(); }
    G.setLineDash([]); G.lineWidth = 9; for (const i of visto) if (i !== M.inicio[1] * COLS + M.inicio[0] && J.vizinhos(i).length < 2 && !M.portas.some(([c, r], k) => !obras.has(k) && (r * COLS + c === i || r * COLS + c + 1 === i))) { const [x, y] = centro(i); G.beginPath(); G.moveTo(x - 24, y - 18); G.lineTo(x + 24, y + 4); G.moveTo(x + 24, y - 18); G.lineTo(x - 24, y + 4); G.stroke(); } G.restore();
  }
  function desenha(agora) {
    const W = L / z, H = A / z, x0 = cx - W / 2, y0 = cy - H / 2, x1 = x0 + W, y1 = y0 + H, s = vista.width / W, t = calmo ? 1 : agora / 1000; fundo(x0, y0, x1, y1, s); G.setTransform(s, 0, 0, s, -x0 * s, -y0 * s);
    if (!calmo) for (const q of M.pontos) { const f = Pontos.vivo[q.id], [x, y, w, h] = cenario.caixa(q); if (!f || x > x1 || x + w < x0 || y > y1 || y + h < y0) continue; D.dentro(x, y, w, h, () => { G.translate(x, y); f(t, w, h); }); }
    if (tem('giz')) giz(); M.portas.forEach(([c, r], i) => { const x = (c + 1) * 500, y = M.alturaPiso[r * COLS + c]; if (x < x0 - 90 || x > x1 + 90 || y < y0 || y > y1 + 220) return; const q = obras.has(i) ? calmo ? 1 : lim((agora - obras.get(i)) / 450, 0, 1) : 0; Pecas.porta(x, y - 6, q * q * (3 - 2 * q), t); });
    gente.desenha(t, x0, y0, x1, y1); M.achados.forEach((a, i) => { if (!achou.has(i) && a.x > x0 - 90 && a.x < x1 + 90 && a.y > y0 - 20 && a.y < y1 + 140) Pecas.achado(a.tipo, a.x, a.y, t); });
    if (acabou || festa > agora) { for (let i = 0; i < 70; i++) { const q = (t * .22 + D.ale(i)) % 1; D.em(x0 + ((D.ale(i, 2) * W + Math.sin(t + i) * 30) % W), y0 + q * H, 1, () => { G.rotate(t * 3 + i); D.R(-7, -4, 14, 8, ['#e0314f', '#ffd23a', '#2fa35a', '#8a3fa8', '#fff3d0'][i % 5], 1.6); }); } }
    mapa.style.transform = `translate3d(${L / 2 - cx * z}px,${A / 2 - cy * z}px,0) scale(${z})`;
  }
  let festa = 0;

  function abreLabirinto(semente = Math.floor(Math.random() * 2 ** 31)) { // sorteia o caminho desta partida e põe a menina no início
    M = Sorteio(CIDADE, semente, Lojas.total); J = Regras(M); gente = Gente(M); cenario = Cenario(M); p = J.inicio; for (const s of [achou, obras, visitou, passou]) s.clear(); onde = -1; ladrilhos.clear(); pintaMini(); [cx, cy] = J.xy(p); cy -= 200; conta();
  }
  // O zoom mínimo nunca mostra a cidade inteira.
  const zMin = () => Math.max(L / 1150, A / 2300), zMax = () => zMin() * 3.2, LUNETA = 1.7; let longe = 0, tempoLonge = 0, zPerto = 0, sobra = 0; const suave = v => v * v * (3 - 2 * v);
  const limita = () => { z = lim(z, longe ? zMin() / LUNETA : zMin(), zMax()); cx = lim(cx, L / 2 / z, LARG - L / 2 / z); cy = lim(cy, A / 2 / z, ALT + sobra / z - A / 2 / z); };
  function avisa(titulo, texto, dura) { clearTimeout(relogio); dica.firstElementChild.textContent = titulo; dica.lastElementChild.textContent = texto; dica.classList.remove('fora'); if (dura) relogio = setTimeout(() => dica.classList.add('fora'), dura); }
  function marca(x, y, nao) { alvo.hidden = false; alvo.className = nao ? 'nao' : ''; alvo.style.transform = `translate(${x}px,${y}px)`; if (nao) setTimeout(() => { if (alvo.className === 'nao') alvo.hidden = true; }, 700); }

  function conta() {
    const n = chaves(), u = quantos('uva'), v = visitou.size, T = CIDADE.pontos.length, b = $('bolsa'); $('cl').lastElementChild.textContent = `${v}/${T}`; $('cl').setAttribute('aria-label', `Lugares de Vinhedo visitados: ${v} de ${T}`); $('cu').lastElementChild.textContent = `${u}/4`; $('cu').setAttribute('aria-label', `Cachos de uva: ${u} de 4`);
    $('luneta').hidden = !tem('luneta'); $('abre').hidden = u < 4; for (const q of ['chapeu', 'sombrinha', 'patins']) eu.classList.toggle('tem-' + q, tem(q));
    b.hidden = !n; sobra = b.hidden && $('luneta').hidden && $('abre').hidden ? 0 : 60; b.setAttribute('aria-label', plural(n, 'chave dourada', 'chaves douradas')); b.replaceChildren(...Array.from({ length: n }, () => { const f = new Image(); f.src = ICONE.chave; f.alt = ''; return f; }));
    const s = [...achou].filter(i => PECA[M.achados[i].tipo]).length + gente.vistas.size; $('resumo').textContent = `Portas abertas: ${obras.size} de 3. Cachos de uva: ${u} de 4. Surpresas: ${s} de 7. Lugares visitados: ${v} de ${T}.`; $('continua').textContent = s === 7 && u === 4 && v === T ? 'Continuar passeando' : 'Continuar explorando';
    $('lugares').replaceChildren(...CIDADE.pontos.map(q => { const l = document.createElement('li'); l.textContent = q.nome; if (!visitou.has(q.id)) { l.className = 'falta'; l.setAttribute('aria-label', q.nome + ', ainda não visitado'); } return l; }));
  }
  function voa(tipo, quadros, dura) { if (calmo || !eu.animate) return; const f = new Image(); f.src = ICONE[tipo]; f.alt = ''; f.className = 'voa'; f.style.transformOrigin = '45px 90px'; mapa.append(f); f.animate(quadros, { duration: dura, easing: 'ease-out' }).onfinish = () => f.remove(); }
  function recolhe(i) {
    const a = M.achados[i], v = (dy, s, o, offset) => ({ transform: `translate(${a.x}px,${a.y + dy}px) scale(${s})`, opacity: o, offset }); achou.add(i); conta(); som.toca('tesouro'); voa(a.tipo, [v(-10, 1, 1, 0), v(-60, 1.9, 1, .45), v(-240, .5, 0, 1)], 850); const u = quantos('uva');
    if (a.tipo === 'chave') avisa('Chave dourada', 'Ela abre uma porta dourada, qualquer uma.', 3200); else if (a.tipo === 'uva') avisa(u === 4 ? 'Colheita completa!' : 'Cacho de uva', u === 4 ? 'Agora você pode abrir o mapa da cidade inteira, no botão do mapa.' : `${u === 3 ? 'Falta' : 'Faltam'} ${4 - u} para ganhar o mapa da cidade.`, u === 4 ? 6000 : 3200); else avisa(...PECA[a.tipo], 3800);
  }
  function usa(o, s) { // abre a porta com uma chave
    espera = 600; obras.set(o.porta, performance.now() + 250); J.abrir(o.id); lado = s; som.toca('porta'); const [x, y] = J.xy(p), v = (dx, dy, g, o = 1) => ({ transform: `translate(${x + s * dx}px,${y - 34 + dy}px) scaleX(${s}) rotate(${g}deg)`, opacity: o }); voa('chave', [v(8, -30, 0), { ...v(56, -26, 0), offset: .5 }, v(56, -26, 90), v(56, -26, 90, 0)], 620); conta(); avisa('', 'A porta dourada abriu!', 2000);
  }
  function ondeEsta(o) { // dica de direção: a chave que ainda dá para alcançar
    const v = new Set([p.r * COLS + Math.floor(p.x / 500)]); for (const i of v) for (const j of J.vizinhos(i)) v.add(j); const a = M.achados.find((q, i) => q.tipo === 'chave' && !achou.has(i) && v.has(q.r * COLS + Math.floor(q.x / 500))); if (!a) return 'por perto';
    const s = a.r < o.r ? 'mais acima' : a.r > o.r ? 'mais abaixo' : '', h = a.x < o.x - 500 ? 'à esquerda' : a.x > o.x + 500 ? 'à direita' : ''; return [s, h].filter(Boolean).join(', ') || 'bem perto';
  }
  function bate(s, tocou) { // tentou passar por uma barreira
    const o = J.obstaculo(p, s); if (o) { if (chaves() > 0) { usa(o, s); return; } avisa('Porta trancada', `Procure uma chave dourada em um beco ${ondeEsta(o)}.`, 4200); } else if (tocou) avisa('', 'A passagem está fechada.', 2000);
    alem = null; som.toca(o ? 'trancada' : 'bloqueio'); if (s) lado = s; eu.classList.remove('bate'); void eu.offsetWidth; eu.classList.add('bate');
  }
  const direcao = () => { const t = k => teclas.has(k) ? 1 : 0; return [t('ArrowRight') - t('ArrowLeft'), t('ArrowDown') - t('ArrowUp')]; };
  function visita(i) { const id = CIDADE.dono[i]; if (!id || visitou.has(id)) return; visitou.add(id); conta(); if (id === 'cristo' || id === 'portal') return; const q = NOMES.get(id); avisa(q.nome, q.frase, 3600); som.toca('estrela'); $('cl').animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 400); }
  function passo(dt) { // move a menina
    if (espera > 0) { espera -= dt; eu.classList.remove('anda'); if (espera <= 0 && alem) { const s = Math.sign(alem.x - p.x), q = J.anda(p, s, Math.abs(alem.x - p.x)); plano = [{ r: q.r, x: q.x }]; alem = null; } return; }
    const [dx, dy] = direcao(), dist = (p.e ? VELESC : tem('patins') ? VEL * 1.35 : VEL) * dt / 1000, [x0, y0] = J.xy(p), t = performance.now() / 1000;
    if (dx || dy) { plano = []; batida = 0; alem = null; p = J.mover(p, dx, dy, dist); } else if (plano.length) p = J.seguir(p, plano, dist);
    if (batida && !plano.length) { const s = batida; batida = 0; bate(s, true); } if (!plano.length && !alvo.className) alvo.hidden = true;
    const [x, y] = J.xy(p), andou = Math.abs(x - x0) + Math.abs(y - y0) > .01; if (x - x0 > .5) lado = 1; else if (x - x0 < -.5) lado = -1;
    if (andou && !comecou) { comecou = true; dica.classList.add('fora'); } if (comecou && !venceu) ms += dt;
    if (andou) { trilha += Math.hypot(x - x0, y - y0); const r = !p.e && tem('patins'), n = p.e ? 80 : r ? 170 : 120; if (trilha >= n) { trilha %= n; som.toca(p.e ? 'degrau' : r ? 'rolar' : 'passo'); } } else trilha = 70;
    if (dx && !andou && !p.e && !acabou) { if (tranco <= 0) { bate(dx); tranco = 650; } tranco -= dt; } else tranco = 0;
    if (andou && !p.e) { const s = gente.passa(p.r, p.x, calmo ? 1 : t); if (s) { som.toca(s); conta(); } }
    const q = J.celula(p), aqui = q[1] * COLS + q[0]; if (onde >= 0 && aqui !== onde) passou.add(Math.min(onde, aqui) + '_' + Math.max(onde, aqui)); if (aqui !== onde && !p.e) visita(aqui); if (!p.e || onde < 0) onde = aqui; else if (aqui !== onde) onde = aqui;
    M.achados.forEach((a, i) => { if (!achou.has(i) && Math.abs(a.y + PE - y) < 14 && Math.abs(a.x - x) < 45) recolhe(i); });
    const reta = p.e && p.e.xb === p.e.xt; eu.classList.toggle('anda', andou); eu.classList.toggle('sobe', !!reta); eu.style.transform = `translate(${x}px,${y - PE}px)`; vira.setAttribute('transform', lado < 0 && !reta ? 'translate(150 0) scale(-1 1)' : '');
    if (!J.chegou(p)) saiu = true; else if (!acabou && saiu) { acabou = venceu = true; saiu = false; teclas.clear(); plano = J.rota(p, J.porta); segue = true; }
    if (acabou && fim.hidden && !plano.length) { const s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60), r = s % 60; $('tempo').textContent = `Você foi do portal até o Cristo Redentor em ${m ? `${m} min${r ? ` ${r} s` : ''}` : `${r} s`}.`; dica.classList.add('fora'); fim.hidden = false; som.toca('chegada'); $('continua').focus({ preventScroll: true }); }
  }
  const recarrega = () => { $('luneta').disabled = false; };
  function quadro(t) {
    requestAnimationFrame(quadro); if (!L || !$('cidade').hidden) { antes = 0; return; } const dt = antes ? lim(t - antes, 1, 50) : 16; antes = t; passo(dt);
    if (tempoLonge > 0 || longe) { tempoLonge -= dt; longe = calmo ? +(tempoLonge > 0) : lim(longe + (tempoLonge > 0 ? 1 : -1) * dt / 650, 0, 1); const e = suave(longe); z = 1 / ((1 - e) / zPerto + e * LUNETA / zMin()); $('lente').style.opacity = e; if (!longe) { z = zPerto; setTimeout(recarrega, 9000); } }
    if (segue && !dedos.size) { const [x, y] = J.xy(p), k = 1 - Math.exp(-dt / 170); cx += (lim(x, L / 2 / z, LARG - L / 2 / z) - cx) * k; cy += (lim(y - 130, A / 2 / z, ALT + sobra / z - A / 2 / z) - cy) * k; }
    else if (!dedos.size && Math.hypot(vx, vy) > .01) { cx -= vx * dt; cy -= vy * dt; const f = Math.exp(-dt / 320); vx *= f; vy *= f; }
    limita(); desenha(t); acha.hidden = segue || acabou;
  }
  function toca(px, py) { // leva a menina ao ponto tocado, se o caminho todo estiver na tela
    if (acabou || longe) return; const r = tela.getBoundingClientRect(), x = cx + (px - r.left - L / 2) / z, y = cy + (py - r.top - A / 2) / z, mx = L / 2 / z, my = A / 2 / z, visivel = e => J.pontos(p, e).every(([a, b]) => Math.abs(a - cx) <= mx + 5 && b - PE > cy - my && b - PE < cy + my);
    batida = 0; alem = null; const o = !p.e && J.obstaculoEm(x, y); // tocou em uma porta: vai até o lado mais perto e tenta passar
    if (o) { const m = [-1, 1].map(s => { const f = { r: o.r, x: o.x + s * J.FOLGA }, e = J.rota(p, f); return e && visivel(e) && { s: -s, f, e, q: J.pontos(p, e).reduce((a, b, i, l) => i ? a + Math.hypot(b[0] - l[i - 1][0], b[1] - l[i - 1][1]) : 0, 0) }; }).filter(Boolean).sort((a, b) => a.q - b.q)[0]; if (m) { plano = m.e; batida = m.s; alem = { x: o.x + m.s * 110 }; segue = true; vx = vy = 0; dica.classList.add('fora'); marca(m.f.x, J.xy(m.f)[1] - PE); return; } }
    let d, etapas, cabe = false; for (const sem of [false, true]) { d = J.tocado(x, y, sem); etapas = d && J.rota(p, d); if (cabe = !!etapas && visivel(etapas)) break; }
    const chao = !cabe && !p.e && J.tocado(x, y, true); if (chao && chao.r === p.r) { const s = Math.sign(x - p.x), q = J.anda(p, s, Math.abs(x - p.x)); plano = [{ r: q.r, x: q.x }]; batida = s; alem = { x: chao.x }; segue = true; vx = vy = 0; marca(q.x, J.xy(q)[1] - PE); dica.classList.add('fora'); return; }
    if (!cabe) { plano = []; som.toca('bloqueio'); marca(x, y, true); avisa('', segue ? 'Daqui não se vê um caminho até lá.' : 'O caminho até lá não está todo na tela.', 2200); return; }
    if (comecou) dica.classList.add('fora'); plano = etapas; segue = true; vx = vy = 0; const f = d.e ? J.xy(J.seguir(p, J.rota(p, d), 1e9)) : J.xy(d); marca(f[0], f[1] - PE);
  }
  function espia() { if (longe || tempoLonge > 0 || $('luneta').disabled || $('luneta').hidden || acabou) return; zPerto = z; tempoLonge = 4200; $('luneta').disabled = true; som.toca('luneta'); tela.focus({ preventScroll: true }); }
  function aproxima(k, px, py) { if (longe) return; const n = lim(z * k, zMin(), zMax()), r = tela.getBoundingClientRect(), dx = px - r.left - L / 2, dy = py - r.top - A / 2; cx += dx / z - dx / n; cy += dy / z - dy / n; z = n; }
  tela.addEventListener('pointerdown', e => { if (e.target.closest('button,#fim') || e.button) return; tela.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); vx = vy = 0; toqueEm = dedos.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; });
  tela.addEventListener('pointermove', e => {
    const d = dedos.get(e.pointerId); if (!d) return; if (toqueEm && Math.hypot(e.clientX - toqueEm.x, e.clientY - toqueEm.y) < 10) return; const dx = e.clientX - d.x, dy = e.clientY - d.y, dt = Math.max(1, e.timeStamp - d.t); toqueEm = null; tela.classList.add('pega');
    if (dedos.size === 1) { segue = false; cx -= dx / z; cy -= dy / z; vx = vx * .6 + dx / z / dt * .4; vy = vy * .6 + dy / z / dt * .4; } else if (dedos.size === 2) { const o = [...dedos.entries()].find(([i]) => i !== e.pointerId)[1], a = Math.hypot(d.x - o.x, d.y - o.y), b = Math.hypot(e.clientX - o.x, e.clientY - o.y); if (a > 10) aproxima(b / a, (e.clientX + o.x) / 2, (e.clientY + o.y) / 2); vx = vy = 0; }
    Object.assign(d, { x: e.clientX, y: e.clientY, t: e.timeStamp });
  });
  const solta = e => { const d = dedos.get(e.pointerId); if (!d) return; dedos.delete(e.pointerId); if (e.timeStamp - d.t > 80) vx = vy = 0; if (!dedos.size) tela.classList.remove('pega'); if (toqueEm && e.type === 'pointerup' && e.timeStamp - toqueEm.t < 600) toca(toqueEm.x, toqueEm.y); toqueEm = null; };
  tela.addEventListener('pointerup', solta); tela.addEventListener('pointercancel', solta);
  tela.addEventListener('wheel', e => { if (e.target.closest('#fim')) return; e.preventDefault(); if (e.ctrlKey || e.metaKey) aproxima(Math.exp(-e.deltaY * .01), e.clientX, e.clientY); else { segue = false; vx = vy = 0; cx += e.deltaX / z; cy += e.deltaY / z; } }, { passive: false });
  for (const t of ['pointerdown', 'pointerup', 'click', 'keydown']) addEventListener(t, som.acorda, true);
  const botao = $('som'), notas = $('musica'), pinta = () => { botao.setAttribute('aria-pressed', String(!som.mudo)); notas.setAttribute('aria-pressed', String(!som.semMusica && !som.mudo)); }; pinta(); botao.addEventListener('click', () => { som.alterna(); pinta(); som.toca('estrela'); tela.focus({ preventScroll: true }); });
  notas.addEventListener('click', () => { if (som.mudo) { som.alterna(); if (som.semMusica) som.alternaMusica(); } else som.alternaMusica(); pinta(); tela.focus({ preventScroll: true }); });
  addEventListener('keydown', e => {
    if (!$('cidade').hidden) { if (e.key === 'Escape') fechaMapa(); return; } if (acabou || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^Arrow/.test(e.key)) { e.preventDefault(); teclas.add(e.key); segue = true; alvo.className = ''; } else if (/^l$/i.test(e.key)) espia(); else if (/^m$/i.test(e.key) && !$('abre').hidden) abreMapa(); else if (['+', '=', '-'].includes(e.key)) { const r = tela.getBoundingClientRect(); aproxima(e.key === '-' ? .8 : 1.25, r.left + L / 2, r.top + A / 2); }
  });
  addEventListener('keyup', e => teclas.delete(e.key)); addEventListener('blur', () => teclas.clear()); document.addEventListener('visibilitychange', () => { som.pausa(document.hidden); teclas.clear(); antes = 0; }); document.addEventListener('gesturestart', e => e.preventDefault());
  acha.addEventListener('click', () => { segue = true; vx = vy = 0; tela.focus({ preventScroll: true }); });
  // Mapa da cidade inteira: só depois dos quatro cachos de uva.
  const cidade = $('cidade'), rolo = $('rolo'), folha = $('folha');
  function amplia(sim, u = .5, v = .5) { rolo.classList.toggle('perto', sim); if (sim) { folha.scrollLeft = u * rolo.offsetWidth - folha.clientWidth / 2; folha.scrollTop = v * rolo.offsetHeight - folha.clientHeight / 2; } }
  function abreMapa() {
    teclas.clear(); plano = []; const q = $('trilhas'), g = q.getContext('2d'); q.width = Math.round(LARG * .4); q.height = Math.round(ALT * .4); cenario.pinta(g, 0, 0, LARG, ALT, .4); g.setTransform(.4, 0, 0, .4, 0, 0); M.portas.forEach(([c, r], i) => Pecas.porta((c + 1) * 500, M.alturaPiso[r * COLS + c] - 6, +obras.has(i), 1)); g.setTransform(1, 0, 0, 1, 0, 0); D.usa(G);
    rolo.querySelector('i')?.remove(); const [x, y] = J.xy(p), e = document.createElement('i'); e.className = 'ela'; e.style.left = x / LARG * 100 + '%'; e.style.top = (y - 70) / ALT * 100 + '%'; rolo.append(e); cidade.hidden = false; amplia(false); $('fecha').focus({ preventScroll: true });
  }
  function fechaMapa() { cidade.hidden = true; $('trilhas').width = $('trilhas').height = 1; tela.focus({ preventScroll: true }); }
  rolo.addEventListener('click', e => { const b = rolo.getBoundingClientRect(); amplia(!rolo.classList.contains('perto'), (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); }); $('abre').addEventListener('click', abreMapa); $('fecha').addEventListener('click', fechaMapa); $('luneta').addEventListener('click', espia);
  const ajuda = () => avisa('Vinhedo', `${toque ? 'Toque na rua ou em uma escada para andar.' : 'Use as setas para andar e usar as escadas.'} Ache as chaves douradas, abra as portas douradas e vá do portal até o Cristo Redentor!`);
  $('continua').addEventListener('click', () => { acabou = false; festa = performance.now() + 6000; fim.hidden = true; tela.focus({ preventScroll: true }); });
  $('denovo').addEventListener('click', () => { abreLabirinto(); plano = []; acabou = comecou = venceu = false; saiu = true; festa = tempoLonge = espera = batida = ms = 0; alem = null; segue = true; lado = 1; alvo.hidden = fim.hidden = true; ajuda(); tela.focus(); });
  const mede = () => { if (longe) { z = zPerto; longe = tempoLonge = 0; $('lente').style.opacity = 0; setTimeout(recarrega, 9000); } const k = L ? z / zMin() : 1.15, dpr = Math.min(devicePixelRatio || 1, 2); L = tela.clientWidth; A = tela.clientHeight; if (!L) return; z = zMin() * k; vista.width = Math.round(L * dpr); vista.height = Math.round(A * dpr); const e = lim(zMin() * 1.15 * dpr, .5, 1.2); if (Math.abs(e - escala) > .05) { escala = e; ladrilhos.clear(); } };

  // Guarda a partida quando a página recebe uma versão nova.
  const hot = window.claude?.hot; hot?.snapshot?.(() => { const q = p.e ? { r: p.e.r, x: p.e.xb } : p; return { v: 1, semente: M.semente, obras: [...obras.keys()], achou: [...achou], visitou: [...visitou], passou: [...passou], cenas: [...gente.vistas], r: q.r, x: q.x, ms, comecou, venceu }; });
  function comeca(d) {
    for (const t of Object.keys(Pecas.ITEM)) ICONE[t] = Pecas.icone(t); for (const i of document.querySelectorAll('img[data-item]')) i.src = ICONE[i.dataset.item]; abreLabirinto(d?.v === 1 ? d.semente : undefined);
    if (d?.v === 1) { for (const i of d.obras) if (M.portas[i]) { obras.set(i, -1e9); const [c, r] = M.portas[i]; J.abrir(r * COLS + c); } for (const [a, s] of [[d.achou, achou], [d.visitou, visitou], [d.passou, passou], [d.cenas, gente.vistas]]) for (const i of a) s.add(i); p = { r: d.r, x: d.x }; ms = d.ms; comecou = d.comecou; venceu = d.venceu; saiu = !J.chegou(p); [cx, cy] = J.xy(p); conta(); }
    if (!comecou) ajuda(); else dica.classList.add('fora'); new ResizeObserver(mede).observe(tela); mede(); tela.focus({ preventScroll: true }); requestAnimationFrame(quadro);
    if (/[?&]teste/.test(location.search)) globalThis.TESTE = { get p() { return p; }, set p(v) { p = v; }, get M() { return M; }, get J() { return J; }, abreLabirinto, abreMapa, achou, conta, tira: () => ladrilhos.clear() };
  }
  // As placas são desenhadas com letras próprias: espera por elas, mas não para sempre.
  const letras = ['Lobster', 'Abril Fatface', 'Chango', 'Cinzel', 'Josefin Sans'].map(f => document.fonts.load(`20px "${f}"`, 'Vinhedo')), prontas = Promise.all(letras).catch(() => {}); let no = false;
  Promise.race([prontas, new Promise(r => setTimeout(r, 3500))]).then(() => { if (hot?.ready) hot.ready(comeca); else comeca(hot?.data); no = true; }); prontas.then(() => { if (no && cenario) { ladrilhos.clear(); pintaMini(); } });
}
