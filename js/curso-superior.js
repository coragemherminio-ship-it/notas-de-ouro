/* Nível superior: harmonia, contraponto, forma, análise, acústica, direção, prática profissional. CURSO.superior */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, corpo, leg, comp) { return { t: 'abc', s: { titulo: titulo, tom: 'C', compasso: comp || '4/4', unidade: '1/4', tempo: 60, corpo: corpo }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var E = [
    Li('sup-1-1', 1, 'Harmonia funcional e cadências', 16, 'Tónica, subdominante e dominante', 'Perceber as três funções harmónicas e reconhecer as cadências principais.', [
      P('Na harmonia tonal, cada acorde tem uma <b>função</b>. Há três grandes: <b>tónica</b> (T, repouso: I e, de forma mais fraca, vi), <b>subdominante</b> (SD, afastamento: IV e ii) e <b>dominante</b> (D, tensão que pede resolução: V e vii°). O ciclo mais natural é T → SD → D → T.'),
      L(['<b>Cadência perfeita</b>: V → I. A mais conclusiva.', '<b>Cadência plagal</b>: IV → I ("Ámen").', '<b>Meia cadência</b>: termina em V. Fica em suspenso.', '<b>Cadência de engano (deceptiva)</b>: V → vi. Esperas I e ouves vi.']),
      A('Cadência perfeita em Dó maior: I – IV – V – I', '[CEG]4 | [FAc]4 | [GBd]4 | [CEG]4 |]', 'Quatro acordes: T, SD, D, T.'),
      A('Cadência plagal: IV – I', '[FAc]4 | [CEG]4 |]', 'O "Ámen" das igrejas.'),
      S(['Toca os acordes ao piano ou à viola e ouve a tensão do V.', 'Canta a nota mais aguda de cada acorde e repara como a sensível (Si) sobe para Dó.', 'Procura a cadência final de três peças que conheces e classifica-a.']),
      Q('Qual é a função do acorde V?', ['Tónica', 'Subdominante', 'Dominante'], 2, 'O V é o acorde de dominante e cria tensão que resolve na tónica.'),
      Q('V → vi é uma cadência…', ['Perfeita', 'De engano', 'Plagal'], 1, 'Esperamos o I, mas surge o vi: é a cadência de engano.'),
      D('Analisa sempre as cadências: dizem-te onde a música respira e termina as frases.')]),

    Li('sup-1-2', 1, 'Condução de vozes a quatro partes', 16, 'Soprano, contralto, tenor e baixo', 'Ligar acordes de forma limpa, evitando erros clássicos.', [
      P('Na escrita a <b>quatro vozes</b> (soprano, contralto, tenor e baixo, como num coro), cada voz deve fazer uma linha melodicamente natural. Esta disciplina é a base da harmonia tradicional e do ensino superior de música.'),
      L(['<b>Quintas e oitavas paralelas</b> entre duas vozes são evitadas: tiram independência às linhas.', '<b>Notas comuns</b>: se dois acordes partilham uma nota, mantém-na na mesma voz.', '<b>Movimento por graus conjuntos</b>: as vozes interiores movem-se o menos possível.', '<b>Sensível</b>: sobe para a tónica quando está numa voz exterior.', '<b>Espaçamento</b>: entre soprano e contralto e entre contralto e tenor, no máximo uma oitava.']),
      S(['Escreve a progressão I – IV – V – I em Dó maior a quatro vozes.', 'Confere cada par de acordes: há quintas ou oitavas paralelas?', 'Canta cada voz isolada: se não for cantável, reescreve.']),
      Q('O que se evita entre duas vozes?', ['Terceiras paralelas', 'Quintas e oitavas paralelas', 'Notas repetidas'], 1, 'As quintas e oitavas paralelas são erros clássicos da escrita a quatro vozes.'),
      Q('Dois acordes seguidos partilham uma nota. O que fazer?', ['Mudá-la de voz', 'Mantê-la na mesma voz', 'Retirá-la'], 1, 'Manter a nota comum dá fluidez.'),
      D('Estuda corais de Bach: são o melhor manual de condução de vozes.')]),

    Li('sup-2-1', 2, 'Dominantes secundárias e modulação', 16, 'Sair da tonalidade e voltar', 'Reconhecer dominantes secundárias e modulações a tons vizinhos.', [
      P('Uma <b>dominante secundária</b> é o acorde de dominante de um grau que não é a tónica. Em Dó maior, <b>V/V</b> é Ré maior (ou Ré7), que resolve em Sol (V). Dá cor e impulso à música.'),
      L(['<b>Modulação</b>: mudar de tonalidade de forma estável.', '<b>Tons vizinhos</b>: os que têm uma alteração a mais ou a menos na armadura, mais o relativo (Dó maior → Sol maior, Fá maior, Lá menor, Mi menor, Ré menor).', '<b>Acorde pivô</b>: um acorde que existe nas duas tonalidades e serve de ponte (Dó maior → Sol maior: Mi menor é iii em Dó e vi em Sol).', '<b>Sinal de modulação</b>: surgem acidentes novos e uma nova cadência afirma o novo tom.']),
      A('V/V → V → I em Dó maior', '[DF^Ac]4 | [GBd]4 | [CEG]4 |]', 'Ré maior (dominante de Sol) resolve no V e depois na tónica.'),
      S(['Escolhe uma peça em Dó maior que passe para Sol maior.', 'Procura o Fá sustenido, que é o sinal da nova tonalidade.', 'Identifica o acorde pivô e a cadência que firma o novo tom.']),
      Q('Em Dó maior, V/V é…', ['Ré maior', 'Sol maior', 'Fá maior'], 0, 'V/V é a dominante de Sol, ou seja, Ré maior.'),
      Q('Um acorde pivô…', ['Pertence às duas tonalidades', 'Só existe no novo tom', 'Não resolve'], 0, 'O pivô liga as duas tonalidades.'),
      D('Quando ouvires um sustenido inesperado, pergunta-te: foi uma dominante secundária ou uma modulação?')]),

    Li('sup-2-2', 2, 'Contraponto: as cinco espécies', 18, 'Linhas que dialogam', 'Conhecer as regras do contraponto de espécies e a sua lógica.', [
      P('<b>Contraponto</b> é a arte de combinar linhas melódicas independentes. O método clássico (de Johann Fux, 1725) ensina-o por <b>cinco espécies</b>, do mais simples ao mais livre, sobre uma melodia dada (<i>cantus firmus</i>).'),
      L(['<b>1.ª espécie</b>: nota contra nota.', '<b>2.ª espécie</b>: duas notas contra uma.', '<b>3.ª espécie</b>: quatro notas contra uma.', '<b>4.ª espécie</b>: síncopa (ligaduras de notas).', '<b>5.ª espécie</b>: florida, com todas as anteriores.', '<b>Regras gerais</b>: começar e acabar em consonância perfeita; evitar quintas e oitavas paralelas; dissonâncias só de passagem ou preparadas.']),
      A('1.ª espécie: nota contra nota', 'V:1\nG4 A4 G4 E4 |]\nV:2\nC4 F4 E4 C4 |]', 'Duas linhas, quase sempre em terceiras e sextas.'),
      S(['Escreve um cantus firmus de 8 notas em Dó maior (graus conjuntos, termina em Ré – Dó).', 'Compõe por cima uma linha nota contra nota usando terceiras, sextas e oitavas no início e no fim.', 'Verifica que não há quintas ou oitavas paralelas.']),
      Q('Na 1.ª espécie as notas são…', ['Nota contra nota', 'Duas contra uma', 'Livres'], 0, 'Cada nota da nova linha corresponde a uma do cantus firmus.'),
      Q('Quem codificou o contraponto de espécies?', ['Johann Joseph Fux', 'Claude Debussy', 'Arnold Schoenberg'], 0, 'O tratado "Gradus ad Parnassum" de Fux, de 1725.'),
      D('Mesmo que não componhas, o contraponto melhora imenso a forma de ouvir e tocar música a várias vozes.')]),

    Li('sup-2-3', 2, 'As grandes formas musicais', 16, 'Binária, ternária, rondó, variações, sonata e fuga', 'Reconhecer as formas principais e ouvi-las numa peça.', [
      P('A <b>forma</b> é a planta da música: como o material se organiza no tempo. Conhecê-la ajuda a ouvir, a analisar e a memorizar.'),
      L(['<b>Binária</b> (A–B): duas secções. Típica das danças barrocas.', '<b>Ternária</b> (A–B–A): secção central contrastante e regresso ao início.', '<b>Rondó</b> (A–B–A–C–A…): o tema principal volta várias vezes.', '<b>Tema e variações</b>: um tema e as suas transformações.', '<b>Forma sonata</b>: exposição (dois temas), desenvolvimento, reexposição.', '<b>Fuga</b>: um sujeito imitado pelas vozes, com respostas e episódios.']),
      S(['Escolhe uma peça curta e ouve-a três vezes.', 'Marca com letras (A, B…) os momentos em que o material muda ou volta.', 'Decide qual das formas é a mais próxima e porquê.']),
      Q('A forma A–B–A chama-se…', ['Binária', 'Ternária', 'Rondó'], 1, 'Três secções, com regresso ao início.'),
      Q('Na forma sonata, o desenvolvimento vem…', ['Antes da exposição', 'Entre a exposição e a reexposição', 'No fim, depois da reexposição'], 1, 'Exposição, desenvolvimento e reexposição, por esta ordem.'),
      D('Ouve o 1.º andamento de uma sonata de Mozart ou Beethoven com o roteiro da forma sonata à frente.')]),

    Li('sup-3-1', 3, 'Como analisar uma obra', 16, 'Um roteiro para qualquer peça', 'Analisar uma peça com método, do contexto aos pormenores.', [
      P('Analisar não é "dissecar": é perceber <b>porque funciona</b> uma música. Um roteiro ajuda a não esquecer nada.'),
      L(['<b>Contexto</b>: compositor, data, género, instrumentação.', '<b>Forma</b>: secções, temas e relações entre elas.', '<b>Tonalidade e harmonia</b>: tom principal, modulações, cadências.', '<b>Melodia</b>: perfil, motivos, frases e períodos.', '<b>Ritmo e andamento</b>: compasso, padrões, mudanças.', '<b>Textura e timbre</b>: monofonia, homofonia, polifonia; que instrumentos.', '<b>Interpretação</b>: o que a análise sugere ao intérprete.']),
      S(['Escolhe uma peça que estejas a tocar.', 'Responde por escrito a cada ponto do roteiro, em duas ou três linhas.', 'Escreve as três decisões de interpretação que a análise te sugere (respirações, dinâmica, andamento).']),
      Q('A análise serve sobretudo para…', ['Decorar nomes', 'Perceber como a música funciona e interpretá-la melhor', 'Substituir o estudo do instrumento'], 1, 'A análise informa a interpretação.'),
      Q('Polifonia é uma textura…', ['De várias linhas independentes', 'De uma só linha', 'Sem harmonia'], 0, 'Polifonia: várias melodias em simultâneo.'),
      D('Analisa por escrito uma peça por mês: em pouco tempo ganhas hábito e rapidez.')]),

    Li('sup-3-2', 3, 'Formação auditiva avançada: ditados', 14, 'Escrever o que se ouve', 'Treinar o ditado melódico, rítmico e harmónico com método.', [
      P('A <b>formação auditiva</b> de nível superior exige escrever o que se ouve. Treina-se com método, devagar e todos os dias.'),
      S(['<b>Ritmo primeiro</b>: bate o pulso e escreve só o ritmo.', '<b>Contorno</b>: desenha as subidas e descidas da melodia.', '<b>Graus</b>: escreve os graus da escala (1, 2, 3…) antes das notas.', '<b>Verifica</b>: canta o que escreveste e compara com o que ouviste.', '<b>Harmonia</b>: ouve o baixo e identifica acordes (I, IV, V) e cadências.']),
      L(['Ouve pouco, mas muitas vezes: 3 a 5 audições por exercício.', 'Usa o Treino do Saxovyon todos os dias.', 'Canta tudo: quem canta ouve melhor.']),
      Q('Qual é o primeiro passo no ditado?', ['Escrever as notas', 'Fixar o pulso e o ritmo', 'Escrever a armadura'], 1, 'O ritmo organiza todo o resto.'),
      Q('Porque escrever os graus (1, 2, 3…)?', ['Porque funciona em qualquer tonalidade', 'Porque é mais bonito', 'Não faz diferença'], 0, 'Os graus ligam o ouvido à função das notas.'),
      D('Quinze minutos por dia valem mais do que uma hora por semana.')]),

    Li('sup-3-3', 3, 'Acústica musical: harmónicos e afinação', 14, 'A física por trás do som', 'Conhecer a série harmónica, o timbre e os sistemas de afinação.', [
      P('Cada som musical é composto por uma nota fundamental e por <b>harmónicos</b>, frequências múltiplas da fundamental (2f, 3f, 4f…). A proporção entre eles é o que dá o <b>timbre</b>: a razão pela qual um violino soa diferente de um saxofone tocando a mesma nota.'),
      L(['<b>Frequência</b>: ciclos por segundo (Hz). A nota Lá4 afina-se habitualmente a 440 Hz, mas há orquestras que usam um pouco mais.', '<b>Oitava</b>: dobrar a frequência (2:1).', '<b>Quinta justa</b>: proporção 3:2 na afinação justa.', '<b>Temperamento igual</b>: divide a oitava em 12 semitons iguais e permite tocar em qualquer tonalidade; é o sistema do piano moderno.', '<b>Afinação justa</b>: intervalos puros; cordas e vozes tendem a ajustar-se a ela.']),
      S(['Toca uma corda solta no violino ou na viola e roça levemente a corda a meio: ouves a oitava (1.º harmónico).', 'Ouve a mesma nota num piano e num violino: o que muda? É o timbre.', 'Experimenta o Afinador do Saxovyon e vê as notas e os cêntimos.']),
      Q('Que proporção tem a oitava?', ['2:1', '3:2', '5:4'], 0, 'A oitava duplica a frequência.'),
      Q('O que distingue o timbre de dois instrumentos?', ['O volume apenas', 'A proporção dos harmónicos', 'O nome da nota'], 1, 'O timbre depende do conjunto de harmónicos.'),
      D('Um afinador mostra cêntimos (centésimos de semitom): 100 cêntimos = 1 semitom.')]),

    Li('sup-4-1', 4, 'Como se aprende música: psicologia e prática deliberada', 14, 'Ciência do estudo', 'Aplicar princípios da psicologia da aprendizagem ao estudo e ao ensino.', [
      P('A investigação sobre expertise (como a do psicólogo K. Anders Ericsson) mostra que o progresso vem da <b>prática deliberada</b>: tarefas ligeiramente acima do nível atual, com objetivo claro e feedback imediato. Não basta repetir: é preciso estudar com atenção.'),
      L(['<b>Objetivo concreto</b> em cada sessão ("tocar o compasso 12 a 60 sem erros").', '<b>Foco no ponto fraco</b>, não no que já sai bem.', '<b>Feedback</b>: gravar-se, usar espelho, professor ou afinador.', '<b>Repetição espaçada</b>: rever em dias diferentes consolida mais do que numa só sessão.', '<b>Sono e pausas</b> ajudam a fixar o que se aprende.', '<b>Motivação intrínseca</b>: gosto pela música e sensação de progresso.']),
      S(['Escolhe uma passagem difícil.', 'Define um objetivo mensurável para hoje.', 'Estuda 10 minutos, grava-te e compara com o objetivo.', 'Repete amanhã e depois de amanhã, em sessões curtas.']),
      Q('O que é prática deliberada?', ['Repetir sem pensar', 'Estudo focado, com objetivo e feedback', 'Tocar só o que sai bem'], 1, 'Atenção, objetivo e feedback são os três pilares.'),
      Q('Rever algo em dias diferentes ajuda porque…', ['Consolida a memória', 'Gasta tempo', 'Não ajuda'], 0, 'A repetição espaçada fixa melhor.'),
      D('Quem ensina bem estas ideias melhora o estudo dos alunos tanto como a técnica.')]),

    Li('sup-4-2', 4, 'Direção e ensaio: gestos básicos de regência', 14, 'Conduzir um grupo', 'Marcar os compassos mais comuns e preparar um ensaio eficiente.', [
      P('O <b>maestro</b> (ou regente) coordena o grupo: marca o andamento, dá as entradas, indica a dinâmica e o carácter. Começa-se pelos <b>esquemas de compasso</b> com a mão direita.'),
      L(['<b>2 tempos</b>: para baixo, para cima.', '<b>3 tempos</b>: para baixo, para a direita, para cima.', '<b>4 tempos</b>: para baixo, para a esquerda, para a direita, para cima.', '<b>Preparação</b>: um gesto antes da entrada, no andamento certo, mostra quando e como começar.', '<b>Olhar e respiração</b>: o grupo respira com o regente.']),
      S(['Põe uma gravação e marca o 4/4 com a mão, sem falhar o primeiro tempo.', 'Faz o mesmo em 3/4 com uma valsa.', 'Marca a preparação antes da entrada e faz uma pausa de um compasso para o grupo entrar.']),
      L(['<b>Ensaio eficiente</b>: aquecimento, trabalhar passagens difíceis em pequeno, passar a peça inteira no fim.', 'Dar poucas instruções, claras e positivas.', 'Ouvir e corrigir uma coisa de cada vez.']),
      Q('Quantos tempos tem o esquema mais comum de 4/4?', ['Dois', 'Três', 'Quatro'], 2, 'Os quatro tempos marcam-se para baixo, esquerda, direita e cima.'),
      Q('Para que serve a preparação?', ['Para o grupo saber quando e como entrar', 'Para fazer pausa', 'Para parar a música'], 0, 'A preparação indica entrada e andamento.'),
      D('Treina em frente a um espelho, e filma-te para veres o gesto.')]),

    Li('sup-4-3', 4, 'Provas de acesso e carreira profissional', 14, 'Do estudo ao ensino superior e ao palco', 'Preparar provas de acesso a cursos superiores e conhecer saídas profissionais.', [
      P('Os cursos de música no ensino superior (em escolas superiores de música, universidades e conservatórios com ensino superior) têm <b>provas de acesso</b>. Os requisitos mudam de escola para escola e de ano para ano: consulta sempre o regulamento oficial da instituição.'),
      L(['<b>Instrumento</b>: programa de obras de épocas diferentes, escalas e estudos.', '<b>Leitura à primeira vista</b>.', '<b>Formação musical e ouvido</b>: ditados, intervalos, acordes.', '<b>Teoria e harmonia</b> básicas.', '<b>Entrevista</b>: motivação e objetivos.']),
      S(['Escolhe uma ou duas instituições e procura o regulamento de acesso do ano.', 'Faz uma lista do programa exigido e do que já tens preparado.', 'Marca uma audição simulada com o teu professor, três meses antes.', 'Grava-te a tocar o programa inteiro e ouve.']),
      L(['<b>Saídas</b>: intérprete (orquestra, banda, grupos de câmara), professor, compositor, arranjador, produtor, musicoterapeuta, técnico de som, investigador.', '<b>Várias fontes de rendimento</b> é comum: concertos, aulas, gravações, projetos próprios.']),
      Q('Onde devo confirmar os requisitos de acesso?', ['No regulamento oficial da instituição', 'Num fórum qualquer', 'Em lado nenhum'], 0, 'Os requisitos mudam: confirma sempre na fonte oficial.'),
      Q('Uma audição simulada serve para…', ['Treinar o palco e detetar falhas', 'Perder tempo', 'Substituir a prova'], 0, 'Treina nervos e revela o que ainda falha.'),
      D('Faz um portfólio com gravações, programas de concertos e certificados: é útil em candidaturas e para ensinar.')]),

    Li('sup-4-4', 4, 'A profissão: direitos de autor e contratos', 12, 'Conhecer o que protege o teu trabalho', 'Conhecer noções básicas de direitos de autor e de trabalho como músico.', [
      P('Quem vive da música deve conhecer algumas regras básicas. Isto <b>não substitui aconselhamento jurídico</b>: em caso de dúvida fala com um advogado ou com uma entidade especializada.'),
      L(['<b>Direitos de autor</b>: o autor tem direitos sobre as suas obras. Na União Europeia, duram em regra a vida do autor mais 70 anos; depois a obra passa a domínio público.', '<b>Direitos conexos</b>: protegem intérpretes e produtores de gravações.', '<b>Licenças</b>: para tocar, gravar ou usar uma obra protegida, normalmente é preciso autorização.', '<b>Entidades de gestão</b>: em Portugal, a Sociedade Portuguesa de Autores (SPA) gere direitos de muitos autores.', '<b>Contratos</b>: ler tudo antes de assinar; combinar por escrito valores, datas, deveres e direitos de imagem.']),
      S(['Escolhe uma obra que queiras tocar em público e vê se está em domínio público.', 'Se não estiver, vê como obter a autorização ou a licença.', 'Escreve um modelo de contrato simples para concertos e aulas e pede a revisão de quem perceba.']),
      Q('Em regra, quando uma obra passa a domínio público na UE?', ['70 anos depois da morte do autor', '5 anos depois', 'Nunca'], 0, 'O prazo geral é a vida do autor mais 70 anos.'),
      Q('Antes de assinar um contrato, devo…', ['Ler tudo e pedir o acordo por escrito', 'Assinar logo', 'Ignorar'], 0, 'Ler e ter tudo por escrito evita problemas.'),
      D('Guarda cópias dos contratos e das gravações dos teus concertos.')])
  ];
  C.superior = C.superior || [];
  E.forEach(function (l) { if (!C.superior.some(function (x) { return x.id === l.id; })) C.superior.push(l); });
})();
