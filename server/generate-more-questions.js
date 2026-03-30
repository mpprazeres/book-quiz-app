const Database = require('./database');

// Função para gerar mais perguntas sobre Bureaucracy
function generateAdditionalQuestions() {
  const extraQuestions = [
    {
      question: "De acordo com Mises, qual é a principal diferença entre um gestor empresarial e um administrador público?",
      option_a: "O nível de educação",
      option_b: "A responsabilidade pelo lucro e perda",
      option_c: "O salário recebido",
      option_d: "As horas de trabalho",
      correct_answer: "b",
      context: "O gestor empresarial é responsabilizado pelos resultados financeiros através do sistema de lucros e perdas, enquanto o administrador público não tem essa responsabilização direta.",
      reference: "Diferenças fundamentais de gestão"
    },
    {
      question: "Segundo o autor, por que a planificação central é economicamente inviável?",
      option_a: "Falta de computadores",
      option_b: "Corrupção dos planificadores",
      option_c: "Impossibilidade de cálculo econômico racional",
      option_d: "Resistência dos trabalhadores",
      correct_answer: "c",
      context: "A planificação central elimina o mercado livre e os preços reais, tornando impossível o cálculo econômico racional necessário para alocação eficiente de recursos.",
      reference: "Crítica à planificação central"
    },
    {
      question: "Para Mises, qual é o verdadeiro papel do empresário na economia?",
      option_a: "Explorar os trabalhadores",
      option_b: "Coordenar recursos para satisfazer necessidades",
      option_c: "Acumular riqueza",
      option_d: "Competir com outros empresários",
      correct_answer: "b",
      context: "O empresário serve como coordenador de recursos, direcionando-os para usos que melhor satisfaçam as necessidades dos consumidores, baseado nos sinais do mercado.",
      reference: "Função empresarial"
    },
    {
      question: "Segundo Mises, o que acontece quando o Estado assume atividades econômicas?",
      option_a: "Aumenta a eficiência",
      option_b: "Reduz a desigualdade",
      option_c: "Elimina o cálculo econômico",
      option_d: "Melhora a qualidade",
      correct_answer: "c",
      context: "Quando o Estado assume atividades econômicas, elimina a competição e o sistema de preços, destruindo a base do cálculo econômico racional.",
      reference: "Estado e atividade econômica"
    },
    {
      question: "De acordo com o livro, qual é a consequência da burocratização excessiva?",
      option_a: "Maior segurança social",
      option_b: "Perda de iniciativa individual",
      option_c: "Redução da pobreza",
      option_d: "Melhoria dos serviços",
      correct_answer: "b",
      context: "A burocratização excessiva resulta na perda de iniciativa individual, pois as pessoas passam a depender cada vez mais de diretrizes e regulamentações governamentais.",
      reference: "Consequências da burocratização"
    }
    // Podemos adicionar mais perguntas aqui...
  ];

  return extraQuestions;
}

// Função principal para atualizar a base de dados
async function updateDatabase() {
  console.log('🔄 Adicionando mais perguntas...');
  
  const db = new Database();
  const extraQuestions = generateAdditionalQuestions();
  
  // Adicionar as perguntas extra
  const insertStmt = db.db.prepare(`
    INSERT INTO questions 
    (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  extraQuestions.forEach((q, index) => {
    insertStmt.run(
      1, // book_id for Bureaucracy
      q.question,
      q.option_a,
      q.option_b,
      q.option_c,
      q.option_d,
      q.correct_answer,
      q.context,
      q.reference,
      2 // difficulty level
    );
  });
  
  insertStmt.finalize();
  
  // Verificar total de perguntas
  const count = await new Promise((resolve, reject) => {
    db.db.get("SELECT COUNT(*) as count FROM questions WHERE book_id = 1", (err, row) => {
      if (err) reject(err);
      else resolve(row.count);
    });
  });
  
  console.log(`✅ Total de perguntas agora: ${count}`);
  
  db.close();
}

// Executar se chamado diretamente
if (require.main === module) {
  updateDatabase().catch(console.error);
}

module.exports = { generateAdditionalQuestions, updateDatabase };