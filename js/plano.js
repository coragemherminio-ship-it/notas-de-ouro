/* Plano de estudo semanal e desafio da semana. Tudo guardado só neste dispositivo. */
(function () {
  'use strict';
  var A = window.NDO; if (!A) return;
  var view = A.view, $ = A.$, $$ = A.$$, esc = A.esc;
  var DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  var DESAFIOS = [
    'Toca uma escala de Dó maior, devagar e com som limpo, 3 vezes seguidas sem enganos.',
    'Aprende uma música curta de cor e toca-a sem olhar para a partitura.',
    'Grava-te a tocar e ouve com atenção: onde é que o som ficou mais bonito?',
    'Toca a mesma frase em 3 andamentos: lento, médio e um pouco mais rápido.',
    'Toca 5 minutos por dia, todos os dias desta semana, sem falhar nenhum.',
    'Toca por cima do Misturador, num estilo que ainda não tenhas experimentado.',
    'Toca uma nota longa durante 8 tempos, com o som firme do princípio ao fim.',
    'Escolhe uma lição que já fizeste e repete-a como se fosses ensinar alguém.',
    'Bate o ritmo de uma música com as mãos antes de a tocar.',
    'Toca um dos exercícios de fado com sentimento: devagar, com silêncios.',
    'Mostra a alguém da tua família ou a um amigo uma coisa que aprendeste.',
    'Faz o treino de ouvido todos os dias desta semana e vê se melhoras.'
  ];
  function semanaId(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), dia = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - dia);
    var ini = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    var n = Math.ceil(((t - ini) / 86400000 + 1) / 7);
    return { id: t.getUTCFullYear() + '-S' + (n < 10 ? '0' : '') + n, n: n };
  }
  function ler() { try { return JSON.parse(localStorage.getItem('ndo_plano') || '{}'); } catch (e) { return {}; } }
  function gravar(o) { try { localStorage.setItem('ndo_plano', JSON.stringify(o)); } catch (e) {} }
  function blocos(min, voz) {
    var ib = A.S().inst === 'bateria'; if (ib) voz = 'bateria';
    var inst = voz === 'violino' ? 'violino' : voz === 'piano' ? 'piano' : voz === 'viola' ? 'viola' : voz === 'guitarra' ? 'guitarra portuguesa' : voz === 'bateria' ? 'bateria' : 'saxofone';
    var a = Math.max(2, Math.round(min * 0.15)), b = Math.round(min * 0.4), c = Math.round(min * 0.25), d = min - a - b - c;
    var afina = voz === 'bateria' ? ['Aquecer as mãos e os pés', '#learn', a] : [(inst === 'viola' || inst === 'guitarra portuguesa' ? 'Afinar a ' : 'Afinar o ') + inst, '#tuner', a], licao = ['Lição do teu nível', '#learn', b], ritmo = ['Ritmo com o metrónomo', '#metro', c], ouvido = ['Treino de ouvido e leitura', '#train', d];
    var musica = ['Tocar uma música', '#songs', b + c], mix = ['Tocar por cima do Misturador', '#mix', b + c], fado = ['Fado: exercício e ouvir', '#fado', b + c];
    return [
      [afina, licao, ritmo, ouvido],
      [afina, licao, ouvido],
      [afina, licao, ritmo, ouvido],
      [afina, licao, musica],
      [afina, ritmo, ouvido, licao],
      [afina, musica, mix],
      [voz === 'bateria' ? ['Tocar ritmos e ouvir', '#songs', b + c] : fado]
    ].map(function (dia) { return dia.map(function (x) { return { t: x[0], h: x[1], m: x[2] }; }); });
  }
  function pgPlano() {
    var voz = A.voz(), hoje = new Date(), sem = semanaId(hoje), st = ler();
    if (st.sem !== sem.id) st = { sem: sem.id, min: st.min || 20, feito: {}, desafio: false };
    var min = st.min || 20, plano = blocos(min, voz), hd = (hoje.getDay() + 6) % 7;
    var total = 0, feitos = 0;
    plano.forEach(function (dia, i) { dia.forEach(function (b, j) { total++; if (st.feito[i + '-' + j]) feitos++; }); });
    var desafio = DESAFIOS[sem.n % DESAFIOS.length];
    view.innerHTML = '<div class="stack plpg"><div><span class="kicker">Semana ' + sem.n + '</span><h1>Plano de estudo</h1></div>' +
      '<p class="muted" style="margin:0">Pouco e todos os dias vale mais do que muito de vez em quando. Escolhe quanto tempo tens por dia.</p>' +
      '<div class="chips" id="plmin">' + [10, 20, 30].map(function (m) { return '<button type="button" class="chip' + (m === min ? ' on' : '') + '" data-m="' + m + '">' + m + ' min por dia</button>'; }).join('') + '</div>' +
      '<div class="card"><h3>Esta semana: ' + feitos + ' de ' + total + ' passos feitos</h3><div class="plbar"><div style="width:' + Math.round(100 * feitos / total) + '%"></div></div></div>' +
      '<div class="card"><span class="kicker">Desafio da semana</span><p style="margin:6px 0">' + esc(desafio) + '</p><label class="chip" style="display:inline-flex;gap:8px;align-items:center"><input type="checkbox" id="pldes"' + (st.desafio ? ' checked' : '') + '> Desafio cumprido</label></div>' +
      plano.map(function (dia, i) {
        return '<div class="card' + (i === hd ? ' hoje' : '') + '"><h3>' + DIAS[i] + (i === hd ? ' (hoje)' : '') + '</h3>' + dia.map(function (b, j) {
          var k = i + '-' + j;
          return '<label class="plrow"><input type="checkbox" data-k="' + k + '"' + (st.feito[k] ? ' checked' : '') + '><span>' + esc(b.t) + ' <span class="muted">· ' + b.m + ' min</span></span><a class="small" href="' + b.h + '">Abrir</a></label>';
        }).join('') + '</div>';
      }).join('') +
      '<p class="small muted">O plano renova-se todas as semanas. O teu progresso fica guardado só neste aparelho. É uma sugestão de estudo e não substitui um professor.</p></div>';
    function guarda() { st.min = min; gravar(st); }
    $$('#plmin .chip').forEach(function (c) { c.onclick = function () { st.min = +c.dataset.m; st.feito = {}; gravar(st); pgPlano(); }; });
    $$('.plrow input').forEach(function (c) { c.onchange = function () { if (c.checked) st.feito[c.dataset.k] = 1; else delete st.feito[c.dataset.k]; guarda(); pgPlano(); }; });
    $('#pldes').onchange = function (e) { st.desafio = e.target.checked; guarda(); };
    guarda();
  }
  window.NDO_ROTAS = window.NDO_ROTAS || {};
  window.NDO_ROTAS.plano = pgPlano;
  if (/^#plano(\/|$)/.test(location.hash)) A.route();
})();
