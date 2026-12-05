#!/usr/bin/env python3
"""Gera as páginas estáticas do Saxovyon (para o Google) a partir dos dados reais do site.
Uso: (servidor local na porta 8099)  python3 scripts/seo-gerar.py
Cria: licoes/, musicas/, obras/, compositores/, páginas-hub, páginas de instrumento e sitemap-novo.xml.
Cada página tem texto próprio e um botão que abre a parte certa da aplicação."""
import json, re, os, shutil, html, datetime, unicodedata
from playwright.sync_api import sync_playwright

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(RAIZ)
SITE = 'https://saxovyon.com'
HOJE = datetime.date.today().isoformat()
E = html.escape

INST = {  # chave do curso -> (nome, pasta, frase)
    'violino': ('Violino', 'violino'), 'saxofone': ('Saxofone', 'saxofone'), 'piano': ('Piano', 'piano'),
    'viola': ('Viola clássica', 'viola'), 'guitarra': ('Guitarra portuguesa', 'guitarra-portuguesa'), 'bateria': ('Bateria', 'bateria')}
CURSO_NOME = {'teoria': 'teoria musical', 'partituras': 'leitura de partituras', 'ensino': 'ensino da música (para professores)', 'superior': 'música (nível superior)'}
MUS_INST = {'v': 'violino', 's': 'saxofone', 'g': 'guitarra portuguesa', 'p': 'piano', 'w': 'viola clássica'}
OBRA_F = [(1, 'violino ou guitarra clássica'), (2, 'saxofone alto'), (4, 'saxofone tenor'), (8, 'piano'), (16, 'viola clássica')]

def slug(t):
    t = unicodedata.normalize('NFD', t); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')

def limpa(x):  # só <b> e <i>
    x = re.sub(r'<(?!/?(b|i|em|strong)\b)[^>]*>', '', str(x))
    return x

def texto(x):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', str(x))).strip()

# ---------- 1. dados ----------
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto('http://localhost:8099/index.html'); pg.wait_for_timeout(3000)
    D = pg.evaluate("""()=>({curso:CURSO, musicas:MUSICAS.map(m=>({id:m.id,titulo:m.titulo,autor:m.autor,nv:m.nv,hist:m.hist,dica:m.dica,tipo:m.tipo,
        inst:['v','s','g','p','w'].filter(k=>m[k])})), mestres:NDO_MESTRES})""")
    b.close()
obras = json.load(open('data/obras.json', encoding='utf-8'))
agenda = json.load(open('data/agenda.json', encoding='utf-8')) if os.path.exists('data/agenda.json') else {'eventos': []}

# ---------- 2. modelo ----------
HUBS = [('/aprender-musica/', 'Aprender música'), ('/escola-de-musica/', 'Escola de música'), ('/licoes/', 'Lições de música'), ('/planos-de-estudo/', 'Planos de estudo'),
        ('/musicas/', 'Músicas'), ('/partituras/', 'Partituras'), ('/fado/', 'Fado'), ('/obras-completas/', 'Obras completas'), ('/compositores/', 'Compositores'),
        ('/mestres-e-interpretes/', 'Mestres e intérpretes'), ('/colecoes/', 'Coleções'), ('/agenda-de-concertos/', 'Agenda de concertos'),
        ('/afinador/', 'Afinador'), ('/metronomo/', 'Metrónomo'), ('/misturador/', 'Misturador'), ('/estudio-de-composicao/', 'Estúdio de composição'),
        ('/forum/', 'Fórum'), ('/professores/', 'Professores'), ('/salas-de-video/', 'Salas de vídeo')]
INSTLINKS = [('/' + v[1] + '/', v[0]) for v in INST.values()]
CSS = '<link rel="stylesheet" href="/css/seo.css">'
paginas = []  # (url, prioridade)

def escreve(url, titulo, desc, h1, corpo, app, ld=None, prio='0.6', migalhas=None):
    """url '/licoes/x/' ; app '#lesson/x' (rota da aplicação)"""
    pasta = url.strip('/'); os.makedirs(pasta, exist_ok=True)
    mig = migalhas or []
    bc = '<nav class="mig" aria-label="Onde estás"><a href="/">Saxovyon</a>' + ''.join(' › <a href="%s">%s</a>' % (u, E(n)) for u, n in mig) + '</nav>'
    lds = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (u, n) in enumerate([('/', 'Saxovyon')] + mig + [(url, h1)])]}]
    if ld: lds.append(ld)
    ldh = ''.join('<script type="application/ld+json">%s</script>' % json.dumps(x, ensure_ascii=False) for x in lds)
    cta = '<a class="b" href="/%s">Abrir no Saxovyon (grátis)</a>' % app if app else '<a class="b" href="/">Entrar no Saxovyon (grátis)</a>'
    rod = '<p class="nv">' + ' · '.join('<a href="%s">%s</a>' % (u, E(n)) for u, n in INSTLINKS) + '</p><p class="nv">' + ' · '.join('<a href="%s">%s</a>' % (u, E(n)) for u, n in HUBS) + '</p>'
    redir = "<script>try{if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true)location.replace('/%s')}catch(e){}</script>" % app if app else ''
    h = ('<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
         '<title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s%s"><meta name="robots" content="index,follow,max-image-preview:large">'
         '<meta property="og:type" content="website"><meta property="og:site_name" content="Saxovyon"><meta property="og:locale" content="pt_PT">'
         '<meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:url" content="%s%s">'
         '<meta property="og:image" content="%s/img/capa.jpg?v=8"><meta name="theme-color" content="#0D0905"><link rel="icon" href="/img/icon-192.png?v=231">%s%s%s</head>'
         '<body><main>%s<h1>%s</h1>%s%s<hr><footer>%s<p class="nv"><a href="/">Saxovyon</a> · aprender música de graça, em português.</p></footer></main></body></html>') % (
        E(titulo), E(desc), SITE, url, E(titulo), E(desc), SITE, url, SITE, CSS, ldh, redir, bc, E(h1), corpo, cta, rod)
    open(pasta + '/index.html', 'w', encoding='utf-8').write(h)
    paginas.append((url, prio))

def lista(itens):  # itens: (href, texto, extra)
    return '<ul class="ls">' + ''.join('<li><a href="%s">%s</a>%s</li>' % (u, E(t), (' <span>' + E(e) + '</span>') if e else '') for u, t, e in itens) + '</ul>'

# ---------- 3. lições ----------
for d in ['licoes', 'musicas', 'obras', 'compositores']:
    shutil.rmtree(d, ignore_errors=True)
licoes_por = {}
for chave, ls in D['curso'].items():
    nome = INST[chave][0] if chave in INST else CURSO_NOME.get(chave, chave)
    licoes_por[chave] = (nome, ls)
    for i, l in enumerate(ls):
        partes = []
        if l.get('obj'): partes.append('<p class="obj"><b>Objetivo:</b> %s</p>' % E(texto(l['obj'])))
        for bl in l.get('corpo', []):
            t = bl.get('t')
            if t == 'p': partes.append('<p>%s</p>' % limpa(bl['x']))
            elif t == 'l': partes.append('<ul>%s</ul>' % ''.join('<li>%s</li>' % limpa(y) for y in bl['x']))
            elif t == 'passos': partes.append('<ol>%s</ol>' % ''.join('<li>%s</li>' % limpa(y) for y in bl['x']))
            elif t == 'dica': partes.append('<p class="dica">%s</p>' % limpa(bl['x']))
            elif t == 'quiz': partes.append('<p><b>Pergunta:</b> %s <i>%s</i></p>' % (E(texto(bl.get('q', ''))), E(texto(bl.get('e', '')))))
        desc = ('%s (%s). %s' % (l['titulo'].rstrip('.:?!'), nome.lower(), texto(l.get('obj') or l.get('sub') or l['titulo'])))[:155]
        prev = ('/licoes/%s/' % ls[i - 1]['id'], ls[i - 1]['titulo']) if i else None
        nxt = ('/licoes/%s/' % ls[i + 1]['id'], ls[i + 1]['titulo']) if i + 1 < len(ls) else None
        nav = '<p class="nv">' + (' ← <a href="%s">%s</a>' % (prev[0], E(prev[1])) if prev else '') + (' → <a href="%s">%s</a>' % (nxt[0], E(nxt[1])) if nxt else '') + '</p>'
        ld = {"@context": "https://schema.org", "@type": "LearningResource", "name": l['titulo'], "description": desc, "inLanguage": "pt-PT", "isAccessibleForFree": True,
              "learningResourceType": "Lição", "timeRequired": "PT%dM" % int(l.get('min') or 5), "provider": {"@type": "Organization", "name": "Saxovyon", "url": SITE}}
        escreve('/licoes/%s/' % l['id'], '%s – lição de %s | Saxovyon' % (l['titulo'], nome.lower()), desc, l['titulo'],
                '<p class="sub">%s · %s min · lição grátis de %s</p>%s%s' % (E(l.get('sub', '')), l.get('min', ''), E(nome.lower()), ''.join(partes), nav),
                '#lesson/%s' % l['id'], ld, '0.5', [('/licoes/', 'Lições de música')])

corpo = '<p>Lições gratuitas, em português, com imagens, sons e exercícios. Escolhe o instrumento ou o tema e começa pela primeira lição.</p>'
for chave, (nome, ls) in licoes_por.items():
    corpo += '<h2>%s (%d lições)</h2>%s' % (E(nome), len(ls), lista([('/licoes/%s/' % l['id'], l['titulo'], l.get('sub', '')) for l in ls]))
escreve('/licoes/', 'Lições de música grátis: violino, saxofone, piano, viola, guitarra portuguesa e bateria | Saxovyon',
        'Mais de %d lições de música grátis em português: violino, saxofone, piano, viola clássica, guitarra portuguesa, bateria, teoria e leitura de partituras.' % sum(len(v[1]) for v in licoes_por.values()),
        'Lições de música grátis', corpo, '#learn', None, '0.9')

# ---------- 4. músicas ----------
mus = D['musicas']
import collections
cont_m = collections.Counter(m['titulo'] for m in mus)
for m in mus:
    insts = [MUS_INST[k] for k in m['inst']]
    corpo = '<p class="sub">%s · nível %s · %s</p>' % (E(m.get('autor') or 'Saxovyon'), m.get('nv', ''), E(', '.join(insts)) if insts else '')
    if m.get('hist'): corpo += '<h2>A história</h2><p>%s</p>' % limpa(m['hist'])
    if m.get('dica'): corpo += '<h2>Como tocar</h2><p>%s</p>' % limpa(m['dica'])
    corpo += '<p>Partitura com som, ritmo e notas, para tocar ao teu ritmo. Podes ouvir, abrandar e aprender por partes no Saxovyon.</p>'
    desc = ('Partitura grátis de "%s"%s com som, para %s. Aprende a tocar por partes, ao teu ritmo.' % (m['titulo'], (' (' + m['autor'] + ')') if m.get('autor') and m['autor'] != 'Saxovyon' else '', ', '.join(insts) or 'vários instrumentos'))[:160]
    ld = {"@context": "https://schema.org", "@type": "MusicComposition", "name": m['titulo'], "inLanguage": "pt-PT"}
    if m.get('autor'): ld["composer"] = {"@type": "Person" if m['autor'] != 'Saxovyon' else "Organization", "name": m['autor']}
    escreve('/musicas/%s/' % m['id'], 'Partitura de %s%s%s | Saxovyon' % (m['titulo'], (' – ' + m['autor']) if m.get('autor') else '', (' (' + ', '.join(insts) + ')') if cont_m[m['titulo']] > 1 and insts else ''), desc, m['titulo'], corpo, '#song/%s' % m['id'], ld, '0.5', [('/musicas/', 'Músicas')])
corpo = '<p>Músicas e exercícios com partitura e som, para violino, saxofone, piano, viola clássica, guitarra portuguesa e bateria. São tradicionais, clássicas em domínio público ou originais do Saxovyon.</p>'
for rot, tipo in [('Originais do Saxovyon', 'original'), ('Tradicionais', 'tradicional'), ('Clássicas', 'classico'), ('Exercícios', 'exercicio')]:
    ms = [m for m in mus if m['tipo'] == tipo]
    if ms: corpo += '<h2>%s (%d)</h2>%s' % (rot, len(ms), lista([('/musicas/%s/' % m['id'], m['titulo'], m.get('autor') or '') for m in ms]))
escreve('/musicas/', 'Músicas para tocar com partitura e som | Saxovyon', 'Mais de %d músicas e exercícios com partitura e som, grátis: tradicionais, clássicas e originais, para vários instrumentos.' % len(mus), 'Músicas para tocar', corpo, '#songs', None, '0.9')

# ---------- 5. obras e compositores ----------
def inst_obra(f): return ', '.join(n for b, n in OBRA_F if int(f or 0) & b)
por_comp = {}
for o in obras: por_comp.setdefault(o['c'], []).append(o)
mest = {}
for k, lst in D['mestres'].items():
    for m in lst: mest.setdefault(m['n'], m)
for o in obras:
    t = o['t'] + (' – ' + o['mv'] if o.get('mv') else '')
    corpo = ('<p class="sub">%s (%s)</p><p>Parte: <b>%s</b>. Tom %s, compasso %s, %s compassos aproximadamente, nível %s de 6. Instrumentos: %s.</p>'
             '<p>Partitura real, convertida de edição livre, com som e "aprender por partes".</p>') % (E(o['c']), E(o.get('a', '')), E(o.get('p', '')), E(str(o.get('k', ''))), E(str(o.get('m', ''))), E(str(o.get('n', ''))), E(str(o.get('lv', ''))), E(inst_obra(o.get('f')) or 'vários'))
    if o.get('src') or o.get('lic'): corpo += '<p class="peq">Fonte: %s. Licença: %s.</p>' % (E(str(o.get('src', ''))), E(str(o.get('lic', 'domínio público'))))
    corpo += '<p><a href="/compositores/%s/">Todas as obras de %s</a></p>' % (slug(o['c']), E(o['c']))
    escreve('/obras/%s/' % o['id'], '%s – %s%s: partitura grátis | Saxovyon' % (t, o['c'], (' (' + o['p'] + ')') if o.get('p') else ''), ('Partitura de %s, %s, com som e para tocar por partes. Grátis, no Saxovyon.' % (t, o['c']))[:160],
            t, corpo, '#obra/%s' % o['id'], {"@context": "https://schema.org", "@type": "MusicComposition", "name": o['t'], "composer": {"@type": "Person", "name": o['c']}}, '0.4',
            [('/obras-completas/', 'Obras completas'), ('/compositores/%s/' % slug(o['c']), o['c'])])
for c, os_ in sorted(por_comp.items()):
    m = mest.get(c, {})
    corpo = '<p class="sub">%s%s</p>' % (E(os_[0].get('a', '')), (' · ' + E(m['p'])) if m.get('p') else '')
    if m.get('t'): corpo += '<p>%s</p>' % E(m['t'])
    if m.get('o'): corpo += '<h2>Obras mais importantes</h2><ul>%s</ul>' % ''.join('<li>%s</li>' % E(x) for x in m['o'])
    corpo += '<h2>Partituras no Saxovyon (%d)</h2>%s' % (len(os_), lista([('/obras/%s/' % o['id'], o['t'] + (' – ' + o['mv'] if o.get('mv') else ''), o.get('p', '')) for o in os_]))
    escreve('/compositores/%s/' % slug(c), '%s: biografia e partituras grátis | Saxovyon' % c, ('%s (%s): quem foi e %d partituras grátis com som para tocar.' % (c, os_[0].get('a', ''), len(os_)))[:160], c, corpo, '#compositor/%s' % slug(c),
            {"@context": "https://schema.org", "@type": "Person", "name": c}, '0.6', [('/compositores/', 'Compositores')])
escreve('/compositores/', 'Compositores: biografias e partituras grátis | Saxovyon', 'Bach, Mozart, Beethoven, Sor, Satie e mais %d compositores, com biografia e partituras grátis com som.' % (len(por_comp) - 5), 'Compositores',
        '<p>Compositores com partituras em domínio público ou de licença livre, ordenados por número de obras.</p>' + lista([('/compositores/%s/' % slug(c), c, '%d partituras' % len(v)) for c, v in sorted(por_comp.items(), key=lambda x: (-len(x[1]), x[0]))]), '#biblioteca', None, '0.9')
escreve('/obras-completas/', 'Obras completas: %d partituras reais grátis com som | Saxovyon' % len(obras), '%d partituras completas de Bach, Mozart, Beethoven, Sor, Carcassi, Satie e outros, para violino, saxofone, piano, viola e guitarra clássica.' % len(obras),
        'Obras completas', '<p>Partituras reais, convertidas de edições livres (Mutopia, domínio público), com som e aprendizagem por partes.</p>' + ''.join(
            '<h2>%s</h2>%s' % (E(c), lista([('/obras/%s/' % o['id'], o['t'] + (' – ' + o['mv'] if o.get('mv') else ''), o.get('p', '')) for o in v])) for c, v in sorted(por_comp.items(), key=lambda x: (-len(x[1]), x[0]))[:60]) +
        '<p>Mais compositores na <a href="/compositores/">lista completa</a>.</p>', '#obras', None, '0.9')

# ---------- 6. mestres ----------
corpo = '<p>Os grandes nomes de cada instrumento: quem foram, onde viveram e que obras importa conhecer.</p>'
for k, lst in D['mestres'].items():
    corpo += '<h2>%s</h2>' % E(INST[k][0])
    for m in lst: corpo += '<h3>%s <span>(%s · %s)</span></h3><p>%s</p>' % (E(m['n']), E(m.get('a', '')), E(m.get('p', '')), E(m.get('t', '')))
escreve('/mestres-e-interpretes/', 'Mestres e intérpretes: violino, saxofone, piano, viola, guitarra portuguesa e bateria | Saxovyon', 'Os grandes mestres e intérpretes de cada instrumento: biografia e obras importantes. Violino, saxofone, piano, viola, guitarra portuguesa e bateria.', 'Mestres e intérpretes', corpo, '#artistas', None, '0.8')

# ---------- 7. agenda ----------
ev = agenda.get('eventos', [])
corpo = '<p>Concertos de música clássica, fado e música portuguesa, atualizados automaticamente a partir de agendas culturais públicas.</p>' + (
    '<ul class="ls">' + ''.join('<li><b>%s</b> <span>%s · %s · %s</span></li>' % (E(e['titulo']), E(e.get('datas', '')), E(e.get('local', '')), E(e.get('cidade', ''))) for e in ev[:25]) + '</ul>' if ev else '')
escreve('/agenda-de-concertos/', 'Agenda de concertos: clássica, fado e música portuguesa | Saxovyon', 'Agenda de concertos de música clássica, fado e música portuguesa em Portugal, atualizada automaticamente.', 'Agenda de concertos', corpo, '#agenda', None, '0.7')

# ---------- 8. páginas de tema ----------
n_lic = sum(len(v[1]) for v in licoes_por.values())
TEMAS = [
 ('/notas-de-ouro/', 'Notas de Ouro: agora Saxovyon, escola de música grátis | Saxovyon', 'Notas de Ouro (notasdeouro.com)', '#home', 'Notas de Ouro (notasdeouro.com) é o nome antigo do Saxovyon: escola de música grátis, com lições, partituras, afinador e metrónomo, em português.',
  '<p><b>Notas de Ouro</b> (notasdeouro.com) é o nome antigo do <b>Saxovyon</b>. O site é o mesmo, gratuito e em português, e o endereço antigo continua a levar-te ao novo.</p><h2>O que encontras no Saxovyon</h2><ul><li><a href="/licoes/">Lições de música</a> do zero, para seis instrumentos</li><li><a href="/partituras/">Partituras</a> com som</li><li><a href="/afinador/">Afinador</a> e <a href="/metronomo/">metrónomo</a></li><li><a href="/estudio-de-composicao/">Estúdio de composição</a>, <a href="/forum/">fórum</a> e <a href="/professores/">professores</a></li></ul><h2>Instrumentos</h2>' + lista([(u, n, '') for u, n in INSTLINKS])),
 ('/aprender-musica/', 'Aprender música de graça, do zero | Saxovyon', 'Aprender música', '#learn', 'Aprende música do zero, de graça e em português: %d lições com imagens e sons, partituras, afinador e metrónomo, para violino, saxofone, piano, viola, guitarra portuguesa e bateria.' % n_lic,
  '<p>O Saxovyon é um site gratuito para aprender música. Não precisas de saber nada: as lições começam no pulso e nas notas e avançam passo a passo até à interpretação de obras.</p><h2>Escolhe o teu instrumento</h2>' + lista([(u, n, '') for u, n in INSTLINKS]) + '<h2>Tudo grátis</h2><ul><li>%d lições curtas, com imagens, sons e exercícios</li><li>Partituras com som para tocar por partes</li><li>Afinador com microfone e metrónomo</li><li>Instrumentos virtuais para experimentar as notas</li><li>Plano de estudo semanal e fórum de dúvidas</li></ul><p><a href="/licoes/">Ver todas as lições</a></p>' % n_lic),
 ('/escola-de-musica/', 'Escola de música online grátis | Saxovyon', 'Escola de música online', '#learn', 'Escola de música online e grátis: aulas, partituras, plano de estudo, afinador, estúdio e comunidade, para seis instrumentos, em português.',
  '<p>O Saxovyon funciona como uma escola de música online, aberta a todos e gratuita: percurso de lições por nível, treino, partituras, ferramentas, professores e salas de vídeo para estudar em grupo.</p><h2>O que encontras</h2><ul><li><a href="/licoes/">Aulas e lições</a> do nível zero ao superior</li><li><a href="/planos-de-estudo/">Planos de estudo</a> semanais</li><li><a href="/professores/">Professores</a> e <a href="/salas-de-video/">salas de vídeo</a></li><li><a href="/estudio-de-composicao/">Estúdio de composição</a></li><li><a href="/forum/">Fórum</a> da comunidade</li></ul><h2>Instrumentos</h2>' + lista([(u, n, '') for u, n in INSTLINKS])),
 ('/planos-de-estudo/', 'Planos de estudo de música grátis | Saxovyon', 'Planos de estudo de música', '#plano', 'Plano de estudo semanal de música, grátis: o que estudar a cada dia, quanto tempo e por que ordem, para qualquer instrumento.',
  '<p>Um bom plano vale mais do que muitas horas sem rumo. O plano de estudo do Saxovyon organiza a semana em blocos curtos: aquecimento, técnica, música e revisão, com o tempo que tens disponível.</p><h2>Como funciona</h2><ol><li>Escolhes o instrumento e o teu nível</li><li>Dizes quantos minutos tens por dia</li><li>Recebes a semana organizada, lição a lição</li></ol><p>Estudar pouco todos os dias dá melhores resultados do que muito num só dia.</p>'),
 ('/partituras/', 'Partituras grátis com som: clássicas, tradicionais e originais | Saxovyon', 'Partituras grátis', '#songs', 'Partituras grátis com som para violino, saxofone, piano, viola, guitarra portuguesa e bateria: mais de %d peças e %d obras completas.' % (len(mus), len(obras)),
  '<p>Partituras para tocar, com som e aprendizagem por partes. Todas de domínio público, licença livre ou originais do Saxovyon.</p><ul><li><a href="/musicas/">Músicas e exercícios (%d)</a></li><li><a href="/obras-completas/">Obras completas (%d)</a></li><li><a href="/compositores/">Compositores</a></li></ul><h2>Por instrumento</h2>%s' % (len(mus), len(obras), lista([(u, 'Partituras de ' + n.lower(), '') for u, n in INSTLINKS]))),
 ('/fado/', 'Fado: história, guitarra portuguesa e como tocar | Saxovyon', 'Fado', '#fado', 'Fado e guitarra portuguesa: história, afinações de Lisboa e Coimbra, fados tradicionais e lições para tocar, grátis.',
  '<p>O fado é a canção de Portugal, Património Imaterial da Humanidade. A guitarra portuguesa, com as suas seis ordens de cordas, dá-lhe a voz inconfundível.</p><h2>Aprende a tocar</h2><ul><li><a href="/guitarra-portuguesa/">Guitarra portuguesa do zero</a></li><li><a href="/musicas/">Fados e músicas tradicionais com partitura</a></li><li><a href="/mestres-e-interpretes/">Mestres da guitarra portuguesa</a></li></ul>'),
 ('/colecoes/', 'Coleções de música: Bach, Sor, exercícios e originais | Saxovyon', 'Coleções', '#colecoes', 'Coleções de peças organizadas por compositor, instrumento e nível, com partitura e som.',
  '<p>Conjuntos de peças reunidos por tema, compositor ou nível, para estudares com um fio condutor.</p>' + lista([('/compositores/', 'Compositores', ''), ('/obras-completas/', 'Obras completas', ''), ('/musicas/', 'Músicas e exercícios', '')])),
 ('/afinador/', 'Afinador online grátis: violino, saxofone, viola, guitarra portuguesa | Saxovyon', 'Afinador online grátis', '#tuner', 'Afinador online grátis com microfone: violino, viola, guitarra portuguesa (Lisboa e Coimbra), saxofone alto e tenor e piano.',
  '<p>Afinador gratuito que usa o microfone do telemóvel ou do computador, sem instalar nada. Mostra a nota e se estás baixo ou alto.</p><ul><li>Violino: Sol, Ré, Lá, Mi</li><li>Viola clássica: afinação das seis cordas</li><li>Guitarra portuguesa: afinações de Lisboa e de Coimbra</li><li>Saxofone alto e tenor: nota escrita e nota real</li></ul>'),
 ('/metronomo/', 'Metrónomo online grátis (metronomo) | Saxovyon', 'Metrónomo online grátis', '#metro', 'Metrónomo online grátis (metronomo): batidas por minuto, compassos e acentos, para estudar com pulso certo.',
  '<p>Metrónomo gratuito (ou metronomo, sem acento) para estudar com pulsação certa. Escolhe os batimentos por minuto, o compasso e os acentos.</p><p>Começa devagar e só aumenta a velocidade quando tocares sem erros.</p>'),
 ('/misturador/', 'Misturador de ritmo e acordes grátis | Saxovyon', 'Misturador de ritmo e acordes', '#mix', 'Misturador gratuito de ritmo e acordes: cria um acompanhamento e toca por cima.',
  '<p>Combina uma base rítmica com uma sequência de acordes e ouve o resultado em tempo real. Ideal para improvisar e para treinar a ouvido.</p>'),
 ('/estudio-de-composicao/', 'Estúdio de composição e estúdio de música online grátis | Saxovyon', 'Estúdio de composição', '#estudio', 'Estúdio de música online e grátis: compõe melodias, ouve-as, guarda e partilha. Composição para principiantes.',
  '<p>Um estúdio de música no navegador. Escreves as notas na pauta, ouves o resultado e guardas as tuas composições na conta, sem instalar programas.</p>'),
 ('/forum/', 'Fórum de música: dúvidas, dicas e comunidade | Saxovyon', 'Fórum', '#forum', 'Fórum de música em português: pergunta dúvidas, partilha dicas e fala com outros alunos e professores.',
  '<p>A comunidade do Saxovyon: tópicos por instrumento, dúvidas de teoria e partilha de progressos. Escrevemos todos com respeito.</p>'),
 ('/professores/', 'Professores de música: encontra ou oferece aulas | Saxovyon', 'Professores', '#professores', 'Professores de música: encontra quem ensine o teu instrumento ou oferece as tuas aulas.',
  '<p>Diretório de professores da comunidade, por instrumento. Se ensinas, podes apresentar-te e receber alunos.</p>'),
 ('/salas-de-video/', 'Salas de vídeo para tocar e estudar em grupo | Saxovyon', 'Salas de vídeo', '#salas', 'Salas de vídeo gratuitas para estudar, tocar e tirar dúvidas em grupo com outros músicos.',
  '<p>Entra numa sala de vídeo para estudar com outros alunos, ensaiar ou assistir a uma aula em grupo.</p>'),
]
for url, tit, h1, app, desc, corpo in TEMAS:
    escreve(url, tit, desc, h1, corpo, app, None, '0.8')

# ---------- 9. instrumentos ----------
FRASE = {
 'violino': 'Aprende violino de graça: postura, arco, afinação, primeiras notas e músicas, com lições curtas e imagens.',
 'saxofone': 'Aprende saxofone alto e tenor de graça: embocadura, respiração, notas, escalas e músicas.',
 'piano': 'Aprende piano de graça: teclado, duas mãos, leitura em duas pautas, escalas, acordes e peças.',
 'viola': 'Aprende viola clássica (guitarra clássica) de graça: postura, mão direita, notas, acordes e peças de Sor, Carcassi e Tárrega.',
 'guitarra': 'Aprende guitarra portuguesa de graça: partes, afinações de Lisboa e Coimbra, ordens, notas, acordes e fado.',
 'bateria': 'Aprende bateria de graça: as peças do kit, baquetas, pulso, rudimentos e ritmos, com bateria virtual.'}
for k, (nome, pasta) in INST.items():
    ls = licoes_por.get(k, ('', []))[1]
    ms = [m for m in mus if {'violino': 'v', 'saxofone': 's', 'guitarra': 'g', 'piano': 'p', 'viola': 'w'}.get(k) in m['inst']]
    corpo = '<p>%s As lições são curtas, em português, e começam do zero.</p><h2>Lições de %s (%d)</h2>%s' % (FRASE[k], E(nome.lower()), len(ls), lista([('/licoes/%s/' % l['id'], l['titulo'], l.get('sub', '')) for l in ls]))
    if ms: corpo += '<h2>Músicas e partituras para %s (%d)</h2>%s' % (E(nome.lower()), len(ms), lista([('/musicas/%s/' % m['id'], m['titulo'], m.get('autor') or '') for m in ms[:60]]))
    corpo += '<h2>Ferramentas grátis</h2><p>Afinador com microfone, metrónomo, instrumento virtual para experimentar as notas, partituras com som e <a href="/mestres-e-interpretes/">mestres e intérpretes</a>.</p>'
    ld = {"@context": "https://schema.org", "@type": "Course", "name": 'Aprender %s do zero' % nome.lower(), "description": FRASE[k], "inLanguage": "pt-PT", "isAccessibleForFree": True,
          "provider": {"@type": "Organization", "name": "Saxovyon", "url": SITE}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "online", "courseWorkload": "PT%dM" % (sum(int(l.get('min') or 5) for l in ls))}}
    escreve('/%s/' % pasta, 'Aprender %s do zero, de graça | Saxovyon' % nome.lower(), FRASE[k][:155], 'Aprender %s do zero, de graça' % nome.lower(), corpo, '#instrumento/%s' % k, ld, '0.9')

# ---------- 10. sitemap ----------
urls = [('/', '1.0')] + sorted(set(paginas), key=lambda x: x[0])
open('sitemap-novo.xml', 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(
    '<url><loc>%s%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>' % (SITE, u, HOJE, pr) for u, pr in urls) + '</urlset>')
print(len(urls), 'URLs no mapa do site')
