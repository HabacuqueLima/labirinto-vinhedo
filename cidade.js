// A cidade fixa: 11 lugares de largura por 10 andares, metade da área do Labirinto original.
// Os pontos de Vinhedo ficam sempre no mesmo lugar. As lojas genéricas, escadas, portas e chaves mudam a cada partida.
{
  const COLS = 11, ROWS = 10, CW = 500;
  // [chave, nome, coluna, andar do chão, largura em lugares, andares de altura, frase da primeira visita]
  const PONTOS = [
    ['portal', 'Portal de Vinhedo', 0, 9, 3, 2, 'A viagem começa aqui.'],
    ['parque', 'Parque Jayme Ferragut', 3, 8, 3, 2, 'Aqui acontecem as festas da cidade.'],
    ['cibi', 'Cibi Sana', 6, 7, 2, 1, 'Que cheirinho bom de almoço!'],
    ['aquario', 'Praça do Aquário', 0, 6, 3, 2, 'O parquinho mais colorido da cidade.'],
    ['sparrama', 'Pizzaria Sparrama', 3, 6, 2, 1, 'Pizza saindo do forno!'],
    ['represa1', 'Represa 1', 4, 5, 3, 2, 'Boa para caminhar em volta da água.'],
    ['quitanda', 'Quitanda Maria', 8, 5, 3, 1, 'Tudo fresquinho.'],
    ['represa2', 'Represa 2', 8, 3, 3, 2, 'Com a torre de tijolo na beira da água.'],
    ['castelo', 'Castelo dos Vinhais', 0, 3, 3, 2, 'Tem café colonial no jardim!'],
    ['mosteiro', 'Mosteiro São Bento', 5, 1, 3, 2, 'Ouça os sinos.'],
    ['cristo', 'Cristo Redentor', 8, 1, 3, 2, 'O ponto mais alto da cidade!'],
  ].map(([id, nome, c, r, w, h, frase]) => ({ id, nome, c, r, w, h, frase }));
  // Degraus: 1 deixa o chão daquele lugar 32 px mais alto.
  const DEGRAUS = ['11000000000', '00110000000', '00000011000', '00010000000', '00110001100', '00000001000', '00000011000', '11000000011', '00000000110', '00000110011'];
  const alt = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) alt.push(600 + r * 400 - 32 * +DEGRAUS[r][c]);
  const dono = Array(COLS * ROWS).fill(null);
  for (const p of PONTOS) for (let k = 0; k < p.w; k++) { dono[p.r * COLS + p.c + k] = p.id; if (p.h > 1) alt[(p.r - 1) * COLS + p.c + k] = null; }
  globalThis.CIDADE = { colunas: COLS, andares: ROWS, larg: COLS * CW, alto: 4364, inicio: [0, 9], chegada: [10, 1], alturaPiso: alt, pontos: PONTOS, dono };
}
