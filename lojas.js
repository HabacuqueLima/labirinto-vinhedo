// As lojas genéricas. Cada tipo diz o nome da placa, as cores e o que aparece na vitrine.
{
  const D = Desenho, { R, C, O, P, L, T, em, K, ale } = D;
  // Mercadorias: desenhadas com a base no ponto (0, 0), com uns 90 px de altura.
  const M = {
    remedio: c => { R(-15, -58, 30, 58, c, 2.6, 6); R(-11, -72, 22, 15, '#fff', 2.6, 3); R(-15, -44, 30, 26, '#fff', 2, 0); P('M-3 -40h6v6h6v6h-6v6h-6v-6h-6v-6h6z', '#e0314f', 0); },
    cruz: () => { P('M-13 -80h26v26h26v26h-26v26h-26v-26h-26v-26h26z', '#2fa35a'); P('M-7 -72h14v24h24v14h-24v24h-14v-24h-24v-14h24z', null, 2, '#c9ffd8'); },
    prato: c => { O(0, -40, 34, 34, '#fff8ea'); O(0, -40, 22, 22, c, 2); P('M-46 -70v22q0 6 5 6v38M-51 -70v18M-41 -70v18M46 -70q-10 14 -2 32v34', null, 4, '#8b8f99'); },
    sapato: c => { P('M-38 0V-34q14 10 26 2q16 20 44 18q10 2 8 14z', c); R(-38, -4, 78, 6, K, 0); P('M-8 -24l10 -6M0 -18l10 -6', null, 2.4, '#fff'); },
    bota: c => { P('M-22 0V-74H12V-30q26 2 28 18V0Z', c); R(-24, -78, 38, 12, '#fff3d0', 2.6, 3); R(-22, -5, 62, 6, K, 0); },
    pao: () => { P('M-38 -4q-10 -36 24 -38q34 -10 50 14q10 22 -4 24z', '#dd9a4a'); P('M-20 -36l8 16M0 -40l8 18M18 -36l6 14', null, 3, '#fff0c8'); },
    baguete: () => { for (const a of [-22, 0, 22]) em(a, 0, 1, () => { P('M-9 -10Q-12 -80 0 -88Q12 -80 9 -10Z', '#d99344', 2.6); P('M-6 -66l10 6M-7 -48l12 6M-7 -30l12 6', null, 2.4, '#ffe7b0'); }); P('M-38 0L-32 -34H32L38 0Z', '#b57a43'); },
    livros: c => { let x = -38; for (const [w, h, f] of [[14, 70, c], [11, 60, '#2f5f9f'], [16, 76, '#d9962e'], [10, 64, '#7a4fb0'], [15, 70, '#c9302c'], [10, 58, '#2f8a7a']]) { R(x, -h, w, h, f, 2.2, 1); R(x + 2, -h + 9, w - 4, 6, '#fff3d0', 0); x += w; } },
    garrafa: c => { P('M-12 0V-50q0 -10 6 -16v-20h12v20q6 6 6 16V0Z', c); R(-12, -40, 24, 22, '#fff3d0', 2); },
    lata: c => { for (const [x, y] of [[-20, 0], [20, 0], [0, -36]]) { R(x - 17, y - 36, 34, 36, c, 2.4, 3); R(x - 17, y - 26, 34, 15, '#fff3d0', 1.8); C(x, y - 18, 4.5, '#e0314f', 0); } },
    carne: () => { P('M-36 -30Q-30 -70 6 -64Q42 -58 34 -24Q20 4 -10 -6Q-38 -4 -36 -30Z', '#d8504e'); P('M-24 -30Q-18 -54 6 -50Q28 -44 22 -26Q12 -12 -8 -18Q-24 -14 -24 -30Z', '#f08a80', 0); C(8, -38, 8, '#fff3e4', 2); },
    linguica: () => { L(-40, -84, 40, -84, 3); for (const a of [-26, 0, 26]) { L(a, -84, a, -72, 2); for (const b of [0, 1]) O(a, -58 + b * 30, 9, 16, '#b8433a', 2.4); } },
    lapis: () => { let i = 0; for (const f of ['#e0314f', '#ffd23a', '#2f7fe0', '#2fa35a']) { em(-24 + i * 16, 0, 1, () => { R(-6, -66, 12, 66, f, 2.2); P('M-6 -66L0 -84L6 -66Z', '#f3d9a4', 2.2); }); i++; } R(-34, -34, 66, 34, '#7a4fb0', 2.6, 4); },
    caderno: c => { R(-26, -70, 52, 70, c, 2.6, 4); for (let i = 0; i < 6; i++) L(-31, -62 + i * 11, -21, -62 + i * 11, 2.4, '#fff'); R(-12, -54, 30, 18, '#fff3d0', 2); },
    flores: c => { for (const [a, b] of [[-22, -62], [0, -76], [22, -62], [-10, -52], [12, -54]]) { L(0, -26, a, b, 2.4, '#3f8f3a'); for (let k = 0; k < 5; k++) C(a + Math.cos(k * 1.26) * 7, b + Math.sin(k * 1.26) * 7, 6, c, 1.6); C(a, b, 5, '#ffd23a', 1.4); } P('M-20 -32H20L14 0H-14Z', '#c9693f'); },
    sorvete: c => { P('M-18 -38L0 0L18 -38Z', '#dd9a4a'); L(-8, -36, 6, -14, 1.6); L(8, -36, -6, -14, 1.6); C(-10, -48, 14, c, 2.6); C(10, -48, 14, '#fff3d0', 2.6); C(0, -66, 14, '#8a4a2a', 2.6); C(0, -82, 5, '#e0314f', 2); },
    barbeiro: () => { R(-13, -78, 26, 70, '#fff'); D.dentro(-13, -78, 26, 70, () => { for (let i = 0; i < 7; i++) P(`M-15 ${-70 + i * 18}l30 -16v8l-30 16z`, i % 2 ? '#2f5f9f' : '#c9302c', 0); }); R(-13, -78, 26, 70, null); R(-17, -88, 34, 12, '#ffd23a', 2.6, 4); R(-17, -10, 34, 10, '#ffd23a', 2.6, 3); },
    tesoura: () => { P('M-12 -86L6 -34M12 -86L-6 -34', null, 7); P('M-12 -86L6 -34M12 -86L-6 -34', null, 3.4, '#cfd6dc'); C(-12, -18, 12, null, 6); C(12, -18, 12, null, 6); C(-12, -18, 12, null, 3, '#e0314f'); C(12, -18, 12, null, 3, '#e0314f'); },
    oculos: c => { C(-20, -34, 16, '#cdeef5', 5); C(20, -34, 16, '#cdeef5', 5); C(-20, -34, 16, null, 2.4, c); C(20, -34, 16, null, 2.4, c); L(-5, -36, 5, -36, 4); P('M-26 -40l8 -6M14 -40l8 -6', null, 2.4, '#fff'); },
    casinha: () => { R(-32, -46, 64, 46, '#dd9a4a'); P('M-42 -42L0 -82L42 -42Z', '#c9302c'); P('M-15 0V-18a15 15 0 0 1 30 0V0Z', K, 2); P('M-12 -52h24', null, 7, '#fff3d0'); },
    osso: () => { P('M-24 -30q-14 -12 -14 2q-10 12 6 14q4 10 12 0h32q8 10 12 0q16 -2 6 -14q0 -14 -14 -2z', '#fff8ea'); },
    urso: () => { C(-18, -76, 9, '#a8652f'); C(18, -76, 9, '#a8652f'); O(0, -24, 26, 25, '#a8652f'); C(0, -62, 23, '#b97a40'); O(0, -54, 11, 8, '#f3d9a4', 2); C(-8, -66, 2.6, K, 0); C(8, -66, 2.6, K, 0); C(0, -57, 3, K, 0); O(0, -22, 14, 14, '#f3d9a4', 2); },
    bola: c => { C(0, -30, 30, c); P('M-30 -30q30 -16 60 0M0 -60q-14 30 0 60M0 -60q14 30 0 60', null, 2.4); C(-10, -42, 5, 'rgba(255,255,255,.7)', 0); },
    trem: () => { R(-40, -34, 44, 22, '#2f7fe0', 2.6, 3); R(2, -60, 32, 48, '#e0314f', 2.6, 3); R(9, -52, 18, 16, '#ffe99a', 2); R(-34, -52, 12, 20, '#ffd23a', 2.4); for (const a of [-28, -6, 18]) C(a, -9, 9, '#ffd23a', 2.6); },
    relogio: c => { C(0, -44, 34, c); C(0, -44, 26, '#fff8ea', 2.4); for (let i = 0; i < 12; i++) C(Math.cos(i * .5236) * 21, -44 + Math.sin(i * .5236) * 21, 1.8, K, 0); L(0, -44, 0, -60, 3.4); L(0, -44, 11, -38, 3.4); R(-20, -9, 40, 9, c, 2.4, 3); },
    camisa: c => { P('M-14 -82L-40 -66L-32 -46L-22 -52V0H22V-52L32 -46L40 -66L14 -82Q0 -70 -14 -82Z', c); P('M-14 -30h28', null, 3, 'rgba(255,255,255,.6)'); },
    vestido: c => { L(0, -92, 0, -84); P('M-12 -86L-16 -52L-34 0H34L16 -52L12 -86Q0 -74 -12 -86Z', c); P('M-16 -52H16', null, 4, '#ffd23a'); for (let i = 0; i < 5; i++) C(-20 + i * 10, -16 - (i % 2) * 12, 3, 'rgba(255,255,255,.75)', 0); },
    maquina: () => { R(-34, -82, 68, 82, '#f4f6f4', 3, 6); L(-34, -64, 34, -64, 2.4); C(22, -73, 4.5, '#e0314f', 2); R(-28, -78, 26, 9, '#cfd6dc', 1.8); C(0, -32, 23, '#cfd6dc'); C(0, -32, 17, '#6fc4e0', 2.4); P('M-14 -30q8 -8 14 0t14 0', null, 2.6, '#fff'); },
    cofre: () => { R(-36, -76, 72, 72, '#6a7682', 3.4, 6); R(-28, -68, 56, 56, '#8a97a3', 2.4, 4); C(0, -40, 15, '#ffd23a'); for (let i = 0; i < 4; i++) L(0, -40, Math.cos(i * 1.57 + .4) * 21, -40 + Math.sin(i * 1.57 + .4) * 21, 3.6); },
    moedas: () => { for (let j = 0; j < 3; j++) for (let i = 0; i < 3 + j; i++) O(-26 + j * 26, -6 - i * 9, 13, 6, '#ffd23a', 2.2); },
    carta: c => { R(-34, -52, 68, 46, c, 2.8, 3); P('M-34 -50L0 -24L34 -50', null, 2.6); C(20, -16, 5, '#e0314f', 1.6); },
    pacote: () => { R(-34, -56, 68, 56, '#c99355', 2.8); R(-7, -56, 14, 56, '#e9c98a', 2); R(12, -24, 16, 14, '#fff3d0', 1.8); },
    xicara: c => { P('M-26 -44H22V-18q0 14 -14 14h-20q-14 0 -14 -14z', c); P('M22 -38q18 0 14 14q-4 10 -14 8', null, 5); P('M22 -38q18 0 14 14q-4 10 -14 8', null, 2, c); O(-2, -3, 36, 5, '#fff8ea', 2.4); P('M-12 -54q-8 -10 0 -18t0 -16M8 -54q-8 -10 0 -18t0 -16', null, 3, 'rgba(255,255,255,.8)'); },
    lanche: () => { P('M-36 -40q0 -30 36 -30t36 30z', '#dd9a4a'); for (const a of [-16, 0, 16]) O(a, -56, 3.4, 2, '#fff3d0', 0); P('M-40 -40q10 10 20 0t20 0t20 0t20 0v6h-80z', '#6ab84a', 2.4); R(-36, -32, 72, 12, '#7a3f22', 2.4, 5); R(-36, -20, 72, 16, '#dd9a4a', 2.6, 7); },
    bolo: c => { R(-36, -34, 72, 30, c); R(-25, -60, 50, 26, '#fff3d0'); P('M-36 -34q9 14 18 0t18 0t18 0t18 0', '#fff8ea', 2.2); P('M-25 -60q8 12 17 0t16 0t17 0', c, 2.2); C(0, -67, 7, '#e0314f', 2.2); O(0, -2, 44, 5, '#cfd6dc', 2.4); },
    doce: c => { L(0, -30, 0, 0, 5, '#fff'); C(0, -52, 25, c); P('M0 -52q10 -8 14 4t-16 14t-22 -16t24 -18', null, 3.6, '#fff'); },
    martelo: () => { em(-14, 0, 1, () => { R(-5, -64, 10, 64, '#c99355', 2.4, 2); P('M-22 -80h34q12 4 12 16h-46z', '#8b8f99'); }); em(24, 0, 1, () => { R(-6, -78, 12, 40, '#cfd6dc', 2.4, 4); R(-8, -40, 16, 40, '#e0314f', 2.4, 5); }); },
    latatinta: c => { R(-24, -52, 48, 52, '#dfe4e6', 2.8, 3); R(-24, -40, 48, 28, c, 2.2); P('M-24 -52q24 -36 48 0', null, 2.6); P('M-24 -52h30v14q-5 8 -10 0v-6h-20z', c, 2.2); },
    poltrona: c => { P('M-34 -34V-66q0 -18 18 -18h32q18 0 18 18v32z', c); P('M-44 -8V-42q0 -10 10 -10t10 10v16h48v-16q0 -10 10 -10t10 10v34z', c); L(-32, -8, -34, 0, 5); L(32, -8, 34, 0, 5); },
    abajur: c => { L(0, -52, 0, -6, 5, '#8a5a34'); O(0, -4, 18, 5, '#8a5a34', 2.4); P('M-16 -86H16L30 -48H-30Z', c); },
    violao: () => { R(-5, -92, 10, 50, '#5a3420', 2.4); P('M0 -52q22 -2 16 18q16 30 -16 32q-32 -2 -16 -32q-6 -20 16 -18z', '#d9803a'); C(0, -24, 7, K, 0); L(0, -90, 0, -10, 1.4, '#fff3d0'); },
    tambor: c => { R(-30, -44, 60, 40, c); O(0, -44, 30, 9, '#fff8ea'); P('M-30 -36l15 28l15 -28l15 28l15 -28', null, 2.2, '#ffd23a'); P('M-34 -70l30 24M34 -70l-30 24', null, 4, '#c99355'); },
    bicicleta: c => { C(-28, -22, 21, null, 5); C(28, -22, 21, null, 5); C(-28, -22, 21, null, 1.6, '#cfd6dc'); C(28, -22, 21, null, 1.6, '#cfd6dc'); P('M-28 -22L-12 -56H16L28 -22M-12 -56L2 -22H-28M2 -22L16 -56M16 -56l-2 -14h12M-12 -56l-4 -10h-9h16', null, 5); P('M-28 -22L-12 -56H16L28 -22M-12 -56L2 -22H-28M2 -22L16 -56', null, 2.6, c); },
    frutas: c => { for (const [a, b] of [[-26, -36], [-9, -38], [9, -38], [26, -36], [-17, -50], [0, -53], [17, -50]]) C(a, b, 11, c, 2.2); R(-42, -32, 84, 32, '#c99355'); L(-42, -16, 42, -16, 2); },
    barril: () => D.barril(0, 0, 1),
    uva: () => D.cacho(0, -30, 1.1),
    novelo: c => { C(0, -26, 26, c); P('M-22 -36q22 -16 44 4M-26 -24q26 -12 50 8M-18 -8q12 -26 34 -32M22 -10q16 10 26 8', null, 2.4, 'rgba(255,255,255,.75)'); L(-20, -66, 6, -34, 4, '#c99355'); C(-20, -66, 4, '#ffd23a', 1.8); },
    costura: () => { R(-42, -10, 84, 10, '#a8652f', 2.6, 2); P('M-34 -10v-14h40v-22h-36q-8 0 -8 -12t10 -12h54v60z', '#2f3d4a'); C(38, -52, 11, '#ffd23a', 2.4); L(-28, -46, -28, -16, 2.6, '#8b8f99'); },
    secador: c => { P('M-34 -76h34a19 19 0 0 1 0 38h-34q-6 -19 0 -38z', c); P('M-8 -40l6 38h16l-4 -40z', c); C(2, -57, 8, '#fff3d0', 2.2); },
    esmalte: c => { let i = 0; for (const f of [c, '#ff8fb8', '#7a4fb0']) { R(-34 + i * 24, -34, 20, 34, f, 2.4, 5); R(-29 + i * 24, -58, 10, 24, K, 1.6, 2); i++; } },
    vaso: c => { P('M-14 -82H14L10 -66Q36 -44 22 -8Q18 0 0 0T-22 -8Q-36 -44 -10 -66Z', c); P('M-27 -40q9 -9 18 0t18 0t18 0', null, 3.4, '#fff3d0'); },
    tv: () => { R(-42, -70, 84, 56, '#2f3d4a', 3, 5); R(-35, -63, 70, 42, '#6fc4e0', 2); P('M-35 -30l20 -18l14 12l12 -8l24 16v7h-70z', '#5fae52', 0); R(-14, -14, 28, 14, '#2f3d4a', 2.4); },
    fone: c => { P('M-28 -30a28 30 0 0 1 56 0', null, 9); P('M-28 -30a28 30 0 0 1 56 0', null, 4, c); R(-38, -36, 18, 34, c, 2.6, 7); R(20, -36, 18, 34, c, 2.6, 7); },
    halter: () => { R(-34, -24, 68, 8, '#8b8f99', 2.4); for (const a of [-40, 28]) R(a, -40, 12, 40, '#2f3d4a', 2.6, 4); for (const a of [-50, 40]) R(a, -33, 10, 26, '#e0314f', 2.4, 3); },
    chave: () => { C(0, -64, 17, '#ffc928'); C(0, -64, 7, '#fff3d0', 2.4); R(-4.5, -48, 9, 46, '#ffc928', 2.4); P('M4 -20h13v8h-13M4 -7h10v7h-10', '#ffc928', 2.4); },
    jornal: () => { R(-28, -74, 56, 74, '#fff8ea', 2.6); T('NOTÍCIAS', 0, -64, 11, 'Abril Fatface', K); R(-22, -54, 24, 20, '#9fc4d8', 1.8); for (let i = 0; i < 4; i++) L(6, -52 + i * 6, 22, -52 + i * 6, 1.8, '#8b8078'); for (let i = 0; i < 4; i++) L(-22, -26 + i * 6, 22, -26 + i * 6, 1.8, '#8b8078'); },
    revista: c => { R(-22, -62, 44, 62, c, 2.6, 2); R(-17, -57, 34, 11, '#fff3d0', 0); C(0, -24, 12, '#ffd23a', 2); },
    mala: c => { P('M-14 -58v-12h28v12', null, 5); R(-36, -58, 72, 54, c, 3, 7); L(-20, -58, -20, -4, 3); L(20, -58, 20, -4, 3); C(0, -36, 5, '#ffd23a', 2); },
    globo: () => { C(0, -50, 29, '#5fb8dc'); P('M-20 -68q16 -8 18 6q-6 14 -20 8zM4 -44q18 -10 20 4q-10 18 -20 12z', '#6ab84a', 2); P('M-28 -74a38 38 0 1 0 56 0', null, 3, '#8a5a34'); R(-20, -8, 40, 8, '#8a5a34', 2.4, 3); },
    quadro: c => { R(-32, -78, 64, 62, '#d9a93a', 3); R(-24, -70, 48, 46, '#bfe6e4', 2); P('M-24 -36l16 -16l12 10l10 -8l10 12v14h-48z', c, 1.8); C(12, -58, 5, '#ffd23a', 1.6); },
  };
  const A = 'Abril Fatface', B = 'Lobster', J = 'Chango';
  // [nome, cor da fachada, cor da placa, toldo, segunda cor do toldo, fundo da vitrine, fonte, mercadorias (com cor)]
  const TIPOS = [
    ['Farmácia', '#e9efe6', '#2f8f57', '#2fa35a', '#fff', '#e6fff0', A, 'cruz remedio#2f7fe0 remedio#f08a2e remedio#7a4fb0'],
    ['Restaurante', '#8f3a2a', '#8f2430', '#c9302c', '#fff3d0', '#ffe3a8', B, 'prato#e07a4a garrafa#8f2430 prato#6ab84a'],
    ['Sapataria', '#b06a3a', '#5a3420', '#f08a2e', '#fff3d0', '#ffe9c0', A, 'sapato#c9302c bota#8a5a34 sapato#2f5f9f bota#7a4fb0'],
    ['Padaria', '#d9a45a', '#8a4a1e', '#ffd23a', '#fff', '#fff0c8', B, 'baguete pao bolo#f0a0b8 pao'],
    ['Livraria', '#2f5a5a', '#1f4a5f', '#2f8a7a', '#fff3d0', '#ffe3a8', A, 'livros#c9302c globo livros#2f8a7a'],
    ['Mercado', '#e8c65a', '#c9302c', '#c9302c', '#fff', '#fff6d8', J, 'lata#2f7fe0 frutas#e0314f garrafa#2fa35a lata#f08a2e'],
    ['Açougue', '#f0e6dc', '#a82a30', '#e0314f', '#fff', '#ffe6e0', A, 'linguica carne linguica carne'],
    ['Papelaria', '#5f8fd0', '#2f4f9f', '#ffd23a', '#2f7fe0', '#eaf4ff', J, 'lapis caderno#e0314f globo caderno#2fa35a'],
    ['Floricultura', '#7fb86a', '#b03a78', '#ff8fb8', '#fff', '#f0ffe0', B, 'flores#e8569a flores#ff8a2a flores#b078e0 flores#fff'],
    ['Sorveteria', '#ffc4d4', '#d8508a', '#7fd8d0', '#fff', '#fff0f6', B, 'sorvete#ff9ac0 sorvete#8fdcb0 sorvete#ffd86a'],
    ['Barbearia', '#3a4a5f', '#243a55', '#c9302c', '#fff', '#dfeaf2', A, 'barbeiro tesoura secador#e0314f barbeiro'],
    ['Ótica', '#cfe6ec', '#1f6f8a', '#2f8fb0', '#fff', '#f2fdff', A, 'oculos#e0314f oculos#2f7fe0 oculos#2fa35a oculos#7a4fb0'],
    ['Pet Shop', '#8fd0c0', '#e07a2e', '#f08a2e', '#fff', '#fff3d8', J, 'casinha osso bola#e0314f osso'],
    ['Brinquedos', '#7a4fb0', '#e0314f', '#ffd23a', '#2f7fe0', '#fff0c8', J, 'urso trem bola#2fa35a tambor#e0314f'],
    ['Relojoaria', '#4a3a5a', '#3a2a4a', '#7a4fb0', '#ffd23a', '#ffeec0', A, 'relogio#ffc928 relogio#c9603a relogio#8b8f99'],
    ['Lavanderia', '#bfe0f0', '#2f7fb0', '#6fc4e0', '#fff', '#f0fbff', B, 'maquina camisa#ff9ac0 maquina camisa#ffd23a'],
    ['Banco', '#d8ccb4', '#2f5a48', '#2f5a48', '#d9a93a', '#eef4e0', A, 'cofre moedas cofre moedas'],
    ['Correio', '#ffd23a', '#2f4f9f', '#2f4f9f', '#ffd23a', '#fff8d8', J, 'carta#fff8ea pacote carta#ffe08a pacote'],
    ['Roupas', '#d8708a', '#7a2f5a', '#e8569a', '#fff', '#ffeaf2', B, 'vestido#e0314f camisa#2f7fe0 vestido#2f8a7a camisa#ffd23a'],
    ['Cafeteria', '#7a4f34', '#4a2a1e', '#8a5a34', '#fff3d0', '#ffe3b0', B, 'xicara#e0314f bolo#8a4a2a xicara#2f8a7a'],
    ['Lanchonete', '#f0884a', '#c9302c', '#ffd23a', '#c9302c', '#fff3c8', J, 'lanche garrafa#e0314f lanche sorvete#ff9ac0'],
    ['Doceria', '#f7b8c8', '#a83a6a', '#fff', '#ff8fb8', '#fff4e8', B, 'bolo#ff9ac0 doce#e0314f bolo#b08ae0 doce#2f8fb0'],
    ['Ferragens', '#8a939a', '#c9601e', '#5a6a76', '#f08a2e', '#eef0ee', J, 'martelo latatinta#2f7fe0 martelo latatinta#e0314f'],
    ['Móveis', '#a87a50', '#4a5a3a', '#6a8a4a', '#fff3d0', '#fff0d0', A, 'poltrona#c9603a abajur#ffd23a poltrona#2f8a7a'],
    ['Música', '#c9402e', '#2b2440', '#7a4fb0', '#ffd23a', '#ffe6b0', B, 'violao tambor#2f7fe0 violao tambor#c9302c'],
    ['Bicicletaria', '#6ab0a0', '#1f5f5a', '#ffd23a', '#2f8a7a', '#f2ffe8', J, 'bicicleta#e0314f bicicleta#2f7fe0 bicicleta#2fa35a'],
    ['Hortifrúti', '#9ac45a', '#3f7a2e', '#6ab84a', '#fff', '#fffbe0', B, 'frutas#ff8a2a frutas#e0314f frutas#8fcf4a frutas#ffd23a'],
    ['Adega', '#6a2f4a', '#4a1e38', '#8a3fa8', '#fff3d0', '#ffdca8', B, 'garrafa#6a1f3a barril uva garrafa#2f5a3a'],
    ['Costureira', '#e0b8d8', '#6a3f8a', '#b078e0', '#fff', '#fff2fa', B, 'costura novelo#e0314f vestido#7a4fb0 novelo#2f8a7a'],
    ['Cabeleireiro', '#f0a8a0', '#8a2f5a', '#e8569a', '#ffd23a', '#fff0ee', B, 'secador#e8569a esmalte#e0314f tesoura secador#7a4fb0'],
    ['Artesanato', '#d08a5a', '#8a3a1e', '#2f8a7a', '#ffd23a', '#fff0d0', B, 'vaso#c9603a quadro#5fae52 vaso#2f8fb0 novelo#ffd23a'],
    ['Eletrônicos', '#4a6a9a', '#1e2f55', '#2f7fe0', '#fff', '#e0f0ff', J, 'tv fone#e0314f tv fone#2fa35a'],
    ['Academia', '#ffcf4a', '#2b2b38', '#2b2b38', '#ffd23a', '#fff', J, 'halter bola#7a4fb0 halter bola#2f8fb0'],
    ['Chaveiro', '#b0a090', '#7a5a1e', '#ffd23a', '#8a5a34', '#fff8e0', A, 'chave cofre chave chave'],
    ['Banca', '#5fa06a', '#c9302c', '#2fa35a', '#fff', '#fff3d0', A, 'jornal revista#e8569a revista#2f7fe0 jornal'],
    ['Malas', '#c0a878', '#2f5a6a', '#c9603a', '#fff3d0', '#fff6e0', A, 'mala#c9302c mala#2f8a7a mala#d9962e'],
  ];
  function vitrine(x, y, w, h, fundo, itens, k) {
    R(x, y, w, h, D.grad(y, y + h, fundo, '#ffd98a'), 3); const n = Math.max(2, Math.floor((w - 14) / 92)), q = (w - 14) / n;
    D.dentro(x, y, w, h, () => { R(x, y + h - 14, w, 14, '#b57a43', 2.4); for (let i = 0; i < n; i++) { const [t, c] = itens[(i + k) % itens.length].split('#'); em(x + 7 + q * (i + .5), y + h - 13, Math.min(1, q / 92) * h / 122, () => M[t](c && '#' + c)); } P(`M${x + 16} ${y + h * .55}L${x + 50} ${y + 6}h16L${x + 24} ${y + h * .72}z`, 'rgba(255,255,255,.35)', 0); }); R(x, y, w, h, null, 3.4);
  }
  // Desenha a loja no retângulo (0, 0, w, h), com o chão embaixo.
  globalThis.Lojas = { total: TIPOS.length, nome: i => TIPOS[i][0], desenha(i, w, h, vira) {
    const [nome, parede, cp, t1, t2, fundo, fonte, lista] = TIPOS[i], itens = lista.split(' '), b = h; R(0, 0, w, h, parede, 0); D.tijolos(0, 0, w, h, 'rgba(50,20,20,.13)'); D.sombra(0, 0, w, 50, .35);
    const s = b - 292, ph = 72; // a placa
    if (s > 8) R(0, s - 9, w, 9, 'rgba(255,255,255,.3)', 0);
    R(4, b - 24, w - 8, 24, D.grad(b - 24, b, 'rgba(0,0,0,.25)', 'rgba(0,0,0,.4)'), 2.6); for (let x = 14; x < w - 40; x += 62) R(x, b - 18, 48, 12, 'rgba(255,255,255,.14)', 1.8);
    const pw = w > 500 ? 96 : 84, px = w > 500 ? w / 2 - pw / 2 : vira ? 26 : w - 26 - pw, topo = b - 186, vh = 158;
    if (w > 500) { vitrine(30, topo, px - 52, vh, fundo, itens, 0); vitrine(px + pw + 22, topo, w - px - pw - 52, vh, fundo, itens, itens.length > 2 ? 2 : 1); }
    else if (vira) vitrine(px + pw + 18, topo, w - px - pw - 48, vh, fundo, itens, 0); else vitrine(30, topo, px - 48, vh, fundo, itens, 0);
    D.porta(px, b, pw, 174, cp, { dupla: w > 500 }); D.toldo(16, b - 214, w - 32, 34, t1, t2);
    for (const x of [0, w - 16]) R(x, s + 4, 16, b - s - 4, parede, 2.6), R(x, s + 4, 16, b - s - 4, 'rgba(0,0,0,.18)', 0);
    D.placa(nome, 14, s, w - 28, ph, cp, fonte, fonte === B ? 58 : fonte === J ? 42 : 52); D.R(0, 0, w, h, null, 3);
  } };
}
