# Saxovyon

**Escola de música online, gratuita, para aprender violino e saxofone.**
Site: [saxovyon.com](https://saxovyon.com) · Contacto: contacto@saxovyon.com

O Saxovyon é um projeto pessoal, sem fins lucrativos, criado por Hermínio Coragem (Évora, Portugal). Junta lições, ferramentas de estudo, música portuguesa e uma pequena comunidade, numa aplicação que funciona no telemóvel e no computador e que também se instala como app (PWA).

## O que tem

**Aprender**
- Curso do zero ao profissional, com seis níveis (Iniciação a Profissional), para violino e para saxofone (alto e tenor): técnica, leitura de partituras e teoria.
- Partituras com som, que se adaptam ao instrumento (incluindo a transposição dos saxofones).
- Plano de estudo semanal, desafio da semana e certificados de conclusão por nível, guardados no perfil.
- Professor IA, dicionário de música e mapas de onde fica cada nota.

**Ferramentas**
- Afinador com microfone, metrónomo e treino de ouvido e de leitura.
- Misturador de ritmos e acordes (bateria, baixo e harmonia) para tocar por cima.
- Estúdio de composição.

**Música**
- Músicas e exercícios originais, obras completas e coleções históricas em domínio público.
- Página dedicada ao **fado**, com exercícios e letras originais para violino e saxofone.
- **Agenda** de concertos e festivais, atualizada automaticamente todos os dias.

**Comunidade**
- Fórum, professores, salas de vídeo e perfis, com registo gratuito para as áreas que o exigem.

## Como está feito

- Site estático em HTML, CSS e JavaScript simples (sem passo de compilação), com rotas por `#hash` e service worker (`sw.js`) para funcionar como app.
- Partituras com [abcjs](https://www.abcjs.net/); sons de instrumentos por SoundFont.
- Contas, fórum, progresso e certificados em [Supabase](https://supabase.com) (autenticação, base de dados e armazenamento). A chave que aparece no código é a chave pública, própria para uso no navegador; os dados são protegidos por regras de acesso na base de dados.
- Alojamento no GitHub Pages, com o domínio gerido na Cloudflare.
- A agenda é gerada por `scripts/agenda.js`, executado pelo GitHub Actions (`.github/workflows/agenda.yml`), que escreve `data/agenda.json`.

## Estrutura

| Pasta ou ficheiro | Conteúdo |
|---|---|
| `index.html` | Página única da aplicação |
| `js/` | Lógica e conteúdos (cada página regista a sua rota) |
| `css/` | Estilos |
| `data/` | Dados em JSON (coleções, obras, agenda) |
| `audio/`, `snd/`, `img/`, `fonts/` | Sons, instrumentos virtuais, imagens e letras |
| `supabase/` | Scripts SQL da base de dados |
| `admin/` | Painel de administração (acesso protegido por login) |
| `pdf/` | Documentos para descarregar (termos legais) |
| `scripts/` | Programas de apoio (agenda) |

## Executar localmente

```bash
python3 -m http.server 8765
# abrir http://localhost:8765
```

## Fontes de dados e licenças

- **Agenda Cultural de Lisboa** (Câmara Municipal de Lisboa): dados abertos sob a licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), com indicação da fonte em cada evento.
- **Ticketmaster Discovery API**: usada apenas se estiver configurada uma chave, respeitando os termos do serviço. O Saxovyon não vende bilhetes; cada evento liga ao vendedor oficial.
- **Coleções históricas** (Ryan's Mammoth Collection, O'Neill's Music of Ireland): domínio público.
- Os vídeos de terceiros (YouTube) só carregam depois do consentimento do utilizador.

Todas as fontes e créditos estão na página **Fontes e créditos** do site.

## Informação legal

Termos de utilização, privacidade, cookies, isenção de responsabilidade, direitos de autor e regras da comunidade estão no próprio site (menu, rodapé) e em PDF em `pdf/termos-legais-saxovyon.pdf`. Os certificados do Saxovyon são certificados de conclusão do curso online e não são diplomas oficiais.

## Direitos

© 2026 Hermínio Coragem. Todos os direitos reservados. O código e os conteúdos estão visíveis para o site funcionar, mas não é concedida licença para os copiar, redistribuir ou reutilizar sem autorização. Os conteúdos de terceiros mantêm os direitos dos respetivos autores.
