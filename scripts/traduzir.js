// Traduz data/pt-textos.json para cada idioma com a API Gemini e guarda em i18n/<lang>.json (só o que falta).
// Precisa da variável GEMINI_KEY (segredo do repositório). Uso: node scripts/traduzir.js
const fs = require('fs');
const KEY = process.env.GEMINI_KEY;
// Sem chave própria, usa a função já existente na Supabase do Saxovyon (que já tem a chave do Gemini e guarda o que traduz).
const FN = 'https://nddhbdbbtroiincgvcea.supabase.co/functions/v1/rapid-endpoint';
const ANON = 'sb_publishable_V3dmEnP2Ns8suBSA357o-g_n4JxJlNs';
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
const LINGUAS = { en: 'English', fr: 'French', es: 'Spanish (Spain)', it: 'Italian', ru: 'Russian', de: 'German', zh: 'Simplified Chinese' };
const textos = JSON.parse(fs.readFileSync('data/pt-textos.json', 'utf8'));
let ocupados = 0, lotes = 0; const INICIO = Date.now();
const { execSync } = require('child_process');
function guardaGit(lang) { if (!process.env.CI) return; try { execSync('git config user.name "Traduções automáticas" && git config user.email actions@users.noreply.github.com && git add i18n data && (git diff --cached --quiet || git commit -q -m "Traduções: ' + lang + '") && git pull -q --rebase && git push -q', { stdio: 'inherit', shell: '/bin/bash' }); } catch (e) { console.log('git: ' + e.message); } }
const espera = ms => new Promise(r => setTimeout(r, ms));
async function loteFn(lang, arr) {
  for (let t = 0; t < 6; t++) {
    try {
      const r = await fetch(FN, { method: 'POST', headers: { 'content-type': 'application/json', apikey: ANON, authorization: 'Bearer ' + ANON }, body: JSON.stringify({ modo: 'traduzir', lang, textos: arr }) });
      if (!r.ok) { console.log('função: HTTP ' + r.status); await espera(10000 * (t + 1)); continue; }
      const j = await r.json();
      if (Array.isArray(j.t)) { if (j.ocupado) { ocupados++; console.log('limite do Gemini; espera ' + ocupados); await espera(70000); } else ocupados = 0; return j.t; }
    } catch (e) { console.log('função: ' + e.message); await espera(5000); }
  }
  return null;
}
async function lote(lang, arr) {
  if (!KEY) return loteFn(lang, arr);
  const prompt = 'Translate each string of this JSON array from European Portuguese to ' + LINGUAS[lang] + '. It is text of a free music-learning website (lessons for violin, saxophone, piano, classical guitar). ' +
    'Rules: keep the same order and the same number of items; keep numbers, URLs, emojis, brand names (Saxovyon) and proper names; use the standard musical terminology of the target language (e.g. "semínima" = quarter note; note names Dó Ré Mi → do re mi in French/Spanish/Italian/Russian, C D E in English/German/Chinese); ' +
    'keep the friendly, clear tone; do not add explanations. Answer ONLY with a JSON array of strings.\n' + JSON.stringify(arr);
  for (let t = 0; t < 5; t++) {
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent?key=' + KEY, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, responseMimeType: 'application/json' } })
      });
      if (r.status === 429 || r.status >= 500) { await espera(8000 * (t + 1)); continue; }
      const j = await r.json(); const s = j.candidates && j.candidates[0].content.parts[0].text;
      const out = JSON.parse(s); if (Array.isArray(out) && out.length === arr.length) return out;
    } catch (e) { await espera(4000); }
  }
  return null;
}
function grava(f, atual) {
  // junta com a versão que já está no servidor (as traduções manuais ganham) para nunca apagar o trabalho de outros
  if (process.env.CI) { try { execSync('git fetch -q origin main', { stdio: 'ignore' }); const r = JSON.parse(execSync('git show origin/main:' + f, { maxBuffer: 1 << 28 }).toString()); Object.assign(atual, r); } catch (e) { console.log('merge: ' + e.message); } }
  fs.writeFileSync(f, JSON.stringify(atual));
}
(async () => {
  for (const lang of Object.keys(LINGUAS)) {
    const f = 'i18n/' + lang + '.json';
    const atual = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
    const falta = textos.filter(t => !atual[t]);
    console.log(lang + ': faltam ' + falta.length);
    for (let i = 0; i < falta.length;) {
      if (ocupados >= 14 || Date.now() - INICIO > 5 * 3600 * 1000) { console.log('a parar: limite do servidor ou tempo'); break; }
      let n = 0, tam = 0; while (i + n < falta.length && n < 60 && tam < 9000) { tam += falta[i + n].length; n++; }
      const arr = falta.slice(i, i + n); let out = await lote(lang, arr);
      if (!KEY && out && out.some(x => !x)) { await espera(15000); const re = arr.filter((t, k) => !out[k]); const o2 = await lote(lang, re); let q = 0; if (o2) out = out.map((x, k) => x || o2[q++] || null); }
      if (out) arr.forEach((t, k) => { if (typeof out[k] === 'string' && out[k].trim()) atual[t] = out[k].trim(); });
      i += n; await espera(6500);
      if ((++lotes) % 8 === 0) { grava(f, atual); guardaGit(lang); }
    }
    grava(f, atual); guardaGit(lang);
    if (ocupados >= 14) break;
  }
})();
