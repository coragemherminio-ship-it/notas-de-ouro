/* Verificação em dois passos (TOTP) para quem a quiser ligar. */
(function () {
  'use strict';
  var A = window.NDO, N = window.Nuvem; if (!A || !N || !N.sb) return;
  var esc = A.esc, M = function () { return N.sb.auth.mfa; };
  function msg(e) { var t = (e && e.message) || ''; return /mfa|factor|enabled/i.test(t) && /not|disabled|enabled/i.test(t) ? 'A verificação em dois passos ainda não está ligada no servidor.' : t || 'Algo correu mal.'; }
  async function fatores() { var r = await M().listFactors(); return r.error ? [] : (r.data.totp || []).filter(function (f) { return f.status === 'verified'; }); }

  async function cartao(el) {
    if (!N.dentro() || !el) return;
    var f = await fatores();
    el.innerHTML = '<div class="card"><h3>Segurança da conta</h3><p class="muted small" style="margin:0">Verificação em dois passos: além da palavra-passe, pedimos um código de 6 números de uma app (Google Authenticator, Microsoft Authenticator, Authy…). É opcional e protege a tua conta, sobretudo se és professor.</p>' +
      (f.length ? '<p style="margin:8px 0"><b>Ligada</b> ✔</p><button class="btn ghost full" id="s2-off" type="button">Desligar</button>' : '<button class="btn gold full" id="s2-on" type="button">Ligar verificação em dois passos</button>') + '<div id="s2-area"></div><p id="s2-m" class="muted small" role="status" style="margin:0"></p></div>';
    var m = el.querySelector('#s2-m'), area = el.querySelector('#s2-area');
    var on = el.querySelector('#s2-on'); if (on) on.onclick = async function () {
      m.textContent = '';
      var lx = await M().listFactors(); (lx.data && lx.data.all || []).filter(function (x) { return x.status !== 'verified'; }).forEach(function (x) { M().unenroll({ factorId: x.id }); });
      var r = await M().enroll({ factorType: 'totp', friendlyName: 'Saxovyon ' + Date.now().toString(36) }); if (r.error) { m.textContent = msg(r.error); return; }
      var d = r.data;
      area.innerHTML = '<p class="small">1. Na app de autenticação escolhe «adicionar conta» e lê este código QR (ou escreve a chave).</p><img src="' + esc(d.totp.qr_code) + '" alt="Código QR" style="background:#fff;padding:8px;border-radius:8px;max-width:200px"><p class="small" style="word-break:break-all">Chave: <b data-i18n-skip>' + esc(d.totp.secret) + '</b></p><p class="small">2. Escreve aqui o código de 6 números que a app mostra.</p><input id="s2-c" class="mxsel" inputmode="numeric" maxlength="6" autocomplete="one-time-code" aria-label="Código de 6 números"><button class="btn gold full" id="s2-v" type="button">Confirmar e ligar</button>';
      area.querySelector('#s2-v').onclick = async function () {
        var q = await M().challengeAndVerify({ factorId: d.id, code: area.querySelector('#s2-c').value.trim() });
        if (q.error) { m.textContent = 'Código errado. Tenta outra vez.'; return; } cartao(el);
      };
    };
    var off = el.querySelector('#s2-off'); if (off) off.onclick = async function () {
      if (!confirm('Desligar a verificação em dois passos?')) return;
      var q = await M().unenroll({ factorId: f[0].id }); if (q.error) m.textContent = msg(q.error); else cartao(el);
    };
  }

  // Pede o código no login, se a conta tiver 2 passos ligados.
  async function exigir(view) {
    var a = await M().getAuthenticatorAssuranceLevel();
    if (!a.data || a.data.nextLevel !== 'aal2' || a.data.currentLevel === 'aal2') return;
    var f = await fatores(); if (!f.length) return;
    await new Promise(function (ok, no) {
      view.innerHTML = '<div class="stack"><div class="card"><h3>Verificação em dois passos</h3><p class="muted small" style="margin:0">Escreve o código de 6 números da tua app de autenticação.</p><input id="s2-c" class="mxsel" inputmode="numeric" maxlength="6" autocomplete="one-time-code" aria-label="Código de 6 números"><button class="btn gold full" id="s2-v" type="button">Entrar</button><button class="btn ghost full" id="s2-x" type="button">Cancelar</button><p id="s2-m" class="muted small" role="alert" style="margin:0"></p></div></div>';
      view.querySelector('#s2-x').onclick = async function () { await N.sair(); no(new Error('Entrada cancelada.')); };
      view.querySelector('#s2-v').onclick = async function () {
        var q = await M().challengeAndVerify({ factorId: f[0].id, code: view.querySelector('#s2-c').value.trim() });
        if (q.error) view.querySelector('#s2-m').textContent = 'Código errado. Tenta outra vez.'; else ok();
      };
    });
  }
  window.NDO_2FA = { cartao: cartao, exigir: exigir };
})();
