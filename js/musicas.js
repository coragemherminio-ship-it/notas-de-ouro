/* Cancioneiro: melodias de domínio público, escritas como o músico as lê.
   v = versão do violino, s = versão do saxofone (notas escritas, como o saxofonista as lê). */
window.MUSICAS = [
  {
    id: 'hot-cross-buns', titulo: 'Hot Cross Buns', autor: 'Tradicional inglesa', nv: { v: 1, s: 1 },
    hist: 'Antiga canção de rua inglesa: era o pregão dos vendedores de pãezinhos quentes.',
    dica: 'Só três notas. Concentra-te em contar bem e em tocar as colcheias a direito.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 80, corpo: 'c B A2 | c B A2 | A/A/A/A/ B/B/B/B/ | c B A2 |]' },
    s: { tom: 'G', compasso: '4/4', unidade: '1/4', tempo: 80, corpo: 'B A G2 | B A G2 | G/G/G/G/ A/A/A/A/ | B A G2 |]' }
  },
  {
    id: 'au-clair', titulo: 'Au clair de la lune', autor: 'Tradicional francesa (séc. XVIII)', nv: { v: 1, s: 1 },
    hist: 'Canção popular francesa muito antiga, ensinada às crianças em todo o mundo.',
    dica: 'Procura soar cantado, ligando bem as notas. Os dois últimos compassos acalmam.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 80, corpo: 'A A A B | c2 B2 | A c B B | A4 |]' },
    s: { tom: 'G', compasso: '4/4', unidade: '1/4', tempo: 80, corpo: 'G G G A | B2 A2 | G B A A | G4 |]' }
  },
  {
    id: 'mary-lamb', titulo: 'Mary Had a Little Lamb', autor: 'Tradicional americana (c. 1830)', nv: { v: 1, s: 2 },
    hist: 'Canção infantil americana com letra de Sarah Josepha Hale, publicada em 1830.',
    dica: 'No violino usa a corda Lá e a corda Mi solta (Mi agudo). No saxofone usa o Dó grave.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'c B A B | c c c2 | B B B2 | c e e2 | c B A B | c c c c | B B c B | A4 |]' },
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'E D C D | E E E2 | D D D2 | E G G2 | E D C D | E E E E | D D E D | C4 |]' }
  },
  {
    id: 'brilha-brilha', titulo: 'Brilha, brilha, estrelinha', autor: 'Melodia francesa (1761)', nv: { v: 2, s: 2 },
    hist: 'Melodia francesa "Ah! vous dirai-je, maman", publicada em 1761. Mozart escreveu doze variações sobre ela.',
    dica: 'Repara que a segunda parte desce por notas vizinhas. Faz a primeira e a última frase iguais.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'D D A A | B B A2 | G G F F | E E D2 | A A G G | F F E2 | A A G G | F F E2 | D D A A | B B A2 | G G F F | E E D2 |]' },
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 90, corpo: 'C C G G | A A G2 | F F E E | D D C2 | G G F F | E E D2 | G G F F | E E D2 | C C G G | A A G2 | F F E E | D D C2 |]' }
  },
  {
    id: 'ode-alegria', titulo: 'Ode à Alegria', autor: 'Ludwig van Beethoven (1824)', nv: { v: 2, s: 2 },
    hist: 'Tema do último andamento da 9.ª Sinfonia de Beethoven. Em 1985 foi adotado como hino da União Europeia.',
    dica: 'Quase só notas vizinhas, por isso concentra-te na afinação e na articulação. Repara no ritmo "longa-curta" no fim de cada frase.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 100, corpo: 'F F G A | A G F E | D D E F | F3/2 E/ E2 | F F G A | A G F E | D D E F | E3/2 D/ D2 |]' },
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 100, corpo: 'E E F G | G F E D | C C D E | E3/2 D/ D2 | E E F G | G F E D | C C D E | D3/2 C/ C2 |]' }
  },
  {
    id: 'fra-martinho', titulo: 'Fra Martinho (Frère Jacques)', autor: 'Tradicional francesa', nv: { v: 2, s: 2 },
    hist: 'Canção infantil francesa que existe em muitas línguas. É um cânone: podes tocar com outra pessoa a entrar duas frases depois.',
    dica: 'Cada frase repete-se duas vezes. Os dois últimos compassos descem ao registo grave.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 100, corpo: 'D E F D | D E F D | F G A2 | F G A2 | A/B/A/G/ F D | A/B/A/G/ F D | D A, D2 | D A, D2 |]' },
    s: { tom: 'G', compasso: '4/4', unidade: '1/4', tempo: 100, corpo: 'G A B G | G A B G | B c d2 | B c d2 | d/e/d/c/ B G | d/e/d/c/ B G | G D G2 | G D G2 |]' }
  },
  {
    id: 'parabens', titulo: 'Parabéns a você', autor: 'Mildred e Patty Hill (1893)', nv: { v: 2, s: 2 },
    hist: 'Escrita pelas irmãs Hill como "Good Morning to All", em 1893, para os alunos de uma escola.',
    dica: 'Começa com uma anacruse de duas colcheias. Conta 3 tempos em cada compasso.',
    v: { tom: 'G', compasso: '3/4', unidade: '1/4', tempo: 90, corpo: 'D/D/ | E D G | F2 D/D/ | E D A | G2 D/D/ | d B G | F E c/c/ | B G A | G3 |]' },
    s: { tom: 'G', compasso: '3/4', unidade: '1/4', tempo: 90, corpo: 'D/D/ | E D G | F2 D/D/ | E D A | G2 D/D/ | d B G | F E c/c/ | B G A | G3 |]' }
  },
  {
    id: 'jingle-bells', titulo: 'Jingle Bells (refrão)', autor: 'James Lord Pierpont (1857)', nv: { v: 2, s: 2 },
    hist: 'Escrita em 1857 por James Lord Pierpont, nos Estados Unidos, originalmente para o Dia de Ação de Graças.',
    dica: 'O refrão tem quatro frases de dois compassos. Cuida das colcheias do fim de cada frase.',
    v: { tom: 'D', compasso: '4/4', unidade: '1/4', tempo: 120, corpo: 'F F F2 | F F F2 | F A D3/2 E/ | F4 | G G G3/2 G/ | G F F F/F/ | F E E F | E2 A2 | F F F2 | F F F2 | F A D3/2 E/ | F4 | G G G3/2 G/ | G F F F/F/ | A A G E | D4 |]' },
    s: { tom: 'C', compasso: '4/4', unidade: '1/4', tempo: 120, corpo: 'E E E2 | E E E2 | E G C3/2 D/ | E4 | F F F3/2 F/ | F E E E/E/ | E D D E | D2 G2 | E E E2 | E E E2 | E G C3/2 D/ | E4 | F F F3/2 F/ | F E E E/E/ | G G F D | C4 |]' }
  }
];
