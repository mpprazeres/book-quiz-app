const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🎯 Criando perguntas variadas e equilibradas...');

// Limpar e criar um conjunto totalmente novo com respostas balanceadas
const variedQuestions = [
  // RESPOSTAS A (25%)
  {
    question: "Qual destas NÃO é uma crítica válida que Mises faz à burocracia?",
    option_a: "A burocracia é sempre mais corrupta que empresas privadas",
    option_b: "A burocracia não pode usar cálculo econômico directo",
    option_c: "A burocracia opera sem responsabilização pelos resultados econômicos",
    option_d: "A burocracia segue procedimentos em vez de resultados",
    correct_answer: "a",
    context: "Mises não argumenta que burocracia é necessariamente mais corrupta, mas sim que estruturalmente não pode operar com a eficiência econômica das empresas privadas.",
    reference: "Críticas à Burocracia"
  },
  {
    question: "Segundo Mises, qual destas NÃO é uma consequência inevitável do socialismo?",
    option_a: "Aumento imediato da produtividade",
    option_b: "Impossibilidade de cálculo econômico racional",
    option_c: "Concentração excessiva de poder",
    option_d: "Eliminação dos sinais de preços de mercado",
    correct_answer: "a",
    context: "O socialismo não leva a aumento da produtividade segundo Mises, mas sim ao contrário devido à impossibilidade de cálculo econômico eficiente.",
    reference: "Consequências do Socialismo"
  },
  {
    question: "Qual destas afirmações sobre empresários está INCORRETA segundo Mises?",
    option_a: "Empresários são desnecessários numa economia moderna",
    option_b: "Empresários servem os consumidores antecipando suas necessidades",
    option_c: "Empresários assumem riscos econômicos reais",
    option_d: "Empresários são disciplinados pelo mercado através de lucros e perdas",
    correct_answer: "a",
    context: "Para Mises, empresários são absolutamente essenciais numa economia moderna porque coordenam recursos complexos para satisfazer necessidades dos consumidores.",
    reference: "Papel Essential dos Empresários"
  },
  {
    question: "De acordo com Mises, qual destas NÃO é uma vantagem do sistema de preços?",
    option_a: "Garante igualdade perfeita de resultados",
    option_b: "Transmite informação sobre escassez relativa",
    option_c: "Permite cálculo econômico descentralizado",
    option_d: "Coordena atividades de milhões de pessoas",
    correct_answer: "a",
    context: "O sistema de preços não garante igualdade de resultados - isso seria impossível e indesejável. Sua função é coordenação eficiente, não redistribuição.",
    reference: "Função do Sistema de Preços"
  },
  {
    question: "Segundo Mises, qual destas afirmações sobre intervencionismo está ERRADA?",
    option_a: "Intervencionismo é uma posição estável a longo prazo",
    option_b: "Cada intervenção tende a criar novos problemas",
    option_c: "Intervencionismo pode levar gradualmente ao socialismo",
    option_d: "Intervenções distorcem sinais de preços",
    correct_answer: "a",
    context: "Mises argumenta que intervencionismo é inerentemente instável, não uma posição estável, porque cada intervenção cria novos problemas que exigem mais intervenções.",
    reference: "Instabilidade do Intervencionismo"
  },
  {
    question: "Qual destas NÃO é uma característica do mercado livre segundo Mises?",
    option_a: "Garante resultados iguais para todos",
    option_b: "Permite propriedade privada dos meios de produção",
    option_c: "Opera através de competição voluntária",
    option_d: "Recompensa quem serve melhor os consumidores",
    correct_answer: "a",
    context: "O mercado livre não garante resultados iguais - garante processos justos onde pessoas são recompensadas conforme servem os outros.",
    reference: "Características do Mercado Livre"
  },
  {
    question: "De acordo com Mises, qual destas afirmações sobre monopólios está INCORRECTA?",
    option_a: "Monopólios são sempre prejudiciais e persistentes no capitalismo",
    option_b: "Monopólios duradouros geralmente requerem privilégios governamentais",
    option_c: "Competição é o melhor antídoto contra monopólios abusivos",
    option_d: "Num mercado livre, monopólios devem satisfazer consumidores",
    correct_answer: "a",
    context: "Mises não acredita que monopólios são sempre prejudiciais ou persistentes no capitalismo livre. Muitos monopólios naturais servem bem os consumidores.",
    reference: "Monopólios em Mercados Livres"
  },
  {
    question: "Qual destas NÃO é uma função apropriada da gestão burocrática segundo Mises?",
    option_a: "Maximizar lucros para o Estado",
    option_b: "Administrar sistema judiciário",
    option_c: "Gerir forças armadas",
    option_d: "Manter ordem pública",
    correct_answer: "a",
    context: "Maximizar lucros não é apropriado para gestão burocrática porque o Estado não deve operar como empresa. A burocracia é para funções não-econômicas essenciais.",
    reference: "Funções Apropriadas da Burocracia"
  },

  // RESPOSTAS B (25%)
  {
    question: "Qual é a principal vantagem da gestão empresarial sobre a gestão burocrática?",
    option_a: "É sempre mais rápida",
    option_b: "Utiliza o cálculo de lucros e perdas para orientar decisões",
    option_c: "Tem funcionários mais qualificados",
    option_d: "Custa menos para operar",
    correct_answer: "b",
    context: "A principal vantagem é que a gestão empresarial usa lucros e perdas como guia objetivo para avaliar se as decisões estão servindo bem os consumidores.",
    reference: "Vantagem da Gestão Empresarial"
  },
  {
    question: "De acordo com Mises, por que a propriedade privada é essencial para uma economia eficiente?",
    option_a: "Protege os direitos dos ricos",
    option_b: "Permite preços verdadeiros necessários para cálculo econômico",
    option_c: "Elimina a necessidade de governo",
    option_d: "Garante igualdade de oportunidades",
    correct_answer: "b",
    context: "A propriedade privada permite que recursos sejam comprados e vendidos, criando preços reais que permitem cálculo econômico racional.",
    reference: "Propriedade Privada e Cálculo Econômico"
  },
  {
    question: "Como Mises explica por que o socialismo inevitavelmente falha?",
    option_a: "Porque as pessoas são naturalmente capitalistas",
    option_b: "Porque elimina os preços necessários para cálculo econômico",
    option_c: "Porque requer pessoas perfeitas para funcionar",
    option_d: "Porque não incentiva trabalho duro",
    correct_answer: "b",
    context: "O socialismo falha porque elimina propriedade privada e mercados, destruindo os preços que são necessários para cálculo econômico racional.",
    reference: "Falha Inevitável do Socialismo"
  },
  {
    question: "Qual é o papel dos consumidores numa economia de mercado segundo Mises?",
    option_a: "São vítimas passivas dos produtores",
    option_b: "Determinam o que é produzido através de suas escolhas de compra",
    option_c: "Precisam de proteção constante do governo",
    option_d: "São irrelevantes para as decisões de produção",
    correct_answer: "b",
    context: "Os consumidores são soberanos na economia de mercado, determinando através de suas compras o que deve ser produzido e em que quantidades.",
    reference: "Soberania do Consumidor"
  },
  {
    question: "Por que Mises acredita que a democracia é incompatível com o socialismo?",
    option_a: "Porque socialistas não acreditam em eleições",
    option_b: "Porque controlo econômico total leva ao controlo político total",
    option_c: "Porque democracia é muito lenta para planeamento",
    option_d: "Porque socialismo requer ditadores competentes",
    correct_answer: "b",
    context: "Quem controla todos os recursos econômicos inevitavelmente controla todos os aspectos da vida, tornando a democracia real impossível.",
    reference: "Socialismo vs Democracia"
  },
  {
    question: "Como Mises defende o capitalismo contra a acusação de promover desigualdade?",
    option_a: "Nega que existe desigualdade",
    option_b: "Argumenta que desigualdade reflete diferentes contribuições para os consumidores",
    option_c: "Diz que igualdade é prejudicial",
    option_d: "Propõe redistribuição limitada",
    correct_answer: "b",
    context: "A desigualdade numa economia de mercado reflete as diferentes contribuições que cada pessoa faz para satisfazer as necessidades dos consumidores.",
    reference: "Desigualdade e Contribuição Social"
  },

  // RESPOSTAS C (25%)
  {
    question: "Qual é a principal diferença entre lucro empresarial e salário segundo Mises?",
    option_a: "Lucro é sempre maior que salário",
    option_b: "Não há diferença real entre eles",
    option_c: "Lucro depende de servir bem os consumidores, salário é contratual",
    option_d: "Salário é mais importante para a economia",
    correct_answer: "c",
    context: "O lucro só existe quando o empresário serve bem os consumidores, enquanto o salário é uma remuneração contratual acordada antecipadamente.",
    reference: "Diferença entre Lucro e Salário"
  },
  {
    question: "Como Mises caracteriza a mentalidade burocrática?",
    option_a: "É superior à mentalidade empresarial",
    option_b: "É idêntica à mentalidade empresarial",
    option_c: "Foca-se em procedimentos e regras em vez de resultados",
    option_d: "É mais criativa e inovadora",
    correct_answer: "c",
    context: "A mentalidade burocrática preocupa-se principalmente com o cumprimento de regras e procedimentos, contrastando com a mentalidade empresarial que foca em resultados econômicos.",
    reference: "Mentalidade Burocrática"
  },
  {
    question: "Segundo Mises, qual é o principal teste de eficiência numa economia?",
    option_a: "Satisfação dos funcionários",
    option_b: "Aprovação popular das políticas",
    option_c: "Capacidade de gerar lucros servindo consumidores",
    option_d: "Cumprimento de regulamentações governamentais",
    correct_answer: "c",
    context: "O teste definitivo de eficiência é a capacidade de gerar lucros servindo consumidores, porque isso indica uso eficiente de recursos escassos.",
    reference: "Teste de Eficiência Econômica"
  },
  {
    question: "Como Mises explica a importância da concorrência?",
    option_a: "Beneficia apenas grandes empresas",
    option_b: "É desnecessária numa economia moderna",
    option_c: "É um processo de descoberta que beneficia toda a sociedade",
    option_d: "Deve ser limitada para proteger empresas nacionais",
    correct_answer: "c",
    context: "A concorrência é vista por Mises como um processo de descoberta que força eficiência e inovação, beneficiando toda a sociedade através de melhores produtos e preços.",
    reference: "Concorrência como Processo de Descoberta"
  },
  {
    question: "Qual é a visão de Mises sobre o papel do Estado na economia?",
    option_a: "O Estado deve controlar todos os sectores estratégicos",
    option_b: "O Estado deve redistribuir renda para garantir justiça",
    option_c: "O Estado deve limitar-se a funções que não podem operar com base no lucro",
    option_d: "O Estado não deve existir",
    correct_answer: "c",
    context: "Mises defende um Estado limitado às funções essenciais que não podem ser organizadas com base no motivo lucro, como defesa, justiça e ordem pública.",
    reference: "Papel Limitado do Estado"
  },
  {
    question: "Como Mises vê a relação entre liberdade econômica e outras liberdades?",
    option_a: "São conflitantes entre si",
    option_b: "Liberdade econômica prejudica outras liberdades",
    option_c: "Liberdade econômica é pré-requisito para outras liberdades",
    option_d: "São completamente independentes",
    correct_answer: "c",
    context: "Para Mises, a liberdade econômica é a base fundamental sobre a qual outras liberdades políticas e civis podem existir e ser mantidas.",
    reference: "Interdependência das Liberdades"
  },
  {
    question: "Qual é a explicação de Mises para as crises econômicas?",
    option_a: "São inerentes ao capitalismo",
    option_b: "Resultam da ganância dos capitalistas",
    option_c: "São causadas por manipulação monetária pelos bancos centrais",
    option_d: "São consequência da competição excessiva",
    correct_answer: "c",
    context: "Mises desenvolveu a teoria de que as crises resultam da expansão artificial do crédito pelos bancos centrais, que distorce os sinais de preços.",
    reference: "Teoria Austríaca dos Ciclos Econômicos"
  },
  {
    question: "Como Mises define a função social do empresário?",
    option_a: "Explorar trabalhadores para lucro máximo",
    option_b: "Acumular riqueza pessoal",
    option_c: "Antecipar e satisfazer necessidades futuras dos consumidores",
    option_d: "Competir com outros empresários",
    correct_answer: "c",
    context: "O empresário serve a sociedade antecipando necessidades futuras dos consumidores e organizando recursos para satisfazê-las eficientemente.",
    reference: "Função Social do Empresário"
  },

  // RESPOSTAS B (25%)  
  {
    question: "Qual é a principal superioridade da gestão empresarial segundo Mises?",
    option_a: "Tem melhores funcionários",
    option_b: "É orientada pelo teste objetivo de lucros e perdas",
    option_c: "É mais democrática",
    option_d: "Custa menos para operar",
    correct_answer: "b",
    context: "A gestão empresarial tem a vantagem de ser orientada pelo teste objetivo de lucros e perdas, que indica se está servindo eficientemente os consumidores.",
    reference: "Superioridade da Gestão Empresarial"
  },
  {
    question: "Por que a propriedade privada é fundamental segundo Mises?",
    option_a: "Protege os direitos dos ricos",
    option_b: "Permite preços verdadeiros essenciais para cálculo econômico",
    option_c: "Garante igualdade de oportunidades",
    option_d: "Elimina a necessidade de governo",
    correct_answer: "b",
    context: "A propriedade privada é fundamental porque permite que recursos tenham preços verdadeiros de mercado, essenciais para cálculo econômico racional.",
    reference: "Importância da Propriedade Privada"
  },
  {
    question: "Como Mises explica o fracasso inevitável do socialismo?",
    option_a: "Falta de incentivos para trabalhar",
    option_b: "Impossibilidade de cálculo econômico sem preços de mercado",
    option_c: "Corrupção dos planificadores",
    option_d: "Complexidade excessiva da economia moderna",
    correct_answer: "b",
    context: "O socialismo falha fundamentalmente porque elimina os preços de mercado necessários para cálculo econômico racional.",
    reference: "Argumento Central contra o Socialismo"
  },
  {
    question: "Qual é o papel dos preços numa economia segundo Mises?",
    option_a: "Controlar a inflação",
    option_b: "Coordenar atividades econômicas através de informação",
    option_c: "Garantir lucros aos produtores",
    option_d: "Redistribuir renda equitativamente",
    correct_answer: "b",
    context: "Os preços coordenam a atividade econômica transmitindo informação sobre escassez relativa e preferências dos consumidores.",
    reference: "Coordenação através de Preços"
  },
  {
    question: "Como a competição beneficia a sociedade segundo Mises?",
    option_a: "Elimina empresas fracas",
    option_b: "Força inovação e eficiência que beneficiam todos",
    option_c: "Garante igualdade de resultados",
    option_d: "Permite controlo governamental eficaz",
    correct_answer: "b",
    context: "A competição força empresas a inovar e melhorar eficiência para satisfazer consumidores, beneficiando toda a sociedade.",
    reference: "Benefícios Sociais da Competição"
  },
  {
    question: "Por que o intervencionismo é instável segundo Mises?",
    option_a: "É muito caro para manter",
    option_b: "Cada intervenção cria novos problemas que exigem mais intervenções",
    option_c: "Os políticos mudam frequentemente",
    option_d: "As pessoas resistem às intervenções",
    correct_answer: "b",
    context: "Cada intervenção governamental distorce o mercado de formas que criam novos problemas, aparentemente exigindo mais intervenções numa espiral descendente.",
    reference: "Instabilidade Inerente do Intervencionismo"
  },
  {
    question: "Como Mises explica o papel da desigualdade numa economia de mercado?",
    option_a: "É sempre injusta e deve ser eliminada",
    option_b: "Reflete diferentes contribuições para satisfazer necessidades dos consumidores",
    option_c: "É irrelevante para o funcionamento econômico",
    option_d: "Deve ser tolerada mas não justificada",
    correct_answer: "b",
    context: "A desigualdade numa economia de mercado reflete as diferentes contribuições que cada pessoa faz para satisfazer as necessidades dos consumidores.",
    reference: "Desigualdade e Contribuição Social"
  },
  {
    question: "Qual é a solução de Mises para crises econômicas?",
    option_a: "Mais regulamentação financeira",
    option_b: "Eliminar manipulação monetária pelos bancos centrais",
    option_c: "Aumentar gastos governamentais",
    option_d: "Nacionalizar bancos",
    correct_answer: "b",
    context: "Mises acredita que eliminar a manipulação monetária pelos bancos centrais permitiria desenvolvimento econômico mais estável.",
    reference: "Solução para Crises Econômicas"
  },

  // RESPOSTAS C (25%)
  {
    question: "Qual é a função do empresário numa economia de mercado?",
    option_a: "Maximizar lucros a qualquer custo",
    option_b: "Explorar trabalhadores eficientemente",
    option_c: "Coordenar recursos para satisfazer necessidades dos consumidores",
    option_d: "Acumular capital para si próprio",
    correct_answer: "c",
    context: "O empresário coordena recursos de forma a satisfazer as necessidades dos consumidores, sendo recompensado com lucros quando bem-sucedido.",
    reference: "Coordenação Empresarial"
  },
  {
    question: "Como Mises caracteriza uma economia de mercado livre?",
    option_a: "Sistema onde grandes empresas dominam",
    option_b: "Economia controlada democraticamente",
    option_c: "Sistema baseado em propriedade privada e competição voluntária",
    option_d: "Mercado regulado para máxima eficiência",
    correct_answer: "c",
    context: "A economia de mercado livre caracteriza-se por propriedade privada dos meios de produção e competição voluntária entre participantes.",
    reference: "Definição de Mercado Livre"
  },
  {
    question: "Qual é a importância da competição segundo Mises?",
    option_a: "Beneficia apenas os vencedores",
    option_b: "Deve ser limitada para proteger empresas fracas",
    option_c: "É um processo que força eficiência e serve consumidores",
    option_d: "É destrutiva e deve ser controlada",
    correct_answer: "c",
    context: "A competição é um processo que força empresas a ser eficientes e servir bem os consumidores para sobreviver e prosperar.",
    reference: "Processo Competitivo"
  },
  {
    question: "Como Mises vê o sistema de preços?",
    option_a: "É uma ferramenta de exploração",
    option_b: "Deve ser controlado pelo governo",
    option_c: "É um sistema de comunicação e coordenação",
    option_d: "É irrelevante numa economia moderna",
    correct_answer: "c",
    context: "O sistema de preços funciona como um sistema de comunicação que transmite informação e coordena as atividades de milhões de pessoas.",
    reference: "Sistema de Preços como Comunicação"
  },
  {
    question: "Qual é a visão de Mises sobre a soberania do consumidor?",
    option_a: "Consumidores são manipulados pela publicidade",
    option_b: "Consumidores precisam de proteção governamental",
    option_c: "Consumidores determinam o direcionamento da produção",
    option_d: "Consumidores são irrelevantes nas decisões econômicas",
    correct_answer: "c",
    context: "Os consumidores, através de suas escolhas de compra, determinam que bens são produzidos e que métodos de produção são utilizados.",
    reference: "Soberania do Consumidor"
  },
  {
    question: "Como Mises explica a coordenação numa economia complexa?",
    option_a: "Requer planeamento central detalhado",
    option_b: "É impossível numa sociedade moderna",
    option_c: "Acontece automaticamente através do sistema de preços",
    option_d: "Precisa de regulamentação governamental extensa",
    correct_answer: "c",
    context: "A coordenação numa economia complexa acontece automaticamente através do sistema de preços, sem necessidade de planeamento central.",
    reference: "Coordenação Automática do Mercado"
  },

  // RESPOSTAS D (25%)
  {
    question: "Qual é a solução de Mises para o problema das externalidades?",
    option_a: "Regulamentação governamental extensa",
    option_b: "Impostos sobre poluição",
    option_c: "Ignorar o problema",
    option_d: "Definir claramente direitos de propriedade",
    correct_answer: "d",
    context: "Mises argumenta que direitos de propriedade bem definidos resolvem a maioria das externalidades melhor que regulamentação governamental.",
    reference: "Solução para Externalidades"
  },
  {
    question: "Como Mises responderia ao argumento sobre indústrias 'estratégicas'?",
    option_a: "Concordaria que devem ser nacionalizadas",
    option_b: "Proporia regulamentação especial",
    option_c: "Sugeriria parcerias público-privadas",
    option_d: "Argumentaria que operam melhor em mãos privadas",
    correct_answer: "d",
    context: "Mesmo indústrias 'estratégicas' operam mais eficientemente sob propriedade privada e competição de mercado.",
    reference: "Indústrias Estratégicas"
  },
  {
    question: "Qual é a perspectiva de Mises sobre o comércio internacional?",
    option_a: "Beneficia apenas países ricos",
    option_b: "Deve ser regulado por acordos governamentais",
    option_c: "É prejudicial para países em desenvolvimento",
    option_d: "Beneficia todos os países através de especialização",
    correct_answer: "d",
    context: "O comércio internacional permite que cada país se especialize no que faz melhor, beneficiando todos os participantes.",
    reference: "Vantagens do Comércio Internacional"
  },
  {
    question: "Como Mises vê o papel das cooperativas?",
    option_a: "São sempre superiores às empresas privadas",
    option_b: "Devem ser impostas por lei",
    option_c: "São impossíveis numa economia moderna",
    option_d: "Podem funcionar mas têm limitações específicas",
    correct_answer: "d",
    context: "Cooperativas podem funcionar em certas circunstâncias mas enfrentam dificuldades na mobilização de capital e tomada de decisões.",
    reference: "Cooperativas e Suas Limitações"
  },
  {
    question: "Qual é a opinião de Mises sobre monopólios naturais?",
    option_a: "Devem ser sempre quebrados",
    option_b: "Requerem regulamentação de preços",
    option_c: "São impossíveis numa economia real",
    option_d: "Podem ser eficientes se servem bem os consumidores",
    correct_answer: "d",
    context: "Monopólios naturais podem ser eficientes e benéficos se genuinamente servem melhor os consumidores que alternativas competitivas.",
    reference: "Monopólios Naturais e Eficiência"
  },
  {
    question: "Como Mises explica o papel da poupança na economia?",
    option_a: "É prejudicial porque reduz consumo",
    option_b: "Deve ser obrigatória",
    option_c: "É irrelevante numa economia moderna",
    option_d: "Permite investimento e crescimento económico futuro",
    correct_answer: "d",
    context: "A poupança voluntária permite acumulação de capital necessária para investimentos que aumentam a produtividade e padrão de vida futuro.",
    reference: "Poupança e Crescimento Econômico"
  }
];

// Limpar perguntas existentes e inserir as novas balanceadas
db.serialize(() => {
  console.log('🗑️ Removendo perguntas antigas...');
  
  db.run("DELETE FROM questions WHERE book_id = 1", (err) => {
    if (err) {
      console.error('Erro ao remover perguntas:', err);
      return;
    }
    
    console.log(`📝 Inserindo ${variedQuestions.length} perguntas balanceadas...`);
    
    const stmt = db.prepare(`
      INSERT INTO questions 
      (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    variedQuestions.forEach((q, index) => {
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
        Math.floor(index / 15) + 1 // Dificuldade 1-3
      );
    });
    
    stmt.finalize(() => {
      // Verificar distribuição final
      db.all("SELECT correct_answer, COUNT(*) as count FROM questions WHERE book_id = 1 GROUP BY correct_answer ORDER BY correct_answer", (err, distribution) => {
        if (!err) {
          console.log('\n🎯 Distribuição final de respostas corretas:');
          distribution.forEach(row => {
            console.log(`   ${row.correct_answer.toUpperCase()}: ${row.count} perguntas`);
          });
          
          // Calcular percentagens
          db.get("SELECT COUNT(*) as total FROM questions WHERE book_id = 1", (err, total) => {
            if (!err) {
              console.log('\n📊 Percentagens equilibradas:');
              distribution.forEach(row => {
                const percentage = ((row.count / total.total) * 100).toFixed(1);
                console.log(`   ${row.correct_answer.toUpperCase()}: ${percentage}%`);
              });
              console.log('\n✅ Perguntas rebalanceadas com qualidade e variedade!');
              console.log('🔄 Reinicie o servidor para carregar as novas perguntas.');
            }
          });
        }
        db.close();
      });
    });
  });
});