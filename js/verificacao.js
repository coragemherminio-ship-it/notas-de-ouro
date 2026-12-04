/* Verificação de habilitações para professores de nível avançado (selo "Avançado verificado"). */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem; if (!A || !N) return;
  var esc = A.esc, BUC = 'diplomas';
  var INS = { violino: 'Violino', saxofone: 'Saxofone', piano: 'Piano', viola: 'Viola', guitarra: 'Guitarra portuguesa', bateria: 'Bateria', teoria: 'Teoria e solfejo' };
  var DOC = { diploma: 'Diploma (conservatório, licenciatura, mestrado ou doutoramento em música)', certificado: 'Certificado de escola de música reconhecida', exame: 'Exame de nível 8 ou superior (ABRSM, Trinity ou equivalente)', declaracao: 'Declaração de orquestra, banda, escola ou entidade que prove a atividade profissional', contrato: 'Contrato de trabalho como músico profissional' };
  var EST = { pendente: 'À espera de verificação', verificado: 'Verificado', recusado: 'Recusado', revogado: 'Selo retirado' };
  function dt(x) { try { return new Date(x).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  function seguro(n) { return String(n || 'doc').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9._-]+/g, '_').slice(-50); }
  function erro(e) { var t = (e && e.message) || ''; return /relation|does not exist|schema cache|bucket/i.test(t) ? 'A verificação ainda não está ativa no servidor.' : t || 'Algo correu mal.'; }

  // ---- Professor: pedir verificação ----
  async function bloco(el) {
    if (!N.dentro() || !el) return;
    var u = N.uid(), r = await N.sb.from('prof_verificacoes').select('*').eq('professor', u).order('criado', { ascending: false });
    if (r.error) { el.innerHTML = '<div class="tip">' + esc(erro(r.error)) + '</div>'; return; }
    var l = r.data || [];
    el.innerHTML = '<div class="card"><h3>Nível avançado: verificação</h3><p class="muted small" style="margin:0">Para dares aulas de <b>nível avançado</b> tens de provar a tua habilitação. Sem verificação, o nível avançado é retirado do teu perfil. Aceitamos um destes documentos, por instrumento:</p><ul class="small muted" style="margin:6px 0 0 18px">' + Object.keys(DOC).map(function (k) { return '<li>' + esc(DOC[k]) + '</li>'; }).join('') + '</ul>' +
      (l.length ? '<div style="margin-top:10px">' + l.map(function (x) { return '<div class="gvit"><div class="gvh"><b>' + esc(INS[x.instrumento] || x.instrumento) + '</b><span class="muted small">' + EST[x.estado] + (x.verificado_em ? ' · ' + dt(x.verificado_em) : '') + (x.motivo ? ' · ' + esc(x.motivo) : '') + '</span></div>' + (x.estado === 'pendente' ? '<div class="row"><button class="chip" data-ret="' + x.id + '">Retirar pedido</button></div>' : '') + '</div>'; }).join('') + '</div>' : '') +
      '<label class="small muted" for="vi">Instrumento</label><select id="vi" class="mxsel">' + Object.keys(INS).map(function (k) { return '<option value="' + k + '">' + INS[k] + '</option>'; }).join('') + '</select>' +
      '<label class="small muted" for="vt">Tipo de documento</label><select id="vt" class="mxsel">' + Object.keys(DOC).map(function (k) { return '<option value="' + k + '">' + esc(DOC[k]) + '</option>'; }).join('') + '</select>' +
      '<input id="vf" type="file" accept="application/pdf,image/*" class="sr-only" aria-label="Escolher documento"><label for="vf" class="btn ghost full" role="button" tabindex="0">Escolher o documento (PDF ou foto, até 10 MB)</label><p id="vn" class="small muted" style="margin:0"></p>' +
      '<label class="chk"><input type="checkbox" id="vc"><span>Consinto que o administrador do Saxovyon veja este documento apenas para verificar a minha habilitação. O documento <b>não fica público</b> e é <b>apagado até 30 dias</b> depois da decisão. Guardamos só o registo de que foi verificado. <a href="#legal/professores">Termos</a> · <a href="#legal/privacidade">Privacidade</a></span></label>' +
      '<button class="btn gold full" id="vb" type="button">Enviar para verificação</button><p id="vm" class="muted small" role="status" style="margin:0"></p></div>';
    var f = null, vm = el.querySelector('#vm');
    el.querySelector('#vf').onchange = function () { f = this.files && this.files[0]; var vn = el.querySelector('#vn'); if (f && f.size > 10485760) { vn.textContent = 'Ficheiro com mais de 10 MB.'; f = null; } else vn.textContent = f ? f.name : ''; };
    Array.prototype.forEach.call(el.querySelectorAll('[data-ret]'), function (b) { b.onclick = async function () { var x = l.filter(function (y) { return y.id === b.dataset.ret; })[0]; if (x.ficheiro) await N.sb.storage.from(BUC).remove([x.ficheiro]); await N.sb.from('prof_verificacoes').delete().eq('id', x.id); bloco(el); }; });
    el.querySelector('#vb').onclick = async function () {
      if (!f) { vm.textContent = 'Escolhe o documento.'; return; }
      if (!el.querySelector('#vc').checked) { vm.textContent = 'Tens de dar o consentimento.'; return; }
      this.disabled = true; vm.textContent = 'A enviar…';
      var cam = u + '/' + Date.now() + '-' + seguro(f.name), up = await N.sb.storage.from(BUC).upload(cam, f, { contentType: f.type || 'application/octet-stream' });
      if (up.error) { this.disabled = false; vm.textContent = erro(up.error); return; }
      var q = await N.sb.from('prof_verificacoes').insert({ professor: u, instrumento: el.querySelector('#vi').value, tipo_documento: el.querySelector('#vt').value, ficheiro: cam, nome_ficheiro: f.name.slice(0, 120), consentimento: true });
      if (q.error) { await N.sb.storage.from(BUC).remove([cam]); this.disabled = false; vm.textContent = erro(q.error); return; }
      bloco(el);
    };
  }

  // ---- Selos públicos no perfil do professor ----
  async function selos(el, prof) {
    if (!el) return;
    var r = await N.sb.from('prof_selos').select('instrumento,verificado_em').eq('professor', prof);
    if (r.error || !r.data || !r.data.length) return;
    el.innerHTML = '<div class="card" style="border-color:#C9A24B"><b>Avançado verificado</b><span class="small"> · ' + r.data.map(function (x) { return esc(INS[x.instrumento] || x.instrumento); }).join(', ') + '</span><p class="muted small" style="margin:6px 0 0">Habilitação verificada pelo Saxovyon a partir de um documento apresentado pelo professor. Não é garantia da qualidade das aulas.</p></div>';
  }

  window.NDO_VERIF = { bloco: bloco, selos: selos };
})();
