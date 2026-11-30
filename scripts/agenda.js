/* Agenda automática de concertos e festivais.
   Fontes legais: Agenda Cultural de Lisboa (dados abertos, CC BY 4.0) e, se houver chave, Ticketmaster Discovery API.
   Corre no GitHub Actions todos os dias e escreve data/agenda.json. Não faz scraping de sites. */
'use strict';
const fs = require('fs');
const HOJE = new Date().toISOString().slice(0, 10);
const SEC = {
  fado: /fado|guitarra portuguesa|fadista/i,
  jazz: /jazz|saxofon|saxophon|\bsax\b/i,
  classica: /cl[aá]ssic|orquestra|[oó]pera|violino|quarteto|sinf[oó]nic|filarm[oó]nic|c[aâ]mara|recital|barroc/i,
  festivais: /festival/i,
  musicais: /musical|espet[aá]culo musical|[oó]pera rock|op[eé]reta/i,
  pop: /\bpop\b|\brock\b|indie|hip[ -]?hop|\brap\b|reggae|blues|\bmetal\b|punk|eletr[oó]n|soul|funk|alternativ|cantautor|banda/i,
  portuguesa: /m[uú]sica portuguesa|portuguesa|tradicional|popular|folk|cante|viola campaniça/i
};
const ORDEM = ['fado', 'jazz', 'classica', 'musicais', 'portuguesa', 'festivais', 'pop'];
function seccao(txt) { for (const k of ORDEM) if (SEC[k].test(txt)) return k; return null; }
const limpa = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&#8217;|&rsquo;/g, "'").replace(/&#8211;|&ndash;/g, '-').replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/\s+/g, ' ').trim();
const txtDe = v => v == null ? '' : typeof v === 'string' ? v : Array.isArray(v) ? v.map(txtDe).join(' ') : typeof v === 'object' ? Object.values(v).map(txtDe).join(' ') : String(v);

async function agendaLx(amostra) {
  const out = [];
  for (let p = 1; p <= 10; p++) {
    let r;
    try { r = await fetch('https://www.agendalx.pt/wp-json/agendalx/v1/events?per_page=100&page=' + p, { headers: { 'User-Agent': 'Saxovyon-agenda/1.0 (https://saxovyon.com)' } }); } catch (e) { console.log('agendalx erro', e.message); break; }
    if (!r.ok) { console.log('agendalx HTTP', r.status); break; }
    const j = await r.json();
    const lista = Array.isArray(j) ? j : (j.events || j.data || []);
    if (!lista.length) break;
    if (p === 1) amostra.agendalx = lista.slice(0, 3);
    for (const e of lista) {
      const titulo = limpa(txtDe(e.title && e.title.rendered != null ? e.title.rendered : e.title));
      const inicio = String(e.StartDate || e.start_date || e.start || '').slice(0, 10);
      const fim = String(e.LastDate || e.end_date || e.end || inicio).slice(0, 10);
      if (!titulo || !inicio || (fim || inicio) < HOJE) continue;
      const nomes = o => o && typeof o === 'object' ? Object.values(o).map(v => v && v.name ? v.name : '').join(' ') : '';
      const catsMus = limpa(nomes(e.categories_name_list) + ' ' + nomes(e.tags_name_list) + ' ' + txtDe(e.subject));
      const cats = catsMus + ' ' + limpa(txtDe(e.subtitle));
      const venue = limpa(nomes(e.venue));
      const sec = seccao(titulo + ' ' + cats + ' ' + limpa(txtDe(e.description)).slice(0, 400));
      if (!sec) continue;
      // só música: a categoria oficial tem de ser de música/concertos (evita fotografia, vinho, teatro, visitas...)
      if (!/m[uú]sica|concert|fado|jazz|[oó]pera|recital|sinf[oó]nic/i.test(catsMus)) continue;
      if (/teatro|visitas|exposi|feiras|gastronomia|cinema|literatura|workshop|oficina|infantil/i.test(catsMus)) continue;
      out.push({ fonte: 'Agenda Cultural de Lisboa', sec, titulo, inicio, fim, local: venue || 'Lisboa', cidade: 'Lisboa', datas: limpa(e.string_dates || ''), url: e.link || e.url || '', img: e.featured_media_large || '', estado: '', cats: catsMus.slice(0, 80) });
    }
  }
  return out;
}

async function ticketmaster(amostra) {
  const key = process.env.TICKETMASTER_KEY;
  if (!key) { console.log('Sem TICKETMASTER_KEY: a saltar.'); return []; }
  const out = [];
  for (let p = 0; p < 5; p++) {
    const u = 'https://app.ticketmaster.com/discovery/v2/events.json?countryCode=PT&classificationName=music&size=200&sort=date,asc&page=' + p + '&apikey=' + encodeURIComponent(key);
    let r; try { r = await fetch(u); } catch (e) { console.log('ticketmaster erro', e.message); break; }
    if (!r.ok) { console.log('ticketmaster HTTP', r.status); break; }
    const j = await r.json();
    const lista = (j._embedded && j._embedded.events) || [];
    if (p === 0) { amostra.ticketmaster = lista.slice(0, 2); console.log('ticketmaster total', j.page && j.page.totalElements); }
    if (!lista.length) break;
    for (const e of lista) {
      const d = e.dates && e.dates.start && e.dates.start.localDate; if (!d || d < HOJE) continue;
      const c = (e.classifications && e.classifications[0]) || {};
      const gen = [c.genre && c.genre.name, c.subGenre && c.subGenre.name, c.segment && c.segment.name].join(' ');
      const v = e._embedded && e._embedded.venues && e._embedded.venues[0];
      const sec = seccao(e.name + ' ' + gen) || (/festival/i.test(e.name) ? 'festivais' : null);
      if (!sec) continue;
      const st = e.dates.status && e.dates.status.code;
      out.push({ fonte: 'Ticketmaster', sec, titulo: limpa(e.name), inicio: d, fim: d, local: v ? limpa(v.name) : '', cidade: v && v.city ? limpa(v.city.name) : '', datas: '', url: e.url || '', img: '', estado: st === 'onsale' ? 'À venda' : st === 'offsale' ? 'Fora de venda' : st === 'cancelled' ? 'Cancelado' : st === 'postponed' ? 'Adiado' : '' });
    }
  }
  return out;
}

(async () => {
  const amostra = {};
  let todos = [];
  for (const f of [agendaLx, ticketmaster]) { try { todos = todos.concat(await f(amostra)); } catch (e) { console.log('falha', f.name, e.message); } }
  const vistos = new Set();
  todos = todos.filter(e => { const k = (e.titulo + e.inicio + e.local).toLowerCase(); if (vistos.has(k)) return false; vistos.add(k); return true; });
  todos.sort((a, b) => a.inicio.localeCompare(b.inicio));
  todos = todos.slice(0, 400);
  const antigo = fs.existsSync('data/agenda.json') ? JSON.parse(fs.readFileSync('data/agenda.json', 'utf8')) : { eventos: [] };
  // se uma fonte falhar por completo não apaga o que já existia
  if (!todos.length && antigo.eventos.length) { console.log('Sem resultados novos: mantém dados antigos.'); process.exit(0); }
  fs.writeFileSync('data/agenda.json', JSON.stringify({ atualizado: new Date().toISOString(), eventos: todos }));
  fs.writeFileSync('data/amostra-fontes.json', JSON.stringify(amostra, null, 1).slice(0, 60000));
  console.log('Eventos:', todos.length);
})();
