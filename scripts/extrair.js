// Percorre o site em português e junta todos os textos que o dicionário ainda não traduz → data/pt-textos.json
// Uso: node scripts/extrair.js   (precisa de playwright e de um servidor em http://localhost:8099)
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 420, height: 900 } });
  await p.goto('http://localhost:8099/index.html'); await p.waitForTimeout(2000);
  await p.evaluate(() => { if (window.Nuvem) window.Nuvem.dentro = () => true; });
  const { rotas, aulas } = await p.evaluate(() => ({
    rotas: Object.keys(window.NDO_ROTAS || {}),
    aulas: Object.values(window.CURSO || {}).reduce((a, v) => a.concat(v.map(l => l.id)), [])
  }));
  const hashes = [];
  rotas.filter(r => !/^(lesson|song|teste|legal|post|topic|topico|sala|tema|u|user|membro|professor|obra|compositor|agenda|moderacao|estudio|entrar|nova-senha|novo-topico|nova-sala|instrumento)$/.test(r)).forEach(r => hashes.push('#' + r));
  ['violino', 'saxofone', 'piano', 'viola'].forEach(i => { hashes.push('#instrumento/' + i); hashes.push('#percurso/' + i); });
  hashes.push('#legal/privacidade', '#legal/termos', '#estudio', '#agenda', '#entrar', '#novo-topico');
  aulas.forEach(id => hashes.push('#lesson/' + id));
  const todos = new Set();
  for (const h of hashes) {
    await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(450);
    const a = await p.evaluate(() => {
      const out = [];
      const norm = s => s.replace(/\s+/g, ' ').trim();
      const w = document.createTreeWalker(document.querySelector('#view') || document.body, NodeFilter.SHOW_TEXT);
      let n; while (n = w.nextNode()) {
        const el = n.parentElement; if (!el || el.closest('.abc,.pauta,svg,script,style,textarea,code,[data-i18n-skip]')) continue;
        out.push(norm(n.nodeValue));
      }
      document.querySelectorAll('#view [aria-label],#view [placeholder],#view [title],#view [alt]').forEach(e => ['aria-label', 'placeholder', 'title', 'alt'].forEach(k => { const v = e.getAttribute(k); if (v) out.push(norm(v)); }));
      return out;
    });
    a.forEach(t => todos.add(t));
  }
  const lista = await p.evaluate(ts => {
    window.NDO_I18N.set('en');
    return ts.filter(t => t.length > 2 && t.length <= 1500 && /[A-Za-zÀ-ÿ]{3,}/.test(t) && !/^(https?:\/\/|www\.)/.test(t) && t.indexOf('@') < 0 && window.NDO_I18N.t(t) === t);
  }, [...todos]);
  const final = [...new Set(lista)].sort();
  fs.writeFileSync('data/pt-textos.json', JSON.stringify(final));
  console.log(final.length + ' textos, ' + final.join('').length + ' caracteres');
  await b.close();
})();
