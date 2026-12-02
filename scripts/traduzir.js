// Traduz data/pt-textos.json para cada idioma com a API Gemini e guarda em i18n/<lang>.json (só o que falta).
// Precisa da variável GEMINI_KEY (segredo do repositório). Uso: node scripts/traduzir.js
const fs = require('fs');
const KEY = process.env.GEMINI_KEY;
if (!KEY) { console.log('Sem GEMINI_KEY: nada a fazer.'); process.exit(0); }
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
const LINGUAS = { en: 'English', fr: 'French', es: 'Spanish (Spain)', it: 'Italian', ru: 'Russian', de: 'German', zh: 'Simplified Chinese' };
const textos = JSON.parse(fs.readFileSync('data/pt-textos.json', 'utf8'));
const espera = ms => new Promise(r => setTimeout(r, ms));
async function lote(lang, arr) {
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
(async () => {
  for (const lang of Object.keys(LINGUAS)) {
    const f = 'i18n/' + lang + '.json';
    const atual = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
    const falta = textos.filter(t => !atual[t]);
    console.log(lang + ': faltam ' + falta.length);
    for (let i = 0; i < falta.length;) {
      let n = 0, tam = 0; while (i + n < falta.length && n < 40 && tam < 7000) { tam += falta[i + n].length; n++; }
      const arr = falta.slice(i, i + n); const out = await lote(lang, arr);
      if (out) arr.forEach((t, k) => { if (typeof out[k] === 'string' && out[k].trim()) atual[t] = out[k].trim(); });
      i += n; await espera(1500);
      if ((i / n) % 10 === 0) fs.writeFileSync(f, JSON.stringify(atual));
    }
    fs.writeFileSync(f, JSON.stringify(atual));
  }
})();
