// Escadas, bloqueios, portas douradas e tudo o que se recolhe nos becos.
{
  const D = Desenho, { R, C, O, P, L, T, em, K, ale } = D, OURO = '#ffc928', OURO2 = '#e09a1a';
  const brilho = (x, y, r, t) => { const s = r * (.6 + .4 * Math.sin(t * 4 + x)); P(`M${x} ${y - s}L${x + s * .25} ${y - s * .25}L${x + s} ${y}L${x + s * .25} ${y + s * .25}L${x} ${y + s}L${x - s * .25} ${y + s * .25}L${x - s} ${y}L${x - s * .25} ${y - s * .25}Z`, '#fffbe0', 1.4); };
  function escada(xb, yb, xt, yt, tipo) { // do piso de baixo ao de cima, na frente das lojas
    if (xb === xt) { const f = ['#d9a05a', '#fff3d0', '#c9803f'][tipo % 3]; D.g.fillStyle = 'rgba(40,20,30,.2)'; D.g.fillRect(xb - 18, yt - 20, 52, yb - yt + 14); for (let y = yb - 18; y > yt - 34; y -= 21) R(xb - 22, y - 4, 44, 8, f, 2.4, 2); for (const a of [-29, 21]) R(xb + a, yt - 56, 9, yb - yt + 52, f, 2.8, 3); return; }
    const s = Math.sign(xt - xb), n = 14, w = Math.abs(xt - xb) / n, h = (yb - yt) / n, f = ['#b8573a', '#8f8a7a', '#8a5a2e'][tipo % 3], c = ['#e08a6a', '#d9d2bc', '#d9964a'][tipo % 3], X = i => xb + s * w * i, Y = i => yb - 8 - h * i;
    P(`M${xb - s * 14} ${yb + 2}L${xt + s * 6} ${yt + 6}V${yt + 44}L${xb + s * 30} ${yb + 2}Z`, f, 3); for (let i = 0; i < n; i++) R(Math.min(X(i), X(i + 1)), Y(i + 1), w, h + 6, c, 2.2);
    P(`M${X(0)} ${Y(0) - 58}L${X(n)} ${Y(n) - 58}`, null, 8); for (let i = 0; i <= n; i += 2) L(X(i), Y(i) - 4, X(i), Y(i) - 58, 3); P(`M${X(0)} ${Y(0) - 58}L${X(n)} ${Y(n) - 58}`, null, 4, OURO);
  }
  const BLOQUEIO = [
    (x, y) => { for (const a of [-60, 52]) { R(x + a, y - 122, 10, 122, '#2f5a48', 2.8); C(x + a + 5, y - 127, 9, OURO, 2.6); } for (let i = 0; i < 7; i++) { const a = x - 42 + i * 14; R(a - 3, y - 96, 6, 92, '#3f7a62', 2); P(`M${a - 6} ${y - 95}L${a} ${y - 112}L${a + 6} ${y - 95}Z`, OURO, 1.8); } for (const b of [-80, -24]) R(x - 52, y + b, 106, 8, '#2f5a48', 2.4); },
    (x, y) => { for (const a of [-46, 38]) R(x + a, y - 96, 9, 96, '#8a5a34', 2.6); for (const b of [-88, -48]) { R(x - 60, y + b, 122, 26, '#fff8ea', 2.8, 3); D.dentro(x - 60, y + b, 122, 26, () => { for (let i = 0; i < 6; i++) P(`M${x - 70 + i * 26} ${y + b + 26}l16 -26h12l-16 26z`, '#e0314f', 0); }); R(x - 60, y + b, 122, 26, null, 2.8, 3); } for (const a of [-42, 43]) C(x + a, y - 98, 9, '#ffb02e', 2.6); },
    (x, y) => { R(x - 62, y - 44, 124, 44, '#c9693f', 3, 4); R(x - 67, y - 52, 134, 13, '#e08a5a', 2.8, 4); D.arbusto(x - 58, y - 50, 112, '#4ca24a', '#ff9ac0'); em(x, y - 80, .8, () => D.arbusto(-46, 0, 90, '#58b052', '#fff')); },
  ];
  function porta(x, y, a, t) { // a: 0 fechada, 1 aberta. Todas as portas são douradas.
    const arco = r => `M${x - r} ${y}V${y - 122}A${r} ${r} 0 0 1 ${x + r} ${y - 122}V${y}`; P(arco(68) + `H${x + 46}V${y - 122}A46 46 0 0 0 ${x - 46} ${y - 122}V${y}Z`, '#f3e3bf', 3.6);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) L(x + s * 46, y - 24 - i * 24, x + s * 68, y - 24 - i * 24, 2); for (const k of [.6, 1.05, 2.09, 2.54]) L(x + Math.cos(k) * 46, y - 122 - Math.sin(k) * 46, x + Math.cos(k) * 68, y - 122 - Math.sin(k) * 68, 2); P(`M${x - 13} ${y - 194}h26l-6 32h-14z`, OURO, 2.8);
    const g = D.g; g.save(); g.translate(x - 46, 0); g.scale(1 - a * .8, 1); g.translate(-(x - 46), 0); P(`M${x - 46} ${y}V${y - 122}A46 46 0 0 1 ${x + 46} ${y - 122}V${y}Z`, D.grad(y - 168, y, '#ffe27a', OURO, OURO2), 3.4); for (const b of [-23, 0, 23]) L(x + b, y - 4, x + b, y - 160 + Math.abs(b) * .3, 2, 'rgba(120,70,10,.55)'); for (const b of [-116, -28]) { R(x - 46, y + b, 92, 12, '#b8741a', 2.4); for (const q of [-34, 0, 34]) C(x + q, y + b + 6, 2.8, '#fff0b0', 1.2); }
    if (a < .3) { P(`M${x - 11} ${y - 72}v-12a11 11 0 0 1 22 0v12`, null, 8); P(`M${x - 11} ${y - 72}v-12a11 11 0 0 1 22 0v12`, null, 3.6, '#dfe4e6'); R(x - 19, y - 72, 38, 33, '#fff0b0', 3, 5); C(x, y - 58, 5, K, 0); P(`M${x - 3} ${y - 58}h6l2 12h-10z`, K, 0); em(x, y - 138, .5, () => D.cacho(0, 0, 1)); } g.restore();
    if (a < .3) { brilho(x + 34, y - 132, 8, t); brilho(x - 30, y - 40, 6, t + 2); }
  }
  const ITEM = {
    chave: () => { C(0, -52, 21, OURO, 3.6); C(0, -52, 9, '#fff8ea', 3); R(-6, -33, 12, 46, OURO, 3.4, 2); P('M6 -8h15v10h-15M6 5h11v9h-11', OURO, 3.2); C(-9, -60, 4, '#fff6c8', 0); },
    uva: () => D.cacho(0, -18, 1.35),
    chapeu: () => { P('M-28 -20q0 -34 28 -34t28 34z', '#f0cf7a', 3.4); O(0, -18, 48, 12, '#f0cf7a', 3.4); P('M-28 -24q28 9 56 0v-9q-28 9 -56 0z', '#e0314f', 2.6); },
    sombrinha: () => { L(0, -64, 0, 6, 7); P('M0 2q0 12 10 12t10 -10', null, 7); L(0, -64, 0, 6, 3, '#c98a4a'); P('M-46 -34Q-40 -76 0 -78Q40 -76 46 -34q-10 -9 -18 0q-9 -9 -18 0q-10 -9 -20 0q-9 -9 -18 0q-9 -8 -18 0z', '#e8569a', 3.4); },
    patins: () => { P('M-26 -12V-60H8V-40q26 2 26 28z', '#fff', 3.4); R(-28, -66, 38, 12, '#e8569a', 2.8, 3); R(-30, -14, 68, 8, '#5a5562', 2.6, 2); for (const a of [-20, 4, 28]) C(a, 2, 8, '#ff7a5a', 2.8); P('M-8 -40l14 -4M-6 -30l16 -4', null, 2.6, '#e8569a'); },
    luneta: () => { em(0, -30, 1, () => { D.g.rotate(-.5); R(-44, -8, 30, 16, OURO, 3, 3); R(-16, -11, 30, 22, '#8a5a34', 3, 3); R(12, -15, 34, 30, OURO, 3, 4); O(46, 0, 5, 15, '#bfe9f2', 2.8); }); },
    giz: () => { for (const [a, f, r] of [[-16, '#fff', -.25], [2, '#ff9ac0', 0], [20, '#9fd4ec', .25]]) em(a, 0, 1, () => { D.g.rotate(r); R(-7, -56, 14, 56, f, 3, 5); }); },
  };
  const achado = (tipo, x, y, t) => { const g = D.g; g.save(); g.globalAlpha = .4; O(x, y, 30, 7, '#2b1b15', 0); g.restore(); const q = 14 + Math.sin(t * 2.6 + x) * 6; if (tipo === 'chave' || tipo === 'uva') { g.save(); const r = g.createRadialGradient(x, y - 50, 4, x, y - 50, 78); r.addColorStop(0, 'rgba(255,240,150,.85)'); r.addColorStop(1, 'rgba(255,240,150,0)'); g.fillStyle = r; g.fillRect(x - 80, y - 130, 160, 160); g.restore(); } em(x, y - q, .92, ITEM[tipo]); brilho(x + 32, y - 78, 9, t); brilho(x - 34, y - 34, 7, t + 1.7); };
  const icone = (tipo, n = 72) => { const c = document.createElement('canvas'), antes = D.g; c.width = c.height = n * 2; D.usa(c.getContext('2d')); D.g.translate(n, n * 1.42); D.g.scale(n / 52, n / 52); ITEM[tipo](); if (antes) D.usa(antes); return c.toDataURL(); };
  globalThis.Pecas = { escada, bloqueio: (k, x, y) => BLOQUEIO[k](x, y), porta, achado, ITEM, icone, brilho };
}
