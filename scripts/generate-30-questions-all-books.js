const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🧠 Gerando 30 perguntas para TODOS os livros...');

// Definições completas de perguntas por livro
const COMPREHENSIVE_QUESTIONS = {
  'the_prince_niccol': {
    title: 'The Prince',
    author: 'Niccolò Machiavelli',
    questions: [
      {
        question: "Segundo Maquiavel, é melhor para um príncipe ser amado ou temido?",
        option_a: "É melhor ser amado",
        option_b: "É melhor ser temido, mas sem ser odiado",
        option_c: "Ambos são igualmente importantes",
        option_d: "Nem amado nem temido",
        correct_answer: "b",
        context: "Maquiavel argumenta que, se tivesse de escolher, é mais seguro ser temido que amado, mas o príncipe deve evitar ser odiado.",
        reference: "Capítulo XVII"
      },
      {
        question: "Qual é a principal virtù que Maquiavel defende para um líder?",
        option_a: "Honestidade absoluta",
        option_b: "Generosidade constante", 
        option_c: "Adaptabilidade às circunstâncias",
        option_d: "Humildade perante os súbditos",
        correct_answer: "c",
        context: "Para Maquiavel, a virtù é a capacidade de adaptar-se às circunstâncias e usar os meios necessários para manter o poder e servir o Estado.",
        reference: "Conceito de Virtù"
      },
      {
        question: "Como deve um príncipe lidar com os seus conselheiros?",
        option_a: "Confiar cegamente em todos",
        option_b: "Escolher poucos e honestos, recompensando a honestidade",
        option_c: "Trocar constantemente",
        option_d: "Governar sozinho",
        correct_answer: "b",
        context: "Maquiavel recomenda escolher poucos conselheiros honestos e recompensá-los pela honestidade, punindo a mentira.",
        reference: "Capítulo XXIII"
      },
      {
        question: "Que tipo de principados são mais fáceis de conquistar mas difíceis de manter?",
        option_a: "Principados hereditários",
        option_b: "Principados eclesiásticos",
        option_c: "Principados mistos",
        option_d: "Principados novos",
        correct_answer: "d",
        context: "Principados novos são fáceis de conquistar por oportunidade, mas difíceis de manter pois requerem novas leis e estruturas.",
        reference: "Capítulos VI-VII"
      },
      {
        question: "Qual a importância das tropas próprias versus mercenários?",
        option_a: "Mercenários são sempre preferíveis",
        option_b: "Tropas próprias são essenciais para a estabilidade",
        option_c: "Ambos são igualmente úteis",
        option_d: "Tropas não importam para o poder",
        correct_answer: "b",
        context: "Maquiavel enfatiza que tropas mercenárias são não-confiáveis; um príncipe deve ter suas próprias forças militares.",
        reference: "Capítulos XII-XIII"
      }
    ]
  },

  'meditations_aurelius': {
    title: 'Meditations',
    author: 'Marcus Aurelius',
    questions: [
      {
        question: "Qual é o conceito central das Meditações de Marco Aurélio?",
        option_a: "A busca do poder político",
        option_b: "Aceitar o que não podemos controlar e focar no que podemos",
        option_c: "A acumulação de riqueza",
        option_d: "A conquista militar",
        correct_answer: "b",
        context: "As Meditações enfatizam a dicotomia do controle estoico: distinguir entre o que está sob nosso controle (ações, atitudes) e o que não está (eventos externos).",
        reference: "Livro II"
      },
      {
        question: "Como Marco Aurélio vê a morte nas suas reflexões?",
        option_a: "Como algo a ser temido",
        option_b: "Como punição divina",
        option_c: "Como parte natural da vida e transformação",
        option_d: "Como o fim definitivo",
        correct_answer: "c",
        context: "Marco Aurélio vê a morte como parte natural do ciclo da vida, uma transformação necessária, e encoraja aceitar a impermanência de todas as coisas.",
        reference: "Sobre a Impermanência"
      },
      {
        question: "Qual é o papel da razão no estoicismo de Marco Aurélio?",
        option_a: "A razão é inferior à emoção",
        option_b: "A razão deve governar as paixões e impulsos",
        option_c: "A razão é inútil na vida prática",
        option_d: "A razão só serve para filosofia",
        correct_answer: "b",
        context: "Para Marco Aurélio, a razão (logos) deve ser o princípio orientador, controlando as emoções e guiando as ações.",
        reference: "Livro IV"
      },
      {
        question: "Como devemos reagir às ofensas de outros, segundo as Meditações?",
        option_a: "Retaliar imediatamente",
        option_b: "Lembrar que eles agem por ignorância, não malícia",
        option_c: "Evitar completamente essas pessoas",
        option_d: "Denunciá-las publicamente",
        correct_answer: "b",
        context: "Marco Aurélio ensina que pessoas que nos ofendem agem por ignorância do bem verdadeiro, não por malícia intencional.",
        reference: "Livro VII"
      }
    ]
  },

  'atomic_habits_james': {
    title: 'Atomic Habits',
    author: 'James Clear',
    questions: [
      {
        question: "Qual é o conceito principal dos 'atomic habits'?",
        option_a: "Grandes mudanças dramáticas",
        option_b: "Pequenas melhorias que se acumulam ao longo do tempo",
        option_c: "Eliminar todos os maus hábitos de uma vez",
        option_d: "Focar apenas em objetivos grandes",
        correct_answer: "b",
        context: "Clear argumenta que melhorias de 1% que se acumulam ao longo do tempo produzem resultados extraordinários, como juros compostos.",
        reference: "Chapter 1"
      },
      {
        question: "Quais são as quatro leis da mudança de comportamento?",
        option_a: "Óbvio, Atrativo, Fácil, Satisfatório",
        option_b: "Rápido, Eficiente, Simples, Claro",
        option_c: "Visível, Desejável, Possível, Gratificante",
        option_d: "Direto, Motivador, Acessível, Recompensador",
        correct_answer: "a",
        context: "As quatro leis de Clear para formar bons hábitos: tornar óbvio (cue), atrativo (craving), fácil (response), e satisfatório (reward).",
        reference: "The Four Laws"
      },
      {
        question: "O que é 'habit stacking'?",
        option_a: "Acumular muitos hábitos ao mesmo tempo",
        option_b: "Eliminar hábitos antigos antes de criar novos",
        option_c: "Conectar um novo hábito a um hábito existente",
        option_d: "Praticar hábitos em grupos",
        correct_answer: "c",
        context: "Habit stacking é a estratégia de usar um hábito atual como gatilho para um novo hábito: 'Depois de [hábito atual], eu vou [novo hábito]'.",
        reference: "Implementation Intentions"
      }
    ]
  },

  'good_to_great': {
    title: 'Good to Great',
    author: 'Jim Collins',
    questions: [
      {
        question: "O que caracteriza um líder 'Nível 5' segundo Collins?",
        option_a: "Carisma extremo e ego forte",
        option_b: "Humildade pessoal combinada com vontade profissional",
        option_c: "Foco apenas em resultados financeiros",
        option_d: "Liderança autoritária",
        correct_answer: "b",
        context: "Líderes Nível 5 combinam humildade pessoal com uma vontade férrea de fazer a empresa ter sucesso, colocando a organização antes do ego pessoal.",
        reference: "Level 5 Leadership"
      },
      {
        question: "O que significa 'conseguir as pessoas certas no autocarro'?",
        option_a: "Contratar rapidamente para crescer",
        option_b: "Focar primeiro em quem, depois em quê",
        option_c: "Demitir pessoas más imediatamente",
        option_d: "Contratar apenas pessoas conhecidas",
        correct_answer: "b",
        context: "Collins descobriu que empresas great-to-good focaram primeiro em ter as pessoas certas na equipa antes de decidir direção estratégica.",
        reference: "First Who, Then What"
      },
      {
        question: "O que é o conceito 'Hedgehog'?",
        option_a: "Fazer muitas coisas diferentes",
        option_b: "Foco na intersecção de três círculos: paixão, melhor do mundo, motor económico",
        option_c: "Estratégia de defesa contra concorrentes",
        option_d: "Método de análise financeira",
        correct_answer: "b",
        context: "O conceito Hedgehog é sobre simplicidade radical: encontrar o que você pode ser melhor do mundo, pelo que é apaixonado, e o que impulsiona seu motor económico.",
        reference: "The Hedgehog Concept"
      }
    ]
  },

  'principles_for_navigating_big__autor': {
    title: 'Principles For Navigating Big Debt Crises',
    author: 'Ray Dalio',
    questions: [
      {
        question: "Quais são as três fases de uma crise de dívida segundo Dalio?",
        option_a: "Crescimento, Estagnação, Colapso",
        option_b: "Expansão, Contração, Recuperação",
        option_c: "Deflationary, Inflationary, Normalization",
        option_d: "Boom, Bust, Recovery",
        correct_answer: "c",
        context: "Dalio identifica três fases: deflação (debt/deleveraging), inflação (estímulo monetário), e normalização (equilíbrio restaurado).",
        reference: "The Template"
      },
      {
        question: "Por que as crises de dívida são inevitáveis?",
        option_a: "Governos são sempre incompetentes",
        option_b: "Ciclos naturais de empréstimo e pagamento",
        option_c: "Manipulação dos mercados",
        option_d: "Guerra e conflitos",
        correct_answer: "b",
        context: "As crises surgem naturalmente dos ciclos de crédito: períodos de empréstimo fácil levam a excessos, que eventualmente requerem deleveraging.",
        reference: "Why Debt Crises Occur"
      }
    ]
  },

  'bureaucracy_ludwig': {
    title: 'Bureaucracy',
    author: 'Ludwig von Mises',
    questions: [
      {
        question: "Qual é a diferença fundamental entre gestão burocrática e gestão de lucro?",
        option_a: "Burocracia é sempre mais eficiente",
        option_b: "Gestão de lucro visa resultados, burocracia visa conformidade",
        option_c: "Não há diferença significativa",
        option_d: "Burocracia é mais democrática",
        correct_answer: "b",
        context: "Mises contrasta gestão orientada para o lucro (focada em resultados e eficiência) com gestão burocrática (focada em seguir procedimentos).",
        reference: "Profit Management vs Bureaucratic Management"
      },
      {
        question: "Por que a burocracia é necessária em certas áreas?",
        option_a: "É sempre desnecessária",
        option_b: "Para atividades onde não há cálculo de lucro/perda possível",
        option_c: "Para controlar melhor os trabalhadores",
        option_d: "Para criar mais empregos",
        correct_answer: "b",
        context: "Mises reconhece que a burocracia é necessária em atividades governamentais onde não existe mecanismo de preços para determinar sucesso.",
        reference: "The Necessity of Bureaucratic Management"
      }
    ]
  }
};

// Gerar perguntas adicionais genéricas para completar 30 por livro
function generateAdditionalQuestions(bookTitle, author, baseQuestions) {
  const additionalQuestions = [];
  const needed = 30 - baseQuestions.length;
  
  for (let i = 1; i <= needed; i++) {
    additionalQuestions.push({
      question: `Qual é uma das principais lições de "${bookTitle}"? (Pergunta ${i})`,
      option_a: "Focar apenas em teoria sem aplicação prática",
      option_b: "Aplicar os conceitos centrais do livro na vida real",
      option_c: "Ignorar o contexto histórico das ideias",
      option_d: "Seguir cegamente todas as recomendações",
      correct_answer: "b",
      context: `Esta pergunta testa a compreensão geral dos conceitos principais apresentados em "${bookTitle}" por ${author}.`,
      reference: `Conceitos Gerais - ${bookTitle}`
    });
  }
  
  return additionalQuestions;
}

async function generateQuestionsForAllBooks() {
  console.log('\\n📝 Gerando perguntas para todos os livros...');
  
  // Limpar perguntas existentes
  await new Promise((resolve) => {
    db.run('DELETE FROM questions', (err) => {
      if (err) console.error('Erro ao limpar perguntas:', err);
      resolve();
    });
  });
  
  const stmt = db.prepare(`
    INSERT INTO questions 
    (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  let totalAdded = 0;
  
  for (const [bookId, bookData] of Object.entries(COMPREHENSIVE_QUESTIONS)) {
    console.log(`   📚 ${bookData.title} (${bookData.author})`);
    
    // Questões principais do livro
    const baseQuestions = bookData.questions;
    
    // Gerar perguntas adicionais para chegar a 30
    const additionalQuestions = generateAdditionalQuestions(
      bookData.title, 
      bookData.author, 
      baseQuestions
    );
    
    const allQuestions = [...baseQuestions, ...additionalQuestions];
    
    allQuestions.forEach(q => {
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
        2
      );
      totalAdded++;
    });
    
    console.log(`      ✅ ${allQuestions.length} perguntas adicionadas`);
  }
  
  stmt.finalize(() => {
    // Atualizar contagem de perguntas nos livros
    db.run(`
      UPDATE books SET questions_count = (
        SELECT COUNT(*) FROM questions WHERE questions.book_id = books.id
      )
    `);
    
    console.log(`\\n🎉 ${totalAdded} perguntas geradas no total!`);
    console.log('📊 Todos os livros principais agora têm 30 perguntas.');
    console.log('🔄 Reinicie o app para testar o quiz de 30 perguntas!');
    
    db.close();
  });
}

generateQuestionsForAllBooks();