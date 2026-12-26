// Sorteia o labirinto de uma partida, sem nada de tela: a mesma semente dá sempre o mesmo labirinto.
// Adaptado do Labirinto original: aqui não há muros nem picaretas, e todas as chaves e portas são douradas.
// Qualquer chave abre qualquer porta. As três portas ficam em fila no caminho certo e há sempre uma chave
// antes de cada uma, então nenhuma ordem de jogo deixa a menina presa.
globalThis.Sorteio = (cidade, semente, TIPOS = 36) => {
  const COLS = cidade.colunas, ROWS = cidade.andares, N = COLS * ROWS, CW = 500, alt = cidade.alturaPiso;
  const BECOS = 14, CAMINHO = [27, 36], VOLTA = [46, 74];
  const id = (c, r) => r * COLS + c, cel = i => [i % COLS, Math.floor(i / COLS)], livre = i => alt[i] != null, S = id(...cidade.inicio), T = id(...cidade.chegada);
  let R; const semear = a => { R = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const um = l => l[Math.floor(R() * l.length)], mistura = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

  // Nenhuma escada sobe na frente de um ponto de Vinhedo e nenhuma porta fica no meio de um deles.
  const semPorta = new Set(), semEscada = new Set();
  for (const p of cidade.pontos) for (let k = 0; k < p.w; k++) { semEscada.add(id(p.c + k, p.r)); if (k < p.w - 1) semPorta.add(id(p.c + k, p.r)); }
  const E = [], ponta = Array.from({ length: N }, () => [-1, -1, -1, -1]); // direita, esquerda, baixo, cima
  const cabe = (a, b, v) => { ponta[a][v ? 2 : 0] = ponta[b][v ? 3 : 1] = E.length; E.push([a, b, v]); };
  for (let i = 0; i < N; i++) if (livre(i)) { if (i % COLS < COLS - 1 && livre(i + 1)) cabe(i, i + 1, 0); if (i + COLS < N && livre(i + COLS) && !semEscada.has(i + COLS)) cabe(i, i + COLS, 1); }
  const usada = new Uint8Array(E.length), certo = new Uint8Array(E.length), total = alt.filter(y => y != null).length;
  const grau = new Uint8Array(N), pai = new Int16Array(N), prof = new Int16Array(N), liga = new Int16Array(N), fila = new Int16Array(N);
  let pontas, verticais, retas;
  const reta = i => ponta[i][3] >= 0 && usada[ponta[i][3]] && ponta[i][2] >= 0 && usada[ponta[i][2]] ? 1 : 0;
  function troca(e, v) { // põe ou tira uma ligação, mantendo as contagens em dia
    const [a, b, vert] = E[e]; if (vert) { retas -= reta(a) + reta(b); verticais += v ? 1 : -1; }
    for (const q of [a, b]) { const conta = q !== S && q !== T; if (conta && grau[q] === 1) pontas--; grau[q] += v ? 1 : -1; if (conta && grau[q] === 1) pontas++; }
    usada[e] = v; if (vert) retas += reta(a) + reta(b);
  }
  function enraiza() { // árvore vista a partir do início
    let n = 1; fila[0] = S; pai[S] = -1; prof[S] = 0;
    for (let k = 0; k < n; k++) { const i = fila[k]; for (const e of ponta[i]) if (e >= 0 && usada[e]) { const j = E[e][0] === i ? E[e][1] : E[e][0]; if (j !== pai[i]) { pai[j] = i; prof[j] = prof[i] + 1; liga[j] = e; fila[n++] = j; } } }
    certo.fill(0); for (let i = T; i !== S; i = pai[i]) certo[liga[i]] = 1;
  }
  function traca() { // árvore ao acaso, ajustada aos poucos até ter o número certo de becos e o caminho do tamanho certo
    usada.fill(0); grau.fill(0); pontas = verticais = retas = 0; const p = [...Array(N).keys()], raiz = x => p[x] === x ? x : (p[x] = raiz(p[x]));
    for (const [, e] of E.map((x, i) => [R() + x[2] * .35, i]).sort((a, b) => a[0] - b[0])) { const a = raiz(E[e][0]), b = raiz(E[e][1]); if (a !== b) { p[a] = b; troca(e, 1); } }
    if (usada.reduce((n, v) => n + v, 0) !== total - 1) throw Error('cidade com um pedaço isolado');
    enraiza(); const meio = (CAMINHO[0] + CAMINHO[1]) / 2, custo = () => 4 * Math.abs(pontas - BECOS) + .5 * Math.abs(prof[T] - meio) + .3 * Math.abs(verticais - total * .34) + .8 * retas;
    let agora = custo(); const VEZES = 9000, volta = [];
    for (let k = 0; k < VEZES; k++) {
      const e = Math.floor(R() * E.length); if (usada[e]) continue; volta.length = 0; let [a, b] = E[e];
      while (a !== b) if (prof[a] > prof[b]) { volta.push(liga[a]); a = pai[a]; } else { volta.push(liga[b]); b = pai[b]; }
      const x = um(volta); troca(x, 0); troca(e, 1); enraiza();
      const novo = custo(), calor = 3 * (1 - k / VEZES) + .01; if (novo <= agora || R() < Math.exp((agora - novo) / calor)) agora = novo; else { troca(e, 0); troca(x, 1); enraiza(); }
    }
    return pontas === BECOS && prof[T] >= CAMINHO[0] && prof[T] <= CAMINHO[1];
  }
  const alem = i => { const v = new Uint8Array(N); v[i] = 1; for (let k = 0; k < total; k++) { const j = fila[k]; if (j !== S && v[pai[j]]) v[j] = 1; } return v; }; // tudo o que fica depois de i
  const longe = de => { const o = new Int16Array(N).fill(-1), f = [de]; o[de] = 0; for (const i of f) for (const e of ponta[i]) if (e >= 0 && usada[e]) { const j = E[e][0] === i ? E[e][1] : E[e][0]; if (o[j] < 0) { o[j] = o[i] + 1; f.push(j); } } return o; };
  const funda = a => prof[a] > prof[a + 1] ? a : a + 1;
  function distribui() { // três portas no caminho certo e uma chave antes de cada uma; null quando este traçado não serve
    const becos = []; for (let i = 0; i < N; i++) if (livre(i) && grau[i] === 1 && i !== S && i !== T) becos.push(i);
    const boas = E.filter(([a, , v], e) => certo[e] && !v && alt[a] === alt[a + 1] && !semPorta.has(a)).map(([a]) => ({ a, q: prof[funda(a)] / prof[T] })), trios = [];
    for (const x of boas) for (const y of boas) for (const w of boas) if (x.q >= .14 && x.q <= .45 && y.q >= x.q + .14 && w.q >= y.q + .12 && w.q <= .97) trios.push([x.a, y.a, w.a]);
    for (const trio of mistura(trios).slice(0, 40)) {
      const depois = trio.map(a => alem(funda(a))), zona = i => depois.reduce((n, v) => n + v[i], 0), z = [0, 1, 2].map(k => becos.filter(b => zona(b) === k)); if (z[0].length < 3 || !z[1].length || !z[2].length) continue;
      const D = new Map([S, ...trio, ...z.flat()].map(i => [i, longe(i)])), d = (a, b) => D.get(a)[b], voltas = [];
      for (const a of z[0]) for (const b of z[1]) for (const c of z[2]) { if (d(a, trio[0]) < 3 || d(b, trio[1]) < 3 || d(c, trio[2]) < 2) continue; const n = d(S, a) + d(a, trio[0]) + d(trio[0], b) + d(b, trio[1]) + d(trio[1], c) + d(c, trio[2]) + d(trio[2], T); if (n >= VOLTA[0] && n <= VOLTA[1]) voltas.push([a, b, c, n]); }
      if (!voltas.length) continue; const v = um(voltas); return { becos, portas: trio, chaves: v.slice(0, 3), passos: v[3] };
    }
    return null;
  }
  let P = null, tentativa = 0; for (; !P; tentativa++) { if (tentativa > 400) throw Error('sorteio sem saída'); semear(semente ^ Math.imul(tentativa, 0x9E3779B1)); if (traca()) P = distribui(); }

  // Lojas genéricas: os trechos sem ponto de Vinhedo são cortados em lojas de um ou dois lugares, sem repetir o tipo.
  let lojas; do {
    lojas = []; for (let i = 0; i < N;) { if (!livre(i) || cidade.dono[i]) { i++; continue; } const dupla = i % COLS < COLS - 1 && livre(i + 1) && !cidade.dono[i + 1] && alt[i] === alt[i + 1] && !P.portas.includes(i) && R() < .8, [c, r] = cel(i); lojas.push({ c, r, w: dupla ? 2 : 1, vira: R() < .5 }); i += dupla ? 2 : 1; }
  } while (lojas.length > TIPOS); const tipos = mistura([...Array(TIPOS).keys()]); lojas.forEach((l, k) => { l.i = tipos[k]; });

  // O que há em cada beco: nenhum fica vazio.
  const lugar = new Map(P.chaves.map(b => [b, 'chave'])), resto = mistura(P.becos.filter(b => !P.chaves.includes(b))), dist = (a, b) => Math.hypot(a % COLS - b % COLS, (Math.floor(a / COLS) - Math.floor(b / COLS)) * .8);
  let uvas = null; for (let k = 0; k < 60; k++) { const g = mistura([...resto]).slice(0, 4); let q = 99; for (const a of g) for (const b of g) if (a !== b) q = Math.min(q, dist(a, b)); if (!uvas || q > uvas.q) uvas = { g, q }; } // bem espalhadas
  for (const b of uvas.g) lugar.set(b, 'uva'); const cedo = resto.filter(b => !lugar.has(b)).sort((a, b) => prof[a] - prof[b]), CENAS = mistura(['sanfona', 'pipoca', 'fogos']);
  [...mistura(['giz', 'patins', 'luneta']), ...mistura(['chapeu', 'sombrinha', CENAS[0], CENAS[1]])].forEach((t, i) => lugar.set(cedo[i], t)); // os mais úteis não ficam para o fim
  const achados = [], cenas = []; for (const b of P.becos) { const tipo = lugar.get(b), [c, r] = cel(b); (['sanfona', 'pipoca', 'fogos'].includes(tipo) ? cenas : achados).push({ tipo, x: c * CW + 250, y: alt[b] - 12, r }); }
  const escadas = E.filter(([, , v], e) => v && usada[e]).map(([, b]) => { // [coluna, andar de baixo, x do pé, x do topo]
    const [c, r] = cel(b), x = c * CW, q = R(), m = Math.floor(R() * 60), mao = x + (m < 30 ? 105 + m : 335 + m); return q < .55 ? [c, r, mao, mao] : q < .78 ? [c, r, x + 80, x + 420] : [c, r, x + 420, x + 80]; });
  const lados = E.filter(([a, , v], e) => usada[e] && !v && !P.portas.includes(a)).map(e => cel(e[0]));
  const grades = E.filter(([, , v], e) => !v && !usada[e]).map(([a]) => [...cel(a), Math.floor(R() * 3)]);
  return { ...cidade, semente, lojas, lados, escadas, portas: P.portas.map(cel), muros: [], grades, cenas, achados, passos: P.passos, caminho: prof[T], tentativas: tentativa };
};
