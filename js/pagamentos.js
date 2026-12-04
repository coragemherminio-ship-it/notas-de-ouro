/* Formas de pagamento combinadas diretamente entre professor e aluno. O Saxovyon não recebe nem intermedeia dinheiro. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem; if (!A || !N) return;
  var esc = A.esc;
  var CAMPOS = [['mbway', 'MB WAY (telemóvel)'], ['iban', 'Transferência (IBAN)'], ['paypal', 'PayPal (email ou ligação paypal.me)'], ['outros', 'Outras formas (dinheiro em mão, etc.)']];
  function erro(e) { var t = (e && e.message) || ''; return /relation|does not exist|schema cache/i.test(t) ? 'Esta parte ainda não está ativa no servidor.' : t || 'Algo correu mal.'; }
  var AVISO = '<p class="muted small" style="margin:0">O Saxovyon <b>não recebe, não guarda e não intermedeia pagamentos</b>. O acordo e o pagamento são só entre professor e aluno, por conta e risco de ambos. Só pagues a quem já combinaste a aula, nunca envies dinheiro a quem te pressione, e guarda sempre comprovativo. <a href="#legal/professores">Termos</a></p>';

  async function editor(el) {
    if (!N.dentro() || !el) return;
    var r = await N.sb.from('prof_pagamentos').select('*').eq('professor', N.uid()).maybeSingle();
    if (r.error) { el.innerHTML = '<div class="tip">' + esc(erro(r.error)) + '</div>'; return; }
    var d = r.data || {};
    el.innerHTML = '<div class="card"><h3>Como recebes dos alunos</h3>' + AVISO +
      CAMPOS.map(function (c) { return '<label class="small muted" for="pg-' + c[0] + '">' + c[1] + '</label><input id="pg-' + c[0] + '" class="mxsel" maxlength="' + (c[0] === 'outros' ? 200 : c[0] === 'paypal' ? 120 : 40) + '" value="' + esc(d[c[0]] || '') + '" autocomplete="off">'; }).join('') +
      '<label class="small muted" for="pg-nota">Nota para o aluno (preço, quando se paga…)</label><input id="pg-nota" class="mxsel" maxlength="300" value="' + esc(d.nota || '') + '">' +
      '<p class="small muted" style="margin:0">Estes dados só são vistos pelos alunos cujo pedido aceitaste. Não ficam no teu perfil público.</p>' +
      '<button class="btn gold full" id="pg-s" type="button">Guardar</button><p id="pg-m" class="muted small" role="status" style="margin:0"></p></div>';
    el.querySelector('#pg-s').onclick = async function () {
      var o = { professor: N.uid(), atualizado: new Date().toISOString() };
      CAMPOS.forEach(function (c) { o[c[0]] = el.querySelector('#pg-' + c[0]).value.trim() || null; }); o.nota = el.querySelector('#pg-nota').value.trim() || null;
      var q = await N.sb.from('prof_pagamentos').upsert(o); el.querySelector('#pg-m').textContent = q.error ? erro(q.error) : 'Guardado.';
    };
  }

  async function ver(el, prof) {
    if (!N.dentro() || !el) return;
    var r = await N.sb.from('prof_pagamentos').select('*').eq('professor', prof).maybeSingle();
    if (r.error || !r.data) return;
    var d = r.data, l = CAMPOS.filter(function (c) { return d[c[0]]; });
    if (!l.length && !d.nota) return;
    var b = document.createElement('div'); b.className = 'card';
    b.innerHTML = '<h3>Como pagar a este professor</h3>' + l.map(function (c) { return '<div class="small"><span class="muted">' + c[1] + ':</span> <b data-i18n-skip>' + esc(d[c[0]]) + '</b></div>'; }).join('') + (d.nota ? '<p class="small" style="margin:6px 0 0" data-i18n-skip>' + esc(d.nota) + '</p>' : '') + AVISO;
    el.appendChild(b);
  }
  window.NDO_PAG = { editor: editor, ver: ver };
})();
