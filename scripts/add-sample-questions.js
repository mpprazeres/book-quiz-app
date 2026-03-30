const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('📝 Adicionando perguntas de exemplo para outros livros...');

// Perguntas de exemplo para outros livros
const sampleQuestions = {
  'thinking_fast_slow': [
    {
      question: "Qual é a principal diferença entre o Sistema 1 e Sistema 2 de pensamento segundo Kahneman?",
      option_a: "Sistema 1 é emocional, Sistema 2 é lógico",
      option_b: "Sistema 1 é rápido e automático, Sistema 2 é lento e deliberativo",
      option_c: "Sistema 1 é consciente, Sistema 2 é inconsciente",
      option_d: "Não há diferença significativa",
      correct_answer: "b",
      context: "Kahneman distingue entre o Sistema 1 (rápido, automático, intuitivo) e o Sistema 2 (lento, deliberativo, que requer esforço mental).",
      reference: "Introdução - Dois Sistemas"
    },
    {
      question: "O que é o 'efeito âncora' descrito por Kahneman?",
      option_a: "Tendência a ancorar decisões em emoções",
      option_b: "Influência do primeiro número apresentado em estimativas subsequentes",
      option_c: "Preferência por opções seguras",
      option_d: "Tendência a confirmar crenças existentes",
      correct_answer: "b",
      context: "O efeito âncora mostra como o primeiro número ou informação que recebemos influencia desproporcionalmente nossas estimativas e julgamentos subsequentes.",
      reference: "Efeitos de Ancoragem"
    }
  ],
  
  'meditations_aurelius': [
    {
      question: "Qual é o conceito central das Meditações de Marco Aurélio?",
      option_a: "A busca pela felicidade material",
      option_b: "Aceitação do que não podemos controlar e foco no que podemos",
      option_c: "Conquista de poder político",
      option_d: "Acumulação de conhecimento",
      correct_answer: "b",
      context: "As Meditações enfatizam a dicotomia do controle estoico: focar apenas no que está sob nosso controle (nossas ações e atitudes) e aceitar o que não está.",
      reference: "Livro II - Dicotomia do Controle"
    },
    {
      question: "Como Marco Aurélio vê a natureza da vida humana?",
      option_a: "Como uma tragédia a ser evitada",
      option_b: "Como uma oportunidade para prazer",
      option_c: "Como um processo natural de mudança e impermanência",
      option_d: "Como uma competição contra outros",
      correct_answer: "c",
      context: "Marco Aurélio enfatiza a impermanência de todas as coisas e a necessidade de aceitar a mudança como parte natural da vida.",
      reference: "Livro IV - Sobre a Impermanência"
    }
  ],
  
  'sapiens_harari': [
    {
      question: "Segundo Harari, qual foi a principal revolução que permitiu aos Sapiens dominar outras espécies?",
      option_a: "Revolução Agrícola",
      option_b: "Revolução Cognitiva - capacidade de cooperar em grandes números",
      option_c: "Revolução Científica", 
      option_d: "Uso de ferramentas",
      correct_answer: "b",
      context: "A Revolução Cognitiva (há cerca de 70.000 anos) permitiu aos Sapiens desenvolver linguagem complexa e cooperar em grandes grupos através de mitos e histórias compartilhadas.",
      reference: "Parte I - A Revolução Cognitiva"
    },
    {
      question: "Como Harari define as 'realidades imaginadas'?",
      option_a: "Sonhos e fantasias individuais",
      option_b: "Conceitos como dinheiro, leis e religiões que existem apenas na imaginação coletiva",
      option_c: "Teorias científicas não comprovadas",
      option_d: "Obras de arte e literatura",
      correct_answer: "b",
      context: "Harari argumenta que grande parte da civilização humana é baseada em 'realidades imaginadas' - conceitos que só existem porque acreditamos coletivamente neles.",
      reference: "Capítulo 2 - A Árvore do Conhecimento"
    }
  ],
  
  'good_to_great': [
    {
      question: "O que caracteriza um líder 'Nível 5' segundo Jim Collins?",
      option_a: "Carisma excepcional e presença forte",
      option_b: "Combinação de vontade férrea com humildade pessoal",
      option_c: "Formação em escolas de elite",
      option_d: "Capacidade de fazer discursos inspiradores",
      correct_answer: "b",
      context: "Líderes Nível 5 combinam uma vontade férrea para o sucesso da empresa com humildade pessoal genuína, focando no sucesso da organização, não em sua própria glória.",
      reference: "Capítulo 2 - Liderança Nível 5"
    },
    {
      question: "O que é o 'Conceito Hedgehog' no framework de Collins?",
      option_a: "Estratégia defensiva contra concorrentes",
      option_b: "Intersecção entre paixão, competência e retorno econômico",
      option_c: "Técnica de marketing agressivo",
      option_d: "Método de redução de custos",
      correct_answer: "b",
      context: "O Conceito Hedgehog é a intersecção simples e clara entre: (1) pelo que você é apaixonado, (2) no que você pode ser o melhor do mundo, e (3) o que dirige seu mecanismo econômico.",
      reference: "Capítulo 5 - O Conceito Hedgehog"
    }
  ]
};

// Inserir perguntas para cada livro
db.serialize(() => {
  const stmt = db.prepare(`
    INSERT INTO questions 
    (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  Object.entries(sampleQuestions).forEach(([bookId, questions]) => {
    console.log(`📚 Adicionando ${questions.length} perguntas para ${bookId}...`);
    
    questions.forEach((q, index) => {
      stmt.run(
        bookId,
        q.question,
        q.option_a,
        q.option_b,
        q.option_c,
        q.option_d,
        q.correct_answer,
        q.context,
        q.reference,
        2 // dificuldade média
      );
    });
  });
  
  stmt.finalize(() => {
    // Atualizar contagem de perguntas
    db.run(`
      UPDATE books SET questions_count = (
        SELECT COUNT(*) FROM questions WHERE questions.book_id = books.id
      )
    `);
    
    // Verificar resultados
    db.all(`
      SELECT b.title, COUNT(q.id) as question_count 
      FROM books b 
      LEFT JOIN questions q ON b.id = q.book_id 
      GROUP BY b.id 
      ORDER BY question_count DESC
    `, (err, rows) => {
      if (!err) {
        console.log('\n📊 Contagem de perguntas por livro:');
        rows.forEach(row => {
          console.log(`   ${row.title}: ${row.question_count} perguntas`);
        });
      }
      console.log('\n✅ Perguntas de exemplo adicionadas!');
      db.close();
    });
  });
});