/* Vídeos do YouTube (incorporação oficial) para as aulas de piano, viola, violino, saxofone e ensino. [id do vídeo, título]. */
(function () {
  var A = {
    pia: { 'fYq648UMQGM': 'Primeira aula de teclado e piano', '0xzc5Lzx1Vo': 'Piano para iniciantes: Dó central e dedilhado', 'YYkygceyHjU': 'Postura e posição das mãos no piano', 'JkP13gHvivc': 'Primeira aula: mão esquerda, direita e as duas', 'be3QNKChJ5A': 'Como ler na clave de Fá', 'ie0DFOI02HM': 'As primeiras notas da clave de Fá', 'VgFN20aiyMo': 'Escala de Dó maior com o dedilhado certo', 'wuD04dl7Wgg': 'Juntar as mãos na escala de duas oitavas', 'zUlxYnFKreM': 'Montar acordes maiores e menores', 'fFElq0yvcW8': 'Inversões de acordes', 'ipP6JG8eojQ': 'O pedal de sustain: guia completo', 'c4tserLON7c': 'Pedal de sustain: como usar e exercícios', '5Ss3MxmEERU': 'Arpejos no piano', 'c0yTTIQgHoA': 'Legato e staccato' },
    via: { 'gL2IKYqzTYU': 'Violão: postura correta', 'uNqLnSE9QfY': 'Violão clássico: postura das mãos', 'c57PDxpTvGE': 'Som das seis cordas ao ar (afinação padrão)', 'mdSdvti7JmY': 'Como afinar o violão passo a passo', 'gwcfmVZetJk': 'Violão clássico: mão direita e toque apoiado', 'c4RLDm2jEUA': 'Toque com apoio no violão clássico', 'm8UspsW22gI': 'Arpejo de mão direita', 'Bl307xCkUZ4': 'Primeiro arpejo: p-i-m-a', '03qrEpaumjo': 'Arpejos: técnica da mão direita', 'XwGcLA2YJXw': 'Tremolo no violão', 'CbvmWmI44No': 'Exercício de tremolo', 'asN-FAphhIY': 'Pestanas: as 4 posições', 'DkXRQAmwlAY': 'Acordes de barra mais fáceis', 'NPKUbKrsPcg': 'Harmónicos naturais e artificiais', 'YBpA1gDCUgY': 'Harmónicos naturais: como e quando usar', 'kO3jixi1YxI': 'Ligados: o hammer-on' },
    vio: { 'j8MN8Xw4Xu8': 'O détaché', 'zy-mcuGxgZg': 'Golpes de arco: détaché, spiccato, martelé', '0XwD0NoYvY0': 'Mudar da 1.ª para a 3.ª posição', 'cCb2jprbKS0': 'Como fazer a 3.ª posição no violino', 'YxCW7o9IKCE': 'Movimentos para mudar de posição', 'zQ0KW7F8WCc': 'Como estudar escalas no violino (básico)', 'bCSO27K5K78': 'Como estudar escalas no violino (intermédio)', 'SQpsUzVVuno': 'Harmónicos no violino', 'LaYyDFxACdM': 'O spiccato', 'Vc6OOg7SsVk': 'Spiccato: 4 dicas rápidas' },
    sax: { 'ZQwrTs1OKxI': 'Como respirar no saxofone', 'RhVADV3Uark': 'Respiração diafragmática', 'IXbfVMjM0J0': 'As primeiras notas no saxofone', 'lnG1B5ZDydc': 'Dicionário de digitações do saxofone', 'bbaVxcgiBN8': 'Notas naturais e chave de oitava', '92owEKssy5Y': 'A escala cromática no saxofone', 'ZsUdAemEImw': 'Articulação no saxofone: exercícios', 'kwogFOYIQ0s': 'O golpe de língua', 'iHZnYsSj_5c': 'Legato e staccato no saxofone' },
    ens: { 'j2OyTfwTYAg': 'Método Dalcroze', '35dnR6xNRyU': 'Método Kodály', 'PE0zaCFCGsM': 'Planeamento anual e de aula de música', '9BqWBxga0g8': '5 dicas para dar aulas de música online', 'ykXtnHY-NOY': 'Como dar aula de música online em 5 passos', 'PkbKp4yDRhU': '6 passos para ser professor de instrumento', 'crmjx3PGLOE': 'Prática deliberada: estratégias de estudo', 'mt1nLbFgzzo': 'Prática deliberada' },
    teo: { 'q1l0N9-l_qw': 'Tétrades: acordes de sétima', 'J0KzxuM8zhQ': 'Acordes com sétima maior e menor', 's1XeazoIMDo': 'Os instrumentos da orquestra: as famílias', 'ql0u-2w2118': 'Apresentação dos instrumentos da orquestra', 'rWIu12FGXmY': 'Ornamentos musicais: trilo, mordente, apojatura', 'f5f8FqcVyDs': 'Os ornamentos musicais', 'xfmDLjRG9BM': 'Fórmulas de compasso irregular', 'rVpQsX_R2t8': 'Acidentes: sustenido, bemol e bequadro', '5eX7ZDwxyIU': 'Sustenido, bemol e bequadro', 'GCUA3V1Cz98': 'Acidentes musicais', 'XyKzon-zT6A': 'Ponto de aumento: o que é e para que serve', 'vmmMO2ug9V4': 'Ponto de aumento e ligadura', 'c_RH5Pa1cCs': 'Ligadura e ponto de aumento', 'rL5s1EgLXz4': 'A transposição no saxofone', 'Nl0asiN-hTY': 'Instrumentos transpositores: dicas básicas', 'WVFNI2OrvxM': 'Como ler partitura à primeira vista', '_dxYfeFnm60': 'Como solfejar uma música' },
    sup: { 'e_BwEmMzrZU': 'Harmonia funcional 101', 'dHYRl2HuYjs': 'Funções harmónicas', 'L5MtSsz5SAI': 'Dominantes secundários', '7hnejalarAw': 'Modulação: guia prático', 'Lxfi5Eus7mM': 'Três tipos de modulação', '8OpNTplis94': 'Contraponto de 1.ª espécie', '5jqe4YAPNIY': 'Contraponto de 2.ª espécie', '0uelBm55oLY': 'Contraponto de 4.ª espécie', '4x7tC7pxIOA': 'Formas musicais: a sonata', 'QjT3x4YcKrQ': 'Formas musicais: o rondó', '7-b3gsR5Prs': 'Regência binária, ternária e quaternária', 'OQWrjiqeK5Y': 'Entradas e compassos na regência', 'cZoJZsb0ldQ': 'Série harmónica', 'U45paNYaTVQ': 'Série harmónica e timbres' }
  };
  function v(g, ids) { return ids.map(function (i) { return [i, A[g][i]]; }); }
  var M = {};
  function m(lids, g, ids) { lids.forEach(function (l) { M[l] = v(g, ids); }); }
  m(['pia-0-2', 'pia-1-1', 'pia-1-2', 'pia-1-4', 'pia-0-3'], 'pia', ['fYq648UMQGM', '0xzc5Lzx1Vo']);
  m(['pia-0-4', 'pia-1-3'], 'pia', ['YYkygceyHjU']);
  m(['pia-1-6', 'pia-1-8', 'pia-1-12'], 'pia', ['JkP13gHvivc']);
  m(['pia-1-5', 'pia-1-7'], 'pia', ['be3QNKChJ5A', 'ie0DFOI02HM']);
  m(['pia-1-10', 'pia-2-4', 'pia-2-9'], 'pia', ['VgFN20aiyMo']);
  m(['pia-4-1', 'pia-4-5'], 'pia', ['wuD04dl7Wgg', 'VgFN20aiyMo']);
  m(['pia-2-1', 'pia-2-3', 'pia-3-6'], 'pia', ['zUlxYnFKreM']);
  m(['pia-3-2'], 'pia', ['fFElq0yvcW8', 'zUlxYnFKreM']);
  m(['pia-1-11', 'pia-3-4'], 'pia', ['ipP6JG8eojQ', 'c4tserLON7c']);
  m(['pia-2-5'], 'pia', ['5Ss3MxmEERU']);
  m(['pia-3-3', 'pia-2-6'], 'pia', ['c0yTTIQgHoA']);
  m(['via-1-2', 'via-0-2', 'via-1-1'], 'via', ['gL2IKYqzTYU', 'uNqLnSE9QfY']);
  m(['via-1-3', 'via-0-4'], 'via', ['c57PDxpTvGE']);
  m(['via-1-4'], 'via', ['mdSdvti7JmY', 'c57PDxpTvGE']);
  m(['via-1-5', 'via-3-7'], 'via', ['gwcfmVZetJk', 'c4RLDm2jEUA']);
  m(['via-2-4', 'via-4-1', 'via-2-3'], 'via', ['m8UspsW22gI', 'Bl307xCkUZ4', '03qrEpaumjo']);
  m(['via-5-1'], 'via', ['XwGcLA2YJXw', 'CbvmWmI44No']);
  m(['via-3-2'], 'via', ['asN-FAphhIY', 'DkXRQAmwlAY']);
  m(['via-4-3'], 'via', ['NPKUbKrsPcg', 'YBpA1gDCUgY']);
  m(['via-3-3'], 'via', ['kO3jixi1YxI']);
  m(['vio-2-2', 'vio-5-1'], 'vio', ['j8MN8Xw4Xu8', 'zy-mcuGxgZg']);
  m(['vio-3-2'], 'vio', ['zy-mcuGxgZg']);
  m(['vio-3-1', 'vio-4-2'], 'vio', ['0XwD0NoYvY0', 'cCb2jprbKS0']);
  m(['vio-3-6'], 'vio', ['YxCW7o9IKCE', '0XwD0NoYvY0']);
  m(['vio-2-5', 'vio-2-7', 'vio-3-4', 'vio-3-5', 'vio-4-8'], 'vio', ['zQ0KW7F8WCc', 'bCSO27K5K78']);
  m(['vio-4-3'], 'vio', ['SQpsUzVVuno']);
  m(['vio-4-5'], 'vio', ['LaYyDFxACdM', 'Vc6OOg7SsVk']);
  m(['sax-0-3'], 'sax', ['ZQwrTs1OKxI', 'RhVADV3Uark']);
  m(['sax-0-4', 'sax-1-6', 'sax-1-8'], 'sax', ['IXbfVMjM0J0', 'lnG1B5ZDydc']);
  m(['sax-2-1', 'sax-2-2'], 'sax', ['bbaVxcgiBN8', 'lnG1B5ZDydc']);
  m(['sax-4-5'], 'sax', ['92owEKssy5Y']);
  m(['sax-3-7'], 'sax', ['iHZnYsSj_5c', 'kwogFOYIQ0s']);
  m(['sax-4-2'], 'sax', ['ZsUdAemEImw', 'iHZnYsSj_5c']);
  m(['ens-3-3'], 'ens', ['j2OyTfwTYAg', '35dnR6xNRyU']);
  m(['ens-2-1'], 'ens', ['PE0zaCFCGsM']);
  m(['ens-4-2'], 'ens', ['9BqWBxga0g8', 'ykXtnHY-NOY']);
  m(['ens-1-1'], 'ens', ['PkbKp4yDRhU']);
  m(['ens-3-1'], 'ens', ['crmjx3PGLOE', 'mt1nLbFgzzo']);
  m(['sup-1-1'], 'sup', ['e_BwEmMzrZU', 'dHYRl2HuYjs']);
  m(['sup-2-1'], 'sup', ['L5MtSsz5SAI', '7hnejalarAw', 'Lxfi5Eus7mM']);
  m(['sup-2-2'], 'sup', ['8OpNTplis94', '5jqe4YAPNIY', '0uelBm55oLY']);
  m(['sup-2-3'], 'sup', ['4x7tC7pxIOA', 'QjT3x4YcKrQ']);
  m(['sup-4-2'], 'sup', ['7-b3gsR5Prs', 'OQWrjiqeK5Y']);
  m(['sup-3-3'], 'sup', ['cZoJZsb0ldQ', 'U45paNYaTVQ']);
  m(['sup-4-1'], 'ens', ['crmjx3PGLOE', 'mt1nLbFgzzo']);
  m(['teo-4-2'], 'teo', ['q1l0N9-l_qw', 'J0KzxuM8zhQ']);
  m(['teo-1-7'], 'teo', ['s1XeazoIMDo', 'ql0u-2w2118']);
  m(['teo-3-5'], 'teo', ['rWIu12FGXmY', 'f5f8FqcVyDs']);
  m(['teo-5-1'], 'teo', ['xfmDLjRG9BM']);
  m(['ler-1-4'], 'teo', ['rVpQsX_R2t8', '5eX7ZDwxyIU', 'GCUA3V1Cz98']);
  m(['ler-1-5'], 'teo', ['XyKzon-zT6A', 'vmmMO2ug9V4']);
  m(['ler-3-3'], 'teo', ['rL5s1EgLXz4', 'Nl0asiN-hTY']);
  m(['ler-5-1', 'ler-1-7'], 'teo', ['WVFNI2OrvxM']);
  m(['teo-2-7'], 'teo', ['_dxYfeFnm60']);
  m(['ler-1-1'], 'pia', ['be3QNKChJ5A']);
  m(['teo-4-1'], 'sup', ['e_BwEmMzrZU', 'dHYRl2HuYjs']);
  m(['teo-4-4', 'teo-5-2'], 'sup', ['L5MtSsz5SAI', '7hnejalarAw']);
  m(['teo-4-5'], 'sup', ['4x7tC7pxIOA', 'QjT3x4YcKrQ']);
  m(['teo-3-3'], 'pia', ['zUlxYnFKreM']);
  window.NDO_VID_EXTRA = M;
})();
