const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('⚖️ Rebalanceando respostas corretas...');

// Perguntas balanceadas para substituir algumas existentes
const balancedQuestions = [
  // Respostas A
  {
    id: 5,
    question: "Qual destas NÃO é uma característica da gestão burocrática segundo Mises?",
    option_a: "Orientação pelo lucro e perda",
    option_b: "Seguimento de regras e procedimentos",
    option_c: "Ausência de cálculo econômico directo",
    option_d: "Hierarquia administrativa rígida",
    correct_answer: "a",
    context: "A orientação pelo lucro e perda é característica da gestão empresarial, não da burocrática. Esta última caracteriza-se por seguir regras e procedimentos sem essa orientação econômica direta.",
    reference: "Características da Gestão Burocrática"
  },
  {
    id: 10,
    question: "Segundo Mises, qual NÃO é uma função apropriada do Estado numa sociedade livre?",
    option_a: "Gerir empresas produtivas",
    option_b: "Proteger direitos de propriedade",
    option_c: "Fazer cumprir contratos",
    option_d: "Manter ordem pública",
    correct_answer: "a",
    context: "Gerir empresas produtivas não é função apropriada do Estado segundo Mises, pois remove essas atividades da disciplina do mercado. O Estado deve limitar-se às funções essenciais.",
    reference: "Funções Apropriadas do Estado"
  },
  {
    id: 15,
    question: "De acordo com Mises, qual destas afirmações sobre monopólios está INCORRETA?",
    option_a: "Monopólios são sempre prejudiciais e inevitáveis no capitalismo",
    option_b: "Monopólios duradouros geralmente requerem proteção governamental",
    option_c: "Num mercado livre, monopólios só persistem servindo bem os consumidores",
    option_d: "A competição é o melhor remédio contra monopólios abusivos",
    correct_answer: "a",
    context: "Mises não acredita que monopólios são inevitáveis no capitalismo livre. Pelo contrário, argumenta que num mercado verdadeiramente livre, monopólios duradouros são raros e geralmente benéficos.",
    reference: "Monopólios e Mercado Livre"
  },
  {
    id: 20,
    question: "Qual destas NÃO é uma consequência da ausência de propriedade privada segundo Mises?",
    option_a: "Maior eficiência na alocação de recursos",
    option_b: "Impossibilidade de cálculo econômico racional",
    option_c: "Ausência de preços verdadeiros para bens de capital",
    option_d: "Dificuldade em coordenar atividade econômica complexa",
    correct_answer: "a",
    context: "A ausência de propriedade privada resulta em MENOR, não maior eficiência na alocação de recursos, devido à impossibilidade de cálculo econômico racional.",
    reference: "Propriedade Privada e Eficiência"
  },
  {
    id: 25,
    question: "Segundo Mises, qual destas afirmações sobre planificação democrática está ERRADA?",
    option_a: "Resolve os problemas fundamentais do socialismo",
    option_b: "Ainda enfrenta o problema da ausência de preços de mercado",
    option_c: "Não elimina a necessidade de cálculo econômico",
    option_d: "Permanece limitada pela falta de propriedade privada",
    correct_answer: "a",
    context: "Planificação democrática NÃO resolve os problemas fundamentais do socialismo porque ainda não há propriedade privada nem preços verdadeiros para cálculo econômico.",
    reference: "Socialismo Democrático e Cálculo Econômico"
  },
  
  // Respostas C
  {
    id: 30,
    question: "Como Mises caracteriza o papel do empresário numa economia de mercado?",
    option_a: "Explorador que se aproveita dos trabalhadores",
    option_b: "Agente passivo que apenas administra recursos",
    option_c: "Coordenador que antecipa e serve necessidades futuras dos consumidores",
    option_d: "Especulador que manipula preços para lucro próprio",
    correct_answer: "c",
    context: "Para Mises, o empresário desempenha a função vital de antecipar necessidades futuras dos consumidores e coordenar recursos para satisfazê-las, sendo a ligação entre produção e consumo.",
    reference: "A Função Social do Empresário"
  },
  {
    id: 35,
    question: "Qual é a principal função dos preços numa economia de mercado segundo Mises?",
    option_a: "Garantir que todos paguem valores justos",
    option_b: "Permitir ao governo controlar a economia",
    option_c: "Transmitir informação sobre escassez e coordenar decisões econômicas",
    option_d: "Maximizar os lucros dos produtores",
    correct_answer: "c",
    context: "Os preços transmitem informação crucial sobre escassez relativa de recursos e preferências dos consumidores, permitindo coordenação descentralizada de milhões de decisões econômicas.",
    reference: "O Sistema de Preços"
  },
  {
    id: 40,
    question: "De acordo com Mises, qual é a relação entre liberdade econômica e outras liberdades?",
    option_a: "São completamente independentes",
    option_b: "Liberdade econômica prejudica outras liberdades",
    option_c: "Liberdade econômica é a base para outras liberdades políticas e civis",
    option_d: "Liberdades políticas são mais importantes que econômicas",
    correct_answer: "c",
    context: "Mises argumenta que liberdade econômica - incluindo propriedade privada e mercados livres - é a base fundamental sobre a qual outras liberdades podem existir e ser mantidas.",
    reference: "Liberdade e Economia"
  },
  {
    id: 45,
    question: "Como Mises explica a importância da competição para o progresso?",
    option_a: "Competição beneficia apenas os vencedores",
    option_b: "Competição deve ser limitada para proteger os fracos",
    option_c: "Competição força inovação e eficiência que beneficiam toda a sociedade",
    option_d: "Competição é destrutiva e deve ser eliminada",
    correct_answer: "c",
    context: "A competição é o motor que força empresários a inovar constantemente e melhorar a eficiência, resultando em produtos melhores e mais baratos que beneficiam todos os consumidores.",
    reference: "Competição como Motor de Progresso"
  },
  
  // Respostas D
  {
    id: 50,
    question: "Segundo Mises, qual é a melhor forma de lidar com externalidades negativas?",
    option_a: "Regulamentação governamental extensiva",
    option_b: "Impostos pigouvianos",
    option_c: "Ignorar o problema",
    option_d: "Definir claramente direitos de propriedade",
    correct_answer: "d",
    context: "Mises argumenta que muitas externalidades resultam de direitos de propriedade mal definidos, e que o fortalecimento destes direitos é a solução mais eficaz.",
    reference: "Externalidades e Direitos de Propriedade"
  },
  {
    id: 3,
    question: "Como Mises responderia ao argumento de que grandes corporações são quase como planeamento central?",
    option_a: "Concordaria que são problemáticas",
    option_b: "Diria que devem ser nacionalizadas",
    option_c: "Proporia dividi-las em empresas menores",
    option_d: "Argumentaria que operam dentro do sistema de preços e enfrentam competição",
    correct_answer: "d",
    context: "Mesmo grandes corporações operam dentro do sistema de mercado, enfrentam competição, e fazem cálculos baseados em preços de mercado, ao contrário do verdadeiro planeamento central.",
    reference: "Grandes Corporações vs Planeamento Central"
  },
  {
    id: 8,
    question: "Qual é a solução de Mises para o problema das crises econômicas?",
    option_a: "Mais regulamentação bancária",
    option_b: "Políticas fiscais expansionistas",
    option_c: "Planeamento econômico central",
    option_d: "Eliminar a manipulação monetária pelos bancos centrais",
    correct_answer: "d",
    context: "Mises acredita que as crises resultam principalmente da manipulação monetária pelos bancos centrais, e que eliminá-la permitiria um desenvolvimento econômico mais estável.",
    reference: "Teoria Austríaca dos Ciclos Econômicos"
  },
  {
    id: 13,
    question: "De acordo com Mises, como deve ser organizado o sistema educativo?",
    option_a: "Totalmente controlado pelo Estado",
    option_b: "Apenas educação técnica é importante",
    option_c: "Educação não afeta o funcionamento econômico",
    option_d: "Baseado na escolha das famílias e competição entre escolas",
    correct_answer: "d",
    context: "Mises argumenta que educação, como outros serviços, funciona melhor quando as famílias têm escolha e as escolas competem para satisfazer as necessidades dos estudantes.",
    reference: "Educação e Escolha de Mercado"
  },
  {
    id: 18,
    question: "Como Mises vê o papel das cooperativas numa economia de mercado?",
    option_a: "São superiores às empresas capitalistas",
    option_b: "Devem ser impostas obrigatoriamente",
    option_c: "São impossíveis de implementar eficientemente",
    option_d: "Podem funcionar mas enfrentam limitações na mobilização de capital",
    correct_answer: "d",
    context: "Mises reconhece que cooperativas podem funcionar em certas circunstâncias, mas enfrentam dificuldades específicas na mobilização de capital e tomada de decisões rápidas.",
    reference: "Cooperativas e Mobilização de Capital"
  }
];

// Atualizar as perguntas para equilibrar respostas
db.serialize(() => {
  const stmt = db.prepare(`
    UPDATE questions SET 
    question = ?, option_a = ?, option_b = ?, option_c = ?, option_d = ?, 
    correct_answer = ?, context = ?, reference = ?
    WHERE id = ? AND book_id = 1
  `);
  
  balancedQuestions.forEach(q => {
    stmt.run(
      q.question,
      q.option_a,
      q.option_b,
      q.option_c,
      q.option_d,
      q.correct_answer,
      q.context,
      q.reference,
      q.id
    );
  });
  
  stmt.finalize(() => {
    // Verificar nova distribuição
    db.all("SELECT correct_answer, COUNT(*) as count FROM questions WHERE book_id = 1 GROUP BY correct_answer ORDER BY correct_answer", (err, distribution) => {
      if (!err) {
        console.log('📊 Nova distribuição de respostas corretas:');
        distribution.forEach(row => {
          console.log(`   ${row.correct_answer.toUpperCase()}: ${row.count} perguntas`);
        });
        
        // Calcular percentagens
        db.get("SELECT COUNT(*) as total FROM questions WHERE book_id = 1", (err, total) => {
          if (!err) {
            console.log('\n📈 Percentagens:');
            distribution.forEach(row => {
              const percentage = ((row.count / total.total) * 100).toFixed(1);
              console.log(`   ${row.correct_answer.toUpperCase()}: ${percentage}%`);
            });
            console.log('\n✅ Respostas rebalanceadas para maior variedade!');
          }
        });
      }
      db.close();
    });
  });
});