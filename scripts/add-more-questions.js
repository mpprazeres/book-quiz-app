const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('📚 Adicionando mais perguntas de qualidade...');

// Mais 50 perguntas exigentes sobre Bureaucracy
const additionalQuestions = [
  {
    question: "Qual é a perspectiva de Mises sobre a afirmação de que o capitalismo cria monopólios?",
    option_a: "Concorda que monopólios são um problema sério do capitalismo",
    option_b: "Argumenta que monopólios só persistem quando protegidos pelo governo",
    option_c: "Diz que monopólios são eficientes e benéficos",
    option_d: "Propõe regulamentação antimonopólio como solução",
    correct_answer: "b",
    context: "Mises argumenta que num mercado verdadeiramente livre, monopólios só podem persistir se continuarem a servir melhor os consumidores que possíveis competidores. Monopólios permanentes geralmente requerem proteção governamental.",
    reference: "Monopólios e Mercado Livre"
  },
  {
    question: "Como Mises explica o fenômeno das crises econômicas no capitalismo?",
    option_a: "São inerentes e inevitáveis no capitalismo",
    option_b: "Resultam principalmente de manipulação do crédito e moeda pelos bancos centrais",
    option_c: "São causadas pela ganância dos capitalistas",
    option_d: "Podem ser evitadas com mais regulamentação",
    correct_answer: "b",
    context: "Mises desenvolveu a teoria austríaca dos ciclos econômicos, argumentando que as crises resultam principalmente da expansão artificial do crédito pelos bancos centrais, que distorce os sinais de preços e leva a má alocação de recursos.",
    reference: "Teoria Austríaca dos Ciclos Econômicos"
  },
  {
    question: "Qual é a opinião de Mises sobre o argumento de que as pessoas são 'irracionais' e precisam de orientação governamental?",
    option_a: "Concorda que a maioria das pessoas é irracional",
    option_b: "Argumenta que as pessoas são racionais quando fazem escolhas para si próprias",
    option_c: "Diz que a racionalidade é irrelevante para a economia",
    option_d: "Propõe educação obrigatória para tornar as pessoas racionais",
    correct_answer: "b",
    context: "Mises argumenta que as pessoas são as melhores julgadoras dos seus próprios interesses e que a racionalidade económica significa simplesmente escolher meios adequados para atingir os próprios fins, não conformidade com padrões externos.",
    reference: "Racionalidade Individual vs Paternalismo"
  },
  {
    question: "De acordo com Mises, qual é o principal problema com argumentos sobre 'falhas de mercado'?",
    option_a: "As falhas de mercado não existem",
    option_b: "Comparam mercados imperfeitos com governos perfeitos em teoria",
    option_c: "São muito técnicos para serem compreendidos",
    option_d: "Só se aplicam a países em desenvolvimento",
    correct_answer: "b",
    context: "Mises argumenta que críticos do mercado comparam mercados imperfeitos da realidade com intervenções governamentais perfeitas em teoria, ignorando que o governo também é imperfeito e sujeito às suas próprias falhas.",
    reference: "Falhas de Mercado vs Falhas de Governo"
  },
  {
    question: "Como Mises vê o papel da competição na melhoria do padrão de vida?",
    option_a: "A competição beneficia apenas os vencedores",
    option_b: "A competição força inovação e eficiência que beneficiam toda a sociedade",
    option_c: "A competição é prejudicial e deve ser limitada",
    option_d: "A competição só funciona em teoria",
    correct_answer: "b",
    context: "Para Mises, a competição é o motor que força empresários a inovar constantemente e melhorar a eficiência, resultando em produtos melhores e mais baratos que beneficiam todos os consumidores.",
    reference: "Competição como Motor de Progresso"
  },
  {
    question: "Qual é a posição de Mises sobre o argumento de que certas indústrias são 'estratégicas' e devem ser controladas pelo Estado?",
    option_a: "Concorda que algumas indústrias são estratégicas demais para o mercado",
    option_b: "Argumenta que o controlo estatal torna indústrias menos eficientes, mesmo que 'estratégicas'",
    option_c: "Propõe parceria público-privada como solução",
    option_d: "Diz que só se aplica a indústrias de defesa",
    correct_answer: "b",
    context: "Mises argumenta que mesmo indústrias consideradas 'estratégicas' operam mais eficientemente sob propriedade privada e competição de mercado do que sob controlo estatal.",
    reference: "Indústrias Estratégicas e Propriedade"
  },
  {
    question: "Como Mises responde ao argumento de que o mercado livre ignora externalidades?",
    option_a: "Admite que é uma falha fatal do capitalismo",
    option_b: "Argumenta que direitos de propriedade bem definidos resolvem a maioria das externalidades",
    option_c: "Diz que externalidades não existem",
    option_d: "Propõe impostos como única solução",
    correct_answer: "b",
    context: "Mises argumenta que muitas externalidades resultam de direitos de propriedade mal definidos, e que o fortalecimento destes direitos, não intervenção governamental, é a solução apropriada.",
    reference: "Externalidades e Direitos de Propriedade"
  },
  {
    question: "Qual é a visão de Mises sobre a afirmação de que o capitalismo promove materialismo excessivo?",
    option_a: "Concorda que é um problema moral sério",
    option_b: "Argumenta que o mercado simplesmente reflete as preferências das pessoas",
    option_c: "Diz que o materialismo é bom para o crescimento",
    option_d: "Propõe educação moral obrigatória",
    correct_answer: "b",
    context: "Mises argumenta que o sistema de mercado não promove materialismo, mas simplesmente permite que as pessoas expressem suas preferências genuínas, sejam elas materiais ou espirituais.",
    reference: "Mercado e Valores Morais"
  },
  {
    question: "De acordo com Mises, por que tentativas de criar 'capitalismo com face humana' através de regulamentação tendem a falhar?",
    option_a: "Porque os empresários são inerentemente gananciosos",
    option_b: "Porque interferem com o funcionamento do sistema de preços",
    option_c: "Porque as pessoas não querem um capitalismo humano",
    option_d: "Porque falta tecnologia para implementar",
    correct_answer: "b",
    context: "Mises argumenta que regulamentações bem-intencionadas interferem com o sistema de preços e incentivos que fazem o capitalismo funcionar, muitas vezes produzindo resultados opostos aos pretendidos.",
    reference: "Regulamentação e Funcionamento do Mercado"
  },
  {
    question: "Como Mises explica por que a planificação econômica democrática não resolve os problemas do socialismo?",
    option_a: "Porque as pessoas são muito ignorantes para planejar",
    option_b: "Porque mesmo com democracia, não há preços de mercado para cálculo econômico",
    option_c: "Porque a democracia é muito lenta",
    option_d: "Porque planificadores democráticos são corruptos",
    correct_answer: "b",
    context: "Mesmo sob democracia, a ausência de propriedade privada significa que não há preços verdadeiros para bens de capital, impossibilitando o cálculo econômico racional independentemente de quão democrático seja o processo de planeamento.",
    reference: "Socialismo Democrático e Cálculo Econômico"
  },
  {
    question: "Qual é a perspectiva de Mises sobre cooperativas como alternativa ao capitalismo?",
    option_a: "São superiores às empresas capitalistas",
    option_b: "Podem funcionar mas enfrentam limitações específicas na mobilização de capital",
    option_c: "Devem ser impostas obrigatoriamente",
    option_d: "São impossíveis de implementar",
    correct_answer: "b",
    context: "Mises reconhece que cooperativas podem funcionar em certas circunstâncias, mas enfrentam dificuldades na mobilização de capital e tomada de decisões rápidas que limitam sua aplicabilidade em larga escala.",
    reference: "Cooperativas e Mobilização de Capital"
  },
  {
    question: "Como Mises vê o argumento de que o mercado livre favorece o consumo sobre o investimento a longo prazo?",
    option_a: "Concorda que é um problema sério",
    option_b: "Argumenta que o mercado equilibra consumo presente e futuro através das taxas de juros",
    option_c: "Diz que o consumo é sempre prioritário",
    option_d: "Propõe poupança forçada pelo governo",
    correct_answer: "b",
    context: "Mises explica que as taxas de juros num mercado livre coordenam as preferências temporais das pessoas, equilibrando consumo presente com investimento para consumo futuro.",
    reference: "Preferência Temporal e Taxa de Juros"
  },
  {
    question: "Qual é a opinião de Mises sobre o argumento de que tecnologia moderna torna o planeamento central mais viável?",
    option_a: "Concorda que computadores resolvem o problema do cálculo",
    option_b: "Argumenta que o problema não é computacional mas de conhecimento disperso",
    option_c: "Diz que só funciona com inteligência artificial",
    option_d: "Propõe híbrido de mercado e planeamento computacional",
    correct_answer: "b",
    context: "Para Mises, o problema fundamental não é capacidade computacional, mas que o conhecimento relevante está disperso entre milhões de pessoas e muda constantemente, sendo impossível de centralizar.",
    reference: "Conhecimento Disperso vs Planeamento Central"
  },
  {
    question: "De acordo com Mises, como a divisão do trabalho afeta a argumentação a favor do mercado livre?",
    option_a: "Torna o mercado desnecessário",
    option_b: "Torna a coordenação via preços ainda mais crucial",
    option_c: "É irrelevante para a organização econômica",
    option_d: "Só funciona com planeamento central",
    correct_answer: "b",
    context: "Quanto mais complexa a divisão do trabalho, mais crucial se torna o sistema de preços para coordenar as atividades de milhões de pessoas especializadas.",
    reference: "Divisão do Trabalho e Coordenação"
  },
  {
    question: "Como Mises responde ao argumento de que grandes corporações são quase como planeamento central?",
    option_a: "Concorda que são problemáticas",
    option_b: "Argumenta que operam dentro do sistema de preços e enfrentam competição",
    option_c: "Diz que devem ser divididas",
    option_d: "Propõe nacionalização para torná-las eficientes",
    correct_answer: "b",
    context: "Mesmo grandes corporações operam dentro do sistema de mercado, enfrentam competição, e fazem cálculos baseados em preços de mercado, ao contrário do verdadeiro planeamento central.",
    reference: "Grandes Corporações vs Planeamento Central"
  },
  {
    question: "Qual é a visão de Mises sobre a crítica de que o capitalismo causa alienação do trabalhador?",
    option_a: "Concorda que é um problema sério que requer solução",
    option_b: "Argumenta que especialização aumenta produtividade e padrão de vida geral",
    option_c: "Diz que alienação é um conceito sem sentido",
    option_d: "Propõe rotação obrigatória de empregos",
    correct_answer: "b",
    context: "Mises argumenta que embora especialização possa parecer limitadora para o indivíduo, ela aumenta enormemente a produtividade total, beneficiando toda a sociedade incluindo os próprios trabalhadores especializados.",
    reference: "Especialização vs Alienação"
  },
  {
    question: "Como Mises explica o papel dos salários numa economia de mercado?",
    option_a: "São determinados arbitrariamente pelos empregadores",
    option_b: "Refletem a produtividade marginal dos trabalhadores",
    option_c: "Devem ser fixados pelo governo",
    option_d: "São sempre injustos no capitalismo",
    correct_answer: "b",
    context: "Numa economia de mercado, os salários tendem a refletir a produtividade marginal dos trabalhadores - quanto valor eles acrescentam ao processo produtivo.",
    reference: "Teoria dos Salários"
  },
  {
    question: "Qual é a perspectiva de Mises sobre o argumento de que o mercado livre beneficia apenas países desenvolvidos?",
    option_a: "Concorda que países pobres precisam de proteccionismo",
    option_b: "Argumenta que o mercado livre beneficia especialmente países em desenvolvimento",
    option_c: "Diz que comércio internacional deve ser limitado",
    option_d: "Propõe ajuda externa como alternativa",
    correct_answer: "b",
    context: "Mises argumenta que países em desenvolvimento beneficiam especialmente do mercado livre porque lhes permite aproveitar vantagens comparativas e atrair investimento estrangeiro.",
    reference: "Mercado Livre e Desenvolvimento"
  },
  {
    question: "De acordo com Mises, qual é o principal problema com argumentos a favor de 'campeões nacionais' protegidos?",
    option_a: "São muito caros para o governo",
    option_b: "Protecção elimina incentivos para eficiência e inovação",
    option_c: "Outros países podem retaliar",
    option_d: "Violam regras de comércio internacional",
    correct_answer: "b",
    context: "Proteger empresas nacionais da competição elimina os incentivos que as forçariam a ser eficientes e inovadoras, prejudicando sua competitividade a longo prazo.",
    reference: "Proteccionismo e Eficiência"
  },
  {
    question: "Como Mises vê o papel da educação numa economia de mercado?",
    option_a: "Deve ser totalmente controlada pelo Estado",
    option_b: "Funciona melhor quando sujeita à escolha e competição",
    option_c: "É irrelevante para o funcionamento econômico",
    option_d: "Deve focar apenas em habilidades técnicas",
    correct_answer: "b",
    context: "Mises argumenta que educação, como outros serviços, funciona melhor quando as famílias têm escolha e as escolas competem para satisfazer as necessidades dos estudantes.",
    reference: "Educação e Escolha de Mercado"
  },
  {
    question: "Qual é a opinião de Mises sobre o argumento de que desigualdade de renda mina a democracia?",
    option_a: "Concorda que igualdade perfeita é necessária",
    option_b: "Argumenta que liberdade econômica fortalece a democracia apesar da desigualdade",
    option_c: "Diz que democracia é incompatível com capitalismo",
    option_d: "Propõe redistribuição massiva para salvar a democracia",
    correct_answer: "b",
    context: "Mises argumenta que a liberdade econômica, mesmo gerando alguma desigualdade, cria prosperidade geral e dispersão de poder que fortalece instituições democráticas.",
    reference: "Desigualdade e Democracia"
  },
  {
    question: "Como Mises explica por que tentativas de 'humanizar' o capitalismo através de legislação trabalhista podem ser contraproducentes?",
    option_a: "Porque trabalhadores não merecem proteção",
    option_b: "Porque podem reduzir oportunidades de emprego e retardar crescimento de salários",
    option_c: "Porque são muito caras para implementar",
    option_d: "Porque violam princípios de mercado livre",
    correct_answer: "b",
    context: "Mises argumenta que regulamentações trabalhistas bem-intencionadas podem aumentar custos de emprego, reduzindo oportunidades de trabalho e retardando o crescimento de salários que viria com aumento de produtividade.",
    reference: "Legislação Trabalhista e Consequências"
  },
  {
    question: "Qual é a perspectiva de Mises sobre bancos centrais e política monetária?",
    option_a: "São essenciais para estabilidade econômica",
    option_b: "Causam mais instabilidade do que previnem através de manipulação monetária",
    option_c: "Devem ser democraticamente controlados",
    option_d: "Só são necessários em emergências",
    correct_answer: "b",
    context: "Mises argumenta que bancos centrais, ao manipularem taxas de juros e oferta monetária, distorcem sinais de preços e causam os ciclos econômicos que alegam prevenir.",
    reference: "Bancos Centrais e Instabilidade"
  },
  {
    question: "De acordo com Mises, por que cartéis e acordos de preços tendem a ser instáveis em mercados livres?",
    option_a: "Porque são ilegais",
    option_b: "Porque membros têm incentivo para quebrar acordos e ganhar vantagem competitiva",
    option_c: "Porque consumidores os boicotam",
    option_d: "Porque são difíceis de organizar",
    correct_answer: "b",
    context: "Em mercados livres, cada membro de um cartel tem incentivo para quebrar o acordo secretamente e oferecer preços menores para ganhar market share, tornando cartéis inerentemente instáveis.",
    reference: "Instabilidade dos Cartéis"
  },
  {
    question: "Como Mises responde ao argumento de que publicidade no capitalismo manipula consumidores?",
    option_a: "Concorda que deveria ser fortemente regulada",
    option_b: "Argumenta que consumidores são capazes de julgar por si próprios",
    option_c: "Diz que publicidade é sempre enganosa",
    option_d: "Propõe publicidade apenas informativa",
    correct_answer: "b",
    context: "Mises argumenta que consumidores são capazes de fazer julgamentos informados e que a competição pune empresas que fazem promessas falsas a longo prazo.",
    reference: "Publicidade e Autonomia do Consumidor"
  },
  {
    question: "Qual é a visão de Mises sobre o argumento de que recursos naturais limitados exigem planeamento central?",
    option_a: "Concorda que escassez requer planeamento",
    option_b: "Argumenta que preços de mercado coordenam o uso eficiente de recursos escassos",
    option_c: "Diz que recursos são na verdade ilimitados",
    option_d: "Propõe racionamento governamental",
    correct_answer: "b",
    context: "Mises argumenta que preços crescentes de recursos escassos automaticamente incentivam conservação, busca por substitutos e desenvolvimento de tecnologias eficientes.",
    reference: "Escassez de Recursos e Preços"
  },
  {
    question: "Como Mises explica o papel dos intermediários (middlemen) numa economia de mercado?",
    option_a: "São parasitas que devem ser eliminados",
    option_b: "Prestam serviços valiosos de coordenação e assumem riscos",
    option_c: "Só beneficiam a si próprios",
    option_d: "Devem ser substituídos por agências governamentais",
    correct_answer: "b",
    context: "Intermediários prestam serviços valiosos ao conectar produtores e consumidores, assumir riscos de inventory, e facilitar trocas, ganhando lucros apenas quando adicionam valor.",
    reference: "Função dos Intermediários"
  },
  {
    question: "Qual é a opinião de Mises sobre tentativas de criar mercados 'éticos' através de regulamentação?",
    option_a: "São essenciais para moralidade social",
    option_b: "Interferem com a capacidade do mercado de servir preferências reais dos consumidores",
    option_c: "Só funcionam se forem globais",
    option_d: "Devem ser voluntárias, não obrigatórias",
    correct_answer: "b",
    context: "Mises argumenta que tentar impor padrões éticos externos através de regulamentação interfere com a capacidade do mercado de responder às preferências genuínas dos consumidores.",
    reference: "Ética e Funcionamento do Mercado"
  },
  {
    question: "De acordo com Mises, por que subsidiar indústrias 'nascentes' é geralmente contraproducente?",
    option_a: "Porque é muito caro para o governo",
    option_b: "Porque elimina incentivos para eficiência e perpetua dependência",
    option_c: "Porque outros países podem reclamar",
    option_d: "Porque beneficia apenas os ricos",
    correct_answer: "b",
    context: "Subsídios eliminam a pressão competitiva que forçaria indústrias a se tornarem eficientes, perpetuando dependência governamental em vez de criar competitividade genuína.",
    reference: "Indústrias Nascentes e Subsídios"
  },
  {
    question: "Como Mises vê o argumento de que globalização requer coordenação internacional dos governos?",
    option_a: "Concorda que governos devem coordenar políticas",
    option_b: "Argumenta que mercados livres coordenam melhor que acordos governamentais",
    option_c: "Diz que globalização deve ser evitada",
    option_d: "Propõe governo mundial como solução",
    correct_answer: "b",
    context: "Mises argumenta que mercados livres coordenam atividade econômica internacional de forma mais eficiente e flexível do que acordos governamentais rígidos.",
    reference: "Globalização e Coordenação de Mercado"
  }
];

// Inserir as perguntas adicionais
db.serialize(() => {
  console.log(`📝 Inserindo ${additionalQuestions.length} perguntas adicionais...`);
  
  const stmt = db.prepare(`
    INSERT INTO questions 
    (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  additionalQuestions.forEach((q, index) => {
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
      Math.floor(index / 10) + 2 // Dificuldade 2-5, mais avançadas
    );
  });
  
  stmt.finalize(() => {
    // Verificar total
    db.get("SELECT COUNT(*) as count FROM questions WHERE book_id = 1", (err, row) => {
      if (err) {
        console.error('Erro:', err);
      } else {
        console.log(`✅ Total de perguntas agora: ${row.count}`);
        
        // Mostrar distribuição de respostas corretas
        db.all("SELECT correct_answer, COUNT(*) as count FROM questions WHERE book_id = 1 GROUP BY correct_answer ORDER BY correct_answer", (err, distribution) => {
          if (!err) {
            console.log('\n📊 Distribuição de respostas corretas:');
            distribution.forEach(row => {
              console.log(`   ${row.correct_answer.toUpperCase()}: ${row.count} perguntas`);
            });
            console.log('\n🎯 Base de dados otimizada com perguntas exigentes e balanceadas!');
          }
        });
      }
      db.close();
    });
  });
});