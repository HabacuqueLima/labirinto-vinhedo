# Labirinto de Vinhedo

Jogo de labirinto para o navegador, na cidade de Vinhedo, interior de São Paulo. Leve a menina do portal da cidade até o Cristo Redentor.

**Jogar:** https://habacuquelima.github.io/labirinto-vinhedo/

- **No celular:** toque na rua ou na escada para onde ela deve ir. Arraste para olhar em volta.
- **No computador:** use as setas do teclado.
- O caminho e as lojas genéricas mudam a cada partida. Os lugares de Vinhedo ficam sempre no mesmo ponto.
- Três chaves douradas abrem três portas douradas. Qualquer chave abre qualquer porta.
- Quatro cachos de uva liberam o mapa da cidade inteira.

## Como funciona

É uma página estática, sem instalação e sem imagens de cenário: tudo é desenhado em canvas pelo navegador.

- `index.html` e `jogo.js`: a página, a câmera e os controles.
- `cidade.js`: o tamanho do mapa e a posição de cada lugar de Vinhedo.
- `sorteio.js` e `regras.js`: o labirinto de cada partida e por onde a menina pode andar.
- `pontos.js`: as fachadas dos lugares de Vinhedo.
- `lojas.js`: as lojas genéricas.
- `gente.js`, `pecas.js`, `cenario.js`, `desenho.js`, `sons.js`: moradores, portas e achados, cenário, traço e sons.
