/* Ensinar música: curso para professores (pedagogia, planeamento, métodos, avaliação, ética). CURSO.ensino */
(function () {
  'use strict';
  var C = window.CURSO; if (!C) return;
  function P(x) { return { t: 'p', x: x }; }
  function L(x) { return { t: 'l', x: x }; }
  function S(x) { return { t: 'passos', x: x }; }
  function D(x) { return { t: 'dica', x: x }; }
  function Q(q, o, c, e) { return { t: 'quiz', q: q, o: o, c: c, e: e }; }
  function A(titulo, tom, corpo, leg) { return { t: 'abc', s: { titulo: titulo, tom: tom, compasso: '4/4', unidade: '1/4', tempo: 60, corpo: corpo }, leg: leg }; }
  function Li(id, nivel, titulo, min, sub, obj, corpo) { return { id: id, nivel: nivel, titulo: titulo, min: min, sub: sub, obj: obj, corpo: corpo }; }
  var E = [
    Li('ens-1-1', 1, 'O papel do professor de música', 10, 'Ensinar é mais do que mostrar', 'Perceber o que faz um bom professor e o que o aluno precisa dele.', [
      P('Um bom professor de música não é só alguém que toca bem. Ensinar é <b>ajudar o aluno a aprender sozinho</b>: dar o próximo passo certo, explicar porquê, e manter a vontade de continuar.'),
      L(['<b>Guia</b>: escolhe o caminho e a ordem das coisas.', '<b>Modelo</b>: mostra o som e o gesto que quer ouvir.', '<b>Treinador</b>: dá feedback claro e frequente.', '<b>Motivador</b>: celebra o progresso e cria hábito.']),
      S(['Pensa no melhor professor que já tiveste. O que fazia que os outros não faziam?', 'Escreve três qualidades que queres ter como professor.', 'Escolhe uma que vais treinar já esta semana.']),
      Q('Qual é o objetivo principal de um bom professor?', ['Mostrar que toca muito bem', 'Ajudar o aluno a aprender e a continuar sozinho', 'Dar muitos trabalhos de casa'], 1, 'Ensinar é tornar o aluno cada vez mais autónomo.'),
      Q('Tocar muito bem chega para ser bom professor?', ['Sim, sempre', 'Não: é preciso saber explicar e planear', 'Só se for profissional'], 1, 'Tocar bem ajuda, mas ensinar é uma competência própria.'),
      D('Grava-te a explicar uma coisa simples a um amigo. Ouvir-te é o primeiro passo para evoluir.')]),

    Li('ens-1-2', 1, 'Conhecer o aluno: o ponto de partida', 10, 'Perguntar antes de ensinar', 'Fazer uma primeira conversa e um pequeno teste para saber de onde o aluno parte.', [
      P('Dois alunos com a mesma idade podem estar em pontos muito diferentes. Antes de planear, é preciso <b>conhecer o aluno</b>.'),
      L(['<b>Objetivos</b>: porque quer aprender? Tocar por gosto, entrar numa escola, tocar num grupo?', '<b>Experiência</b>: já teve aulas? Lê música? Toca de ouvido?', '<b>Tempo</b>: quanto pode estudar por dia e onde?', '<b>Instrumento</b>: tem um instrumento em boas condições?']),
      S(['Faz três ou quatro perguntas abertas e ouve sem interromper.', 'Pede-lhe que toque ou cante algo simples: o que ele quiser.', 'Vê a postura, a respiração, o pulso e o ouvido, sem corrigir logo tudo.', 'Combina um objetivo pequeno para as primeiras semanas.']),
      Q('Porque se faz uma primeira conversa?', ['Para conhecer objetivos e nível do aluno', 'Para ocupar tempo', 'Para corrigir tudo logo'], 0, 'Conhecer o aluno permite planear o caminho certo.'),
      Q('Na primeira aula, o ideal é…', ['Corrigir todos os defeitos', 'Ouvir, observar e dar um primeiro sucesso', 'Dar uma peça difícil'], 1, 'O primeiro sucesso cria confiança e vontade de voltar.'),
      D('Termina sempre a primeira aula com algo que o aluno consiga tocar ou cantar sozinho.')]),

    Li('ens-2-1', 2, 'Planear uma aula', 12, 'Estrutura de uma aula de 30 a 45 minutos', 'Montar uma aula com início, desenvolvimento e fim.', [
      P('Uma boa aula tem <b>estrutura</b>, mas deixa espaço para o que surge. Uma forma simples é dividi-la em cinco momentos.'),
      L(['<b>Acolher e aquecer</b> (3 a 5 min): conversa breve, postura, respiração, escalas leves.', '<b>Rever</b> (5 a 10 min): o que ficou da semana anterior.', '<b>Matéria nova</b> (10 a 15 min): um só assunto, bem explicado e demonstrado.', '<b>Aplicar</b> (5 a 10 min): tocar uma peça ou exercício com a matéria nova.', '<b>Fechar</b> (3 min): resumir, marcar o estudo da semana e acabar com uma nota positiva.']),
      S(['Escolhe um objetivo único para a aula (por exemplo: tocar o ritmo de colcheias).', 'Divide o tempo pelos cinco momentos.', 'Prepara um plano B, caso o aluno chegue cansado ou sem estudar.', 'No fim, escreve duas linhas: o que correu bem e o que mudar.']),
      Q('Quantos assuntos novos convém numa aula?', ['Quantos mais, melhor', 'Um assunto principal, bem trabalhado', 'Nenhum'], 1, 'Um objetivo claro por aula aprende-se melhor.'),
      Q('Como convém acabar a aula?', ['A meio de uma frase', 'Com resumo, tarefa para a semana e nota positiva', 'Sem dizer nada'], 1, 'O fecho dá clareza ao aluno sobre o que estudar.'),
      D('Mais vale um objetivo cumprido do que cinco a meio.')]),

    Li('ens-2-2', 2, 'Ensinar crianças e ensinar adultos', 12, 'O mesmo instrumento, formas diferentes', 'Adaptar linguagem, ritmo e atividades à idade.', [
      P('A música é a mesma, mas <b>a forma de ensinar muda</b> com a idade.'),
      L(['<b>Crianças pequenas</b>: atenção curta. Atividades de 5 a 10 minutos, jogos, canto, movimento, muita repetição alegre.', '<b>Crianças maiores e adolescentes</b>: gostam de tocar a música que ouvem. Mistura repertório do aluno com o que precisam de aprender.', '<b>Adultos</b>: querem perceber o porquê, têm pouco tempo e medo de errar. Explica, dá metas realistas e respeita o ritmo.', '<b>Seniores</b>: sem pressa, com atenção ao conforto físico (postura, pausas) e à memória: repetir com calma.']),
      S(['Pensa em três alunos teus (ou imaginários) de idades diferentes.', 'Para cada um, escolhe uma atividade adequada à idade.', 'Repara no que muda: duração, linguagem, tipo de exercício.']),
      Q('Para uma criança pequena, o ideal é…', ['Uma hora seguida de escalas', 'Atividades curtas e variadas, com jogo', 'Só teoria'], 1, 'A atenção infantil é curta e responde bem ao jogo.'),
      Q('Os adultos aprendem melhor quando…', ['Percebem o porquê e têm metas realistas', 'Não lhes explicam nada', 'Têm de decorar tudo'], 0, 'O adulto precisa de sentido e de metas atingíveis.'),
      D('Pergunta sempre ao aluno o que gostava de tocar: é o melhor motor de estudo.')]),

    Li('ens-2-3', 2, 'Dar feedback sem desmotivar', 10, 'Corrigir com clareza e respeito', 'Dar correções que o aluno entende, aceita e consegue aplicar.', [
      P('O feedback é a ferramenta mais poderosa do professor. Dito de forma errada, desmotiva; dito de forma certa, acelera tudo.'),
      L(['<b>Específico</b>: "o terceiro compasso está acelerado" ajuda; "está mal" não.', '<b>Uma coisa de cada vez</b>: escolhe a correção mais importante.', '<b>Positivo primeiro</b>: refere algo que correu bem, de verdade.', '<b>Com um passo concreto</b>: diz o que fazer, não só o que está errado.', '<b>Com demonstração</b>: mostra o som ou o gesto certo.']),
      S(['Ouve a passagem até ao fim, sem interromper.', 'Diz uma coisa que correu bem.', 'Escolhe a correção mais importante e explica o passo seguinte.', 'Pede ao aluno que repita e confirma a melhoria.']),
      Q('Qual é a melhor correção?', ['"Isso está horrível"', '"No compasso 3, conta mais devagar: 1 e 2 e"', '"Já te disse mil vezes"'], 1, 'É específica e diz como corrigir.'),
      Q('Quantas correções de cada vez?', ['Todas as que encontrares', 'Uma ou duas, as mais importantes', 'Nenhuma'], 1, 'Muitas correções juntas bloqueiam o aluno.'),
      D('Se o aluno repete o mesmo erro, muda a explicação em vez de repetir a mesma.')]),

    Li('ens-3-1', 3, 'Ensinar a estudar', 12, 'O que acontece fora da aula', 'Dar ao aluno um método de estudo simples e eficaz.', [
      P('O aluno passa muito mais tempo a estudar sozinho do que contigo. Ensinar a estudar é <b>tão importante como ensinar a tocar</b>.'),
      L(['<b>Pouco e todos os dias</b>: 15 a 30 minutos diários valem mais do que duas horas ao fim de semana.', '<b>Devagar</b>: ao ritmo em que não erra.', '<b>Por partes</b>: isolar a passagem difícil e repeti-la.', '<b>Com objetivo</b>: antes de tocar, saber o que quer melhorar.', '<b>Com pausas</b>: parar quando a atenção cai.']),
      S(['Mostra ao aluno, na aula, como estudaria uma passagem difícil: devagar, em partes, a repetir.', 'Escreve no caderno dele o plano de estudo da semana com tempos.', 'Pede-lhe que se grave uma vez por semana e ouça.', 'Na aula seguinte, pergunta como correu o estudo: sem culpa, com curiosidade.']),
      Q('Qual é melhor?', ['Duas horas ao domingo', 'Vinte minutos por dia', 'Estudar só antes da aula'], 1, 'A regularidade vale mais do que a quantidade.'),
      Q('Para uma passagem difícil, o aluno deve…', ['Tocá-la sempre depressa', 'Isolá-la e tocá-la devagar, em partes', 'Saltá-la'], 1, 'Devagar e por partes consolida o gesto.'),
      D('O Percurso e o Plano de estudo do Saxovyon podem servir de modelo para os teus alunos.')]),

    Li('ens-3-2', 3, 'Ensinar a ler e a ouvir ao mesmo tempo', 12, 'Som antes do sinal', 'Ligar o que o aluno ouve ao que lê na partitura.', [
      P('Muitos métodos dizem a mesma coisa: <b>primeiro o som, depois o símbolo</b>. O aluno canta, ouve e toca; só depois aprende como se escreve. Assim a partitura passa a representar uma música que já conhece.'),
      S(['Canta uma frase curta e pede ao aluno que a repita (pergunta e resposta).', 'Toca a mesma frase no instrumento, de ouvido.', 'Mostra como se escreve e lê em conjunto, apontando cada nota.', 'Pede ao aluno que a toque agora lendo, e depois de memória.']),
      A('Pergunta e resposta', 'C', 'C D E C | E F G2 |]', 'O professor canta, o aluno repete e depois lê.'),
      L(['Usa melodias que o aluno já conhece.', 'Alterna leitura e ouvido todas as aulas.', 'Faz o aluno cantar o que toca: o ouvido interior treina-se assim.']),
      Q('Em muitos métodos de ensino, o que vem primeiro?', ['O símbolo escrito', 'O som e a experiência', 'A teoria completa'], 1, 'Primeiro o som, depois o símbolo.'),
      Q('Cantar ajuda a tocar?', ['Não', 'Sim, desenvolve o ouvido interior', 'Só em canto'], 1, 'Cantar afina o ouvido e a musicalidade em qualquer instrumento.'),
      D('Quando o aluno trava na leitura, volta ao ouvido; quando trava no ouvido, volta à leitura.')]),

    Li('ens-3-3', 3, 'Métodos de referência: Kodály, Orff, Suzuki, Dalcroze e Gordon', 14, 'Cinco caminhos para inspirar a tua aula', 'Conhecer, em linhas gerais, os principais métodos de ensino musical.', [
      P('Ao longo do século XX, vários pedagogos criaram métodos que continuam a influenciar escolas em todo o mundo. Não precisas de seguir um à risca: podes tirar de cada um o que serve ao teu aluno.'),
      L(['<b>Kodály</b> (Zoltán Kodály, Hungria): a voz é o primeiro instrumento. Usa canções populares, solfejo relativo e sinais de mão.', '<b>Orff</b> (Carl Orff, Alemanha): música com fala, ritmo, movimento e instrumentos simples de percussão, em grupo e com improvisação.', '<b>Suzuki</b> (Shinichi Suzuki, Japão): aprender música como se aprende a língua materna, ouvindo muito, repetindo, com a família envolvida.', '<b>Dalcroze</b> (Émile Jaques-Dalcroze, Suíça): a música sente-se no corpo; a eurritmia liga ritmo e movimento.', '<b>Gordon</b> (Edwin Gordon, EUA): a <i>audiação</i>, isto é, ouvir e compreender música "dentro da cabeça", mesmo sem som.']),
      S(['Escolhe um método que te chame a atenção e lê mais sobre ele.', 'Tira uma ideia prática (um jogo, um exercício) e experimenta-a numa aula.', 'Repara no que o aluno respondeu melhor e guarda.']),
      Q('Que método dá muita importância à voz e ao solfejo relativo?', ['Kodály', 'Suzuki', 'Nenhum'], 0, 'Kodály parte do canto e do solfejo relativo.'),
      Q('Qual método compara aprender música a aprender a língua materna?', ['Orff', 'Suzuki', 'Dalcroze'], 1, 'O método Suzuki é conhecido como "abordagem da língua materna".'),
      D('Não há um método perfeito: o melhor é o que funciona com aquele aluno.')]),

    Li('ens-4-1', 4, 'Aulas em grupo e conjuntos', 12, 'Ensinar vários alunos ao mesmo tempo', 'Organizar uma aula de grupo e pequenos conjuntos.', [
      P('As aulas em grupo têm vantagens: os alunos aprendem uns com os outros, tocam em conjunto desde cedo e motivam-se. Exigem boa organização.'),
      L(['<b>Grupos pequenos</b>: 3 a 6 alunos de nível parecido.', '<b>Tarefas para todos</b>: ninguém fica parado à espera.', '<b>Rotação</b>: uns tocam, outros ouvem e comentam.', '<b>Vozes diferentes</b>: dar uma melodia fácil e outra mais exigente na mesma peça.', '<b>Escuta mútua</b>: ensinar a ouvir o colega e a tocar em pulso comum.']),
      S(['Escolhe uma peça curta com duas vozes (uma mais simples).', 'Ensina cada voz por separado e junta-as devagar.', 'Pede aos alunos que se avaliem: o pulso esteve junto? Quem se destacou demais?', 'Termina com uma pequena apresentação para os colegas.']),
      Q('Numa aula em grupo, convém que…', ['Todos tenham algo para fazer', 'Só um toque de cada vez', 'Ninguém fale'], 0, 'O grupo mantém-se atento quando todos participam.'),
      Q('Para grupos de nível misto, resulta…', ['Uma peça com vozes de dificuldade diferente', 'Uma peça muito difícil para todos', 'Só exercícios'], 0, 'Vozes graduadas permitem a cada um contribuir.'),
      D('Ensina os alunos a contar antes de entrarem: é o que mantém o grupo junto.')]),

    Li('ens-4-2', 4, 'Ensinar online', 10, 'Aulas por vídeo que funcionam', 'Preparar e conduzir uma aula à distância.', [
      P('O ensino à distância cresceu muito e é uma boa forma de chegar a alunos de qualquer lugar. Tem limites (o som em vídeo é comprimido e há atraso), por isso adapta-se a aula.'),
      L(['<b>Som e imagem</b>: boa luz, câmara que mostre mãos e postura, microfone externo se puderes.', '<b>Atraso</b>: tocar em conjunto é difícil; usa pergunta e resposta, não tocar ao mesmo tempo.', '<b>Material partilhado</b>: partitura em ficheiro ou no ecrã.', '<b>Gravações</b>: pede ao aluno que se grave e te envie para dares feedback.', '<b>Tempo</b>: aulas um pouco mais curtas e muito focadas.']),
      S(['Testa a ligação e o som antes da aula.', 'Mostra o gesto com a câmara perto das mãos.', 'Em vez de tocar juntos, alterna: tu mostras, o aluno repete.', 'Termina a aula a combinar o que gravar para a semana seguinte.']),
      Q('Porque é difícil tocar em conjunto por vídeo?', ['Por causa do atraso', 'Por causa da luz', 'Porque é proibido'], 0, 'O atraso impede o pulso comum, por isso se alterna.'),
      Q('Qual a boa prática online?', ['Pedir gravações para dar feedback', 'Nunca usar partituras', 'Aulas de duas horas'], 0, 'As gravações dão tempo para um bom feedback.'),
      D('Combina com o aluno um local sossegado e luminoso para a aula.')]),

    Li('ens-4-3', 4, 'Preparar audições, exames e concertos', 12, 'Do estudo ao palco', 'Ajudar o aluno a preparar-se e a lidar com os nervos.', [
      P('Uma audição é uma meta que dá sentido ao estudo. Prepara-se com tempo e treino de palco.'),
      L(['<b>Calendário</b>: planear semanas antes: peça escolhida, partes difíceis, ensaios.', '<b>Simulações</b>: tocar para a família ou amigos, para a câmara, para os colegas.', '<b>Rotina de palco</b>: entrar, respirar, afinar e começar com calma.', '<b>Nervos</b>: normais. Respirar fundo, concentrar-se na música e não no público.', '<b>Depois</b>: conversar sobre o que correu bem e o que aprender.']),
      S(['Marca a data e conta as semanas até lá.', 'Faz com o aluno uma simulação completa duas vezes antes da data.', 'Ensina uma respiração simples antes de entrar: inspirar pelo nariz, expirar devagar.', 'Depois do evento, celebra a coragem de ter tocado.']),
      Q('Uma simulação de audição serve para…', ['Treinar a situação de palco', 'Faltar à aula', 'Nada'], 0, 'Tocar perante outros treina a gestão dos nervos.'),
      Q('Os nervos antes de tocar são…', ['Um sinal de que não estás preparado', 'Normais e geríveis', 'Proibidos'], 1, 'Quase todos os músicos os sentem; treina-se a lidar com eles.'),
      D('Escolhe uma peça que o aluno toque com folga: no palco sai sempre um pouco pior do que em casa.')]),

    Li('ens-4-4', 4, 'Dificuldades frequentes e como ajudar', 12, 'Tensão, bloqueios e falta de motivação', 'Reconhecer problemas comuns e ter ideias para os trabalhar.', [
      P('Quase todos os alunos passam por fases difíceis. Reconhecer cedo ajuda a evitar que desistam.'),
      L(['<b>Tensão no corpo</b>: ombros subidos, mãos tensas. Parar, respirar, relaxar e voltar mais devagar.', '<b>Pulso instável</b>: usar metrónomo, bater o pé, contar em voz alta.', '<b>Afinação</b>: cantar a nota antes de a tocar; usar o afinador como apoio.', '<b>Falta de motivação</b>: mudar de repertório, definir uma meta pequena, tocar com alguém.', '<b>Dor</b>: se o aluno sente dor, a aula pára e aconselha-se ver um profissional de saúde.']),
      S(['Observa o aluno e identifica um sinal de tensão.', 'Propõe um exercício de relaxamento e de respiração.', 'Vê se a dificuldade é técnica, de estudo ou de motivação.', 'Ajusta o plano: mais devagar, mais curto ou com outro repertório.']),
      Q('Se o aluno sente dor ao tocar, o professor deve…', ['Insistir', 'Parar e aconselhar ajuda de um profissional de saúde', 'Ignorar'], 1, 'A dor é um sinal para parar.'),
      Q('Para melhorar a afinação ajuda…', ['Cantar a nota antes de a tocar', 'Tocar mais depressa', 'Não ouvir'], 0, 'Ouvir e cantar a nota treina o ouvido.'),
      D('Quando o aluno desanima, volta a uma peça que ele toca bem: reconstrói a confiança.')]),

    Li('ens-5-1', 5, 'Escolher repertório pedagógico', 12, 'A peça certa no momento certo', 'Escolher peças adequadas ao nível, ao gosto e aos objetivos.', [
      P('O repertório é o coração da aula. Uma boa peça ensina um aspeto técnico e musical, é possível para o aluno e agrada-lhe.'),
      L(['<b>Nível</b>: um pouco acima do que o aluno já faz, mas alcançável.', '<b>Objetivo</b>: cada peça ensina algo (um ritmo, uma articulação, uma tonalidade).', '<b>Variedade</b>: épocas, estilos, andamentos e carácter diferentes.', '<b>Gosto do aluno</b>: incluir sempre algo que ele escolha.', '<b>Domínio público</b>: para partilhar partituras com liberdade, procura obras de compositores falecidos há mais de 70 anos.']),
      S(['Escolhe três peças para um aluno: uma fácil, uma ao nível e uma desafiante.', 'Diz a cada uma qual é o objetivo pedagógico.', 'Deixa o aluno escolher uma. Respeita a escolha.']),
      Q('Uma boa peça pedagógica é…', ['Impossível para o aluno', 'Alcançável e com um objetivo claro', 'Sempre a mais famosa'], 1, 'Deve ser possível e ensinar alguma coisa.'),
      Q('Porque incluir uma peça escolhida pelo aluno?', ['Aumenta a motivação', 'Não serve para nada', 'É obrigatório'], 0, 'O gosto pessoal mantém o aluno a estudar.'),
      D('Nas Coleções e em Obras do Saxovyon encontras peças por nível para dar aos teus alunos.')]),

    Li('ens-5-2', 5, 'Avaliar e acompanhar o progresso', 12, 'Ver o caminho feito', 'Registar e avaliar o progresso do aluno com critérios claros.', [
      P('Avaliar não é só dar nota: é <b>mostrar ao aluno o caminho feito e o que falta</b>. Uma avaliação clara motiva.'),
      L(['<b>Critérios</b>: pulso, afinação, leitura, técnica, expressão, memória, postura.', '<b>Registo</b>: um caderno ou folha por aluno com data, matéria e observações.', '<b>Gravações</b>: gravar o aluno no início do ano e no fim mostra uma evolução impressionante.', '<b>Metas curtas</b>: por período, três metas claras e verificáveis.', '<b>Conversa</b>: perguntar ao aluno como se sente e o que quer a seguir.']),
      S(['Cria uma folha com os critérios acima, a pontuar de 1 a 4.', 'No fim de cada período, avalia com o aluno, conversando.', 'Define três metas para o período seguinte.', 'Guarda uma gravação para comparar mais tarde.']),
      Q('Uma gravação no início e outra no fim do ano serve para…', ['Mostrar a evolução ao aluno', 'Ocupar espaço', 'Nada'], 0, 'Ouvir a diferença motiva muito.'),
      Q('Uma boa meta é…', ['Vaga ("tocar melhor")', 'Concreta ("tocar a escala de Sol a 60 sem erros")', 'Impossível'], 1, 'Metas concretas podem ser verificadas.'),
      D('Mostra sempre primeiro o que o aluno já conseguiu.')]),

    Li('ens-5-3', 5, 'Ser professor: formação, ética e carreira', 14, 'Responsabilidades e caminhos', 'Conhecer as responsabilidades éticas do professor e como continuar a evoluir.', [
      P('Ensinar traz responsabilidades. Ao mesmo tempo, o professor também é <b>eterno aluno</b>: quem ensina bem nunca para de aprender.'),
      L(['<b>Respeito</b>: tratar todos os alunos com igualdade, sem humilhações nem comparações.', '<b>Proteção de menores</b>: seguir as regras da escola, evitar situações a sós sem enquadramento e comunicar com os pais ou encarregados de educação.', '<b>Direitos de autor</b>: fotocópias e partilhas de partituras protegidas têm regras; usa obras de domínio público ou com autorização.', '<b>Dados pessoais</b>: guardar com cuidado dados e gravações dos alunos e pedir autorização para as partilhar.', '<b>Formação contínua</b>: cursos, masterclasses, ler, assistir a aulas de outros professores e tocar.', '<b>Comunidade</b>: trocar ideias com colegas.']),
      S(['Escreve três regras de conduta que queres seguir como professor.', 'Escolhe uma formação (curso, livro, masterclass) para este ano.', 'Procura um colega com quem possas partilhar experiências.']),
      Q('Antes de partilhar a gravação de um aluno, deves…', ['Pedir autorização (e dos pais, se for menor)', 'Publicar logo', 'Vender'], 0, 'A imagem e a voz são dados pessoais.'),
      Q('Um bom professor…', ['Já sabe tudo', 'Continua sempre a aprender', 'Nunca toca'], 1, 'A formação contínua melhora o ensino.'),
      D('Aproveita o Fórum e as Salas do Saxovyon para trocar ideias com outros professores e músicos.')])
  ];
  C.ensino = C.ensino || [];
  E.forEach(function (l) { if (!C.ensino.some(function (x) { return x.id === l.id; })) C.ensino.push(l); });
})();
