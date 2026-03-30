const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔄 Substituindo perguntas por versões mais exigentes...');

// Perguntas mais desafiadoras sobre "Bureaucracy" de Ludwig von Mises
const betterQuestions = [
  {
    question: "Segundo Mises, qual é a principal diferença entre a gestão burocrática e a gestão empresarial em termos de orientação?",
    option_a: "A gestão burocrática visa eficiência, a empresarial visa lucro",
    option_b: "A gestão empresarial é orientada pelo cálculo de lucros e perdas, a burocrática por regras e procedimentos",
    option_c: "A gestão burocrática é mais democrática que a empresarial",
    option_d: "Não há diferença significativa entre ambas",
    correct_answer: "b",
    context: "Mises destaca que a gestão empresarial se orienta pelos resultados econômicos mensuráveis (lucros e perdas), enquanto a gestão burocrática segue regras e procedimentos estabelecidos, sem esse tipo de feedback direto do mercado.",
    reference: "Capítulo 1 - A Distinção Fundamental"
  },
  {
    question: "Qual é a posição de Mises sobre a inevitabilidade da burocracia em certas áreas?",
    option_a: "A burocracia deve ser eliminada em todos os sectores",
    option_b: "A burocracia é necessária em funções que não podem ser organizadas com base no lucro",
    option_c: "A burocracia é sempre ineficiente e deve ser evitada",
    option_d: "A burocracia pode ser usada em qualquer sector da economia",
    correct_answer: "b",
    context: "Mises reconhece que existem funções governamentais essenciais (como defesa, justiça e ordem pública) que não podem ser organizadas com base no motivo lucro, tornando a gestão burocrática inevitável e apropriada nesses casos.",
    reference: "Capítulo 2 - Gestão Burocrática vs Gestão de Lucro"
  },
  {
    question: "De acordo com Mises, qual é o principal problema do cálculo econômico sob o socialismo?",
    option_a: "Os planificadores são incompetentes",
    option_b: "Não há incentivos para trabalhar",
    option_c: "A ausência de propriedade privada elimina os preços verdadeiros necessários para cálculo racional",
    option_d: "Os recursos são limitados",
    correct_answer: "c",
    context: "O argumento central de Mises contra o socialismo é que sem propriedade privada dos meios de produção, não existem mercados genuínos nem preços reais, impossibilitando o cálculo econômico racional necessário para alocação eficiente de recursos.",
    reference: "Capítulo 3 - O Problema do Cálculo Econômico"
  },
  {
    question: "Segundo Mises, qual é a consequência quando o governo expande suas atividades além das funções essenciais?",
    option_a: "Melhora a eficiência geral da economia",
    option_b: "Cria áreas onde o cálculo econômico racional se torna impossível",
    option_c: "Reduz a desigualdade social",
    option_d: "Aumenta a liberdade individual",
    correct_answer: "b",
    context: "Quando o governo se expande para atividades econômicas, ele remove essas áreas da disciplina do mercado e do cálculo de lucros e perdas, criando zonas onde o cálculo econômico racional se torna impossível ou distorcido.",
    reference: "Capítulo 4 - As Consequências da Expansão Governamental"
  },
  {
    question: "Como Mises caracteriza a mentalidade burocrática em contraste com a mentalidade empresarial?",
    option_a: "A mentalidade burocrática é superior por ser mais estável",
    option_b: "A mentalidade empresarial foca em resultados, a burocrática em conformidade com regulamentos",
    option_c: "Ambas são igualmente eficazes em seus contextos",
    option_d: "A mentalidade burocrática é mais inovadora",
    correct_answer: "b",
    context: "Mises contrasta a mentalidade empresarial, que se foca em alcançar resultados econômicos mensuráveis, com a mentalidade burocrática, que se preocupa principalmente com o cumprimento de regras e procedimentos estabelecidos.",
    reference: "Capítulo 5 - Psicologia da Burocracia"
  },
  {
    question: "Qual é a visão de Mises sobre o papel do empresário na coordenação econômica?",
    option_a: "O empresário é um explorador que deve ser controlado",
    option_b: "O empresário serve aos consumidores ao antecipar e satisfazer suas necessidades futuras",
    option_c: "O empresário só visa o lucro sem beneficiar a sociedade",
    option_d: "O papel do empresário pode ser substituído por planificadores governamentais",
    correct_answer: "b",
    context: "Para Mises, o empresário desempenha uma função social vital ao antecipar as necessidades futuras dos consumidores e organizar os recursos para satisfazê-las, sendo recompensado com lucros quando bem-sucedido e penalizado com perdas quando falha.",
    reference: "Capítulo 6 - A Função Social do Empresário"
  },
  {
    question: "Segundo Mises, por que os preços são fundamentais numa economia de mercado?",
    option_a: "Porque permitem ao governo controlar a inflação",
    option_b: "Porque transmitem informação sobre escassez relativa e permitem cálculo econômico",
    option_c: "Porque garantem que todos paguem o mesmo",
    option_d: "Porque eliminam a necessidade de planeamento",
    correct_answer: "b",
    context: "Os preços numa economia de mercado livre transmitem informação crucial sobre a escassez relativa de recursos e preferências dos consumidores, permitindo aos produtores fazer cálculos econômicos racionais sobre como alocar recursos de forma eficiente.",
    reference: "Capítulo 7 - O Sistema de Preços"
  },
  {
    question: "Como Mises vê a relação entre liberdade econômica e liberdade política?",
    option_a: "São completamente independentes uma da outra",
    option_b: "A liberdade econômica é inimiga da liberdade política",
    option_c: "A liberdade econômica é a base necessária para outras liberdades",
    option_d: "A liberdade política é mais importante que a econômica",
    correct_answer: "c",
    context: "Mises argumenta que a liberdade econômica - incluindo propriedade privada e mercados livres - é a base fundamental sobre a qual outras liberdades políticas e civis podem existir e ser mantidas.",
    reference: "Capítulo 8 - Liberdade e Economia"
  },
  {
    question: "Qual é a crítica de Mises ao intervencionismo como 'terceira via'?",
    option_a: "É muito caro para o governo",
    option_b: "É instável e tende a levar ao socialismo total ou retornar ao mercado livre",
    option_c: "É mais eficiente que o mercado livre",
    option_d: "Beneficia apenas os ricos",
    correct_answer: "b",
    context: "Mises argumenta que o intervencionismo é inerentemente instável porque cada intervenção cria novos problemas que parecem exigir mais intervenções, levando gradualmente ao socialismo total, ou então as intervenções devem ser abandonadas para retornar ao mercado livre.",
    reference: "Capítulo 9 - A Instabilidade do Intervencionismo"
  },
  {
    question: "De acordo com Mises, qual é o principal erro de quem critica o 'motivo lucro'?",
    option_a: "Não percebem que o lucro incentiva a inovação",
    option_b: "Não compreendem que o lucro é o sinal de que se serviu bem os consumidores",
    option_c: "Pensam que o lucro é garantido",
    option_d: "Acreditam que o lucro causa inflação",
    correct_answer: "b",
    context: "Mises explica que o lucro num mercado livre é um sinal de que o empresário conseguiu usar recursos de forma a criar algo mais valorizado pelos consumidores do que os inputs utilizados, representando um serviço bem-sucedido à sociedade.",
    reference: "Capítulo 10 - A Natureza do Lucro"
  }
];

// Adicionar mais perguntas sobre conceitos específicos
const conceptualQuestions = [
  {
    question: "Qual é o argumento de Mises sobre por que a democracia e a economia planificada são incompatíveis?",
    option_a: "A democracia requer muita discussão para ser eficiente",
    option_b: "O controlo econômico centralizado concentra poder de forma que elimina a democracia real",
    option_c: "A democracia é muito lenta para decisões econômicas",
    option_d: "Os votantes não entendem economia",
    correct_answer: "b",
    context: "Mises argumenta que quem controla a economia controla todos os aspectos da vida, tornando impossível manter instituições democráticas genuínas sob uma economia centralmente planificada.",
    reference: "Burocracia e Democracia"
  },
  {
    question: "Segundo Mises, qual é a diferença entre a 'soberania do consumidor' e a democracia política?",
    option_a: "Não há diferença significativa",
    option_b: "Na economia de mercado cada pessoa 'vota' com intensidade proporcional à sua valoração",
    option_c: "A democracia política é mais eficiente",
    option_d: "A soberania do consumidor é apenas teórica",
    correct_answer: "b",
    context: "No mercado, os 'votos' (dinheiro gasto) refletem a intensidade das preferências individuais, ao contrário da democracia política onde cada voto tem peso igual independentemente da intensidade da preferência.",
    reference: "Soberania do Consumidor vs Democracia"
  },
  {
    question: "Como Mises responde à acusação de que o capitalismo favorece apenas os ricos?",
    option_a: "Admite que é um problema mas é inevitável",
    option_b: "Argumenta que os ricos merecem suas vantagens",
    option_c: "Demonstra que no mercado livre os ricos só mantêm riqueza servindo as massas",
    option_d: "Diz que a igualdade não é importante",
    correct_answer: "c",
    context: "Mises argumenta que numa economia de mercado livre, os ricos só conseguem manter e aumentar sua riqueza se continuarem a satisfazer as necessidades e desejos das massas de consumidores de forma eficiente.",
    reference: "Capitalismo e Desigualdade"
  },
  {
    question: "Qual é a posição de Mises sobre sindicatos numa economia de mercado?",
    option_a: "São sempre prejudiciais e devem ser proibidos",
    option_b: "Podem beneficiar seus membros mas às custas de outros trabalhadores e consumidores",
    option_c: "São essenciais para proteger os trabalhadores",
    option_d: "Devem ser controlados pelo Estado",
    correct_answer: "b",
    context: "Mises argumenta que enquanto sindicatos podem conseguir salários mais altos para seus membros, isso geralmente resulta em desemprego para outros trabalhadores e preços mais altos para os consumidores.",
    reference: "Sindicatos e Economia de Mercado"
  },
  {
    question: "Segundo Mises, qual é o principal problema das empresas estatais mesmo quando geridas por pessoas competentes?",
    option_a: "Falta de recursos financeiros",
    option_b: "Ausência do teste do lucro e perda que guia decisões eficientes",
    option_c: "Interferência política excessiva",
    option_d: "Funcionários desmotivados",
    correct_answer: "b",
    context: "Mesmo com gestores competentes, as empresas estatais não têm o mecanismo do lucro e perda que numa empresa privada indica se os recursos estão sendo usados de forma eficiente para satisfazer as necessidades dos consumidores.",
    reference: "Problemas Estruturais das Empresas Estatais"
  },
  {
    question: "Como Mises explica a importância da propriedade privada para o cálculo econômico?",
    option_a: "A propriedade privada garante que só os ricos tomem decisões",
    option_b: "Sem propriedade privada, não há preços verdadeiros para bens de capital",
    option_c: "A propriedade privada elimina a necessidade de cálculo",
    option_d: "É uma questão de direitos naturais, não econômica",
    correct_answer: "b",
    context: "A propriedade privada permite que bens de capital sejam comprados e vendidos, criando preços reais que refletem sua utilidade em diferentes usos alternativos, o que é essencial para cálculo econômico racional.",
    reference: "Propriedade Privada e Cálculo Econômico"
  },
  {
    question: "Qual é a visão de Mises sobre a regulamentação governamental de negócios privados?",
    option_a: "É sempre benéfica para proteger consumidores",
    option_b: "Interfere com a capacidade do mercado de coordenar eficientemente",
    option_c: "É desnecessária mas inofensiva",
    option_d: "Deve ser limitada a monopólios naturais",
    correct_answer: "b",
    context: "Mises argumenta que a regulamentação governamental interfere com os sinais de preços e os incentivos que permitem ao mercado coordenar a atividade econômica de forma eficiente.",
    reference: "Regulamentação e Coordenação de Mercado"
  },
  {
    question: "De acordo com Mises, qual é o papel apropriado do Estado numa sociedade livre?",
    option_a: "Gerir toda a economia para máxima eficiência",
    option_b: "Proteger direitos de propriedade, fazer cumprir contratos e manter a paz",
    option_c: "Redistribuir riqueza para garantir igualdade",
    option_d: "Controlar sectores estratégicos da economia",
    correct_answer: "b",
    context: "Mises defende um Estado limitado que se foque nas funções essenciais de proteger direitos de propriedade, fazer cumprir contratos e manter a ordem pública, permitindo que o mercado funcione livremente.",
    reference: "Funções Apropriadas do Estado"
  },
  {
    question: "Como Mises responde ao argumento de que o mercado livre resulta em 'anarquia de produção'?",
    option_a: "Admite que há alguma verdade nisso",
    option_b: "Argumenta que a ordem espontânea do mercado é superior ao plano consciente",
    option_c: "Diz que alguma anarquia é preferível à tirania",
    option_d: "Propõe regulamentação mínima para evitar anarquia",
    correct_answer: "b",
    context: "Mises argumenta que o que parece 'anarquia' é na verdade uma ordem espontânea complexa coordenada pelo sistema de preços, que é superior a qualquer plano consciente porque utiliza conhecimento disperso de milhões de pessoas.",
    reference: "Ordem Espontânea vs Planeamento"
  },
  {
    question: "Qual é o argumento de Mises sobre por que a concorrência beneficia até mesmo quem 'perde' na competição?",
    option_a: "Todos eventualmente ganham em diferentes sectores",
    option_b: "A concorrência força eficiência que beneficia todos os consumidores",
    option_c: "Os perdedores aprendem e melhoram",
    option_d: "O governo pode compensar os perdedores",
    correct_answer: "b",
    context: "Mesmo aqueles que não conseguem competir eficazmente num sector beneficiam como consumidores da eficiência forçada pela concorrência, que resulta em melhores produtos a preços mais baixos.",
    reference: "Benefícios Universais da Concorrência"
  }
];

// Combinar todas as perguntas melhores
const allBetterQuestions = [...betterQuestions, ...conceptualQuestions];

// Apagar perguntas existentes e inserir as novas
db.serialize(() => {
  console.log('🗑️ Removendo perguntas antigas...');
  
  db.run("DELETE FROM questions WHERE book_id = 1", (err) => {
    if (err) {
      console.error('Erro ao remover perguntas:', err);
      return;
    }
    
    console.log(`📝 Inserindo ${allBetterQuestions.length} perguntas melhoradas...`);
    
    const stmt = db.prepare(`
      INSERT INTO questions 
      (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    allBetterQuestions.forEach((q, index) => {
      stmt.run(
        1, // book_id para Bureaucracy
        q.question,
        q.option_a,
        q.option_b,
        q.option_c,
        q.option_d,
        q.correct_answer,
        q.context,
        q.reference,
        Math.floor(index / 5) + 1 // Dificuldade 1-4, distribuída
      );
    });
    
    stmt.finalize(() => {
      // Verificar total
      db.get("SELECT COUNT(*) as count FROM questions WHERE book_id = 1", (err, row) => {
        if (err) {
          console.error('Erro:', err);
        } else {
          console.log(`✅ Total de perguntas agora: ${row.count}`);
          console.log(`🎯 Perguntas mais exigentes e variadas criadas!`);
          console.log('🔄 Reinicie o servidor para carregar as novas perguntas.');
        }
        db.close();
      });
    });
  });
});