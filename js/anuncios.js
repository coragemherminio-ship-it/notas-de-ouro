/* Faixa de anúncios e modo de manutenção (definidos na página de administração). Falha em silêncio se não existirem. */
(function () {
  var N = window.Nuvem, sb = N && N.sb; if (!sb) return;
  function fecha(id) { try { sessionStorage.setItem('ndo_an_' + id, '1'); } catch (e) {} }
  function fechado(id) { try { return sessionStorage.getItem('ndo_an_' + id); } catch (e) { return null; } }
  Promise.all([sb.from('config_site').select('valor').eq('chave', 'manutencao').maybeSingle(), sb.from('anuncios').select('id,texto,tipo').order('criado', { ascending: false }).limit(1)]).then(function (r) {
    var m = r[0] && r[0].data && r[0].data.valor;
    if (m && m.ativo) { document.body.insertAdjacentHTML('afterbegin', '<div style="position:fixed;inset:0;z-index:9999;background:#0D0905;color:#F3E9CF;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:18px/1.5 Georgia,serif">' + String(m.mensagem || 'Voltamos já.').replace(/[&<>]/g, '') + '</div>'); return; }
    var a = r[1] && r[1].data && r[1].data[0]; if (!a || fechado(a.id)) return;
    var d = document.createElement('div'); d.setAttribute('role', 'status');
    d.style.cssText = 'position:sticky;top:0;z-index:60;background:#2A2012;color:#F3E9CF;border-bottom:1px solid #D9A93F;padding:8px 40px 8px 14px;font-size:14px;position:relative';
    d.textContent = a.texto; var b = document.createElement('button'); b.textContent = '×'; b.setAttribute('aria-label', 'Fechar');
    b.style.cssText = 'position:absolute;right:6px;top:2px;background:none;border:0;color:inherit;font-size:22px;cursor:pointer'; b.onclick = function () { fecha(a.id); d.remove(); };
    d.appendChild(b); document.body.insertBefore(d, document.body.firstChild);
  }).catch(function () {});
})();
