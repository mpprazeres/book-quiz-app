const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🧠 Gerando perguntas para os livros da biblioteca...');

// Perguntas para livros específicos da biblioteca
const BOOK_QUESTIONS = {
  'the_prince_niccolo': {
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
        question: "O que significa a famosa frase 'os fins justificam os meios' no contexto de O Príncipe?",
        option_a: "Um príncipe pode fazer qualquer coisa",
        option_b: "Ações necessárias para manter o Estado podem ser moralmente questionáveis",
        option_c: "A moral não se aplica aos líderes",
        option_d: "Esta frase não aparece no livro",
        correct_answer: "d",
        context: "Esta frase exata não aparece em O Príncipe, embora reflicta o conceito de que a preservação do Estado pode justificar ações que normalmente seriam condenáveis.",
        reference: "Interpretações Modernas"
      }
    ]
  },

  'thoughts_of_the_emperor_marcus': {
    title: 'Meditations (Marcus Aurelius)',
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
      }
    ]
  },

  'the_hitchhikers_guide_to_douglas': {
    title: "The Hitchhiker's Guide to the Galaxy",
    author: 'Douglas Adams',
    questions: [
      {
        question: "Qual é a resposta para a 'Ultimate Question of Life, the Universe, and Everything'?",
        option_a: "24",
        option_b: "42",
        option_c: "0",
        option_d: "Não há resposta",
        correct_answer: "b",
        context: "O supercomputador Deep Thought calculou que a resposta é 42, mas ninguém sabe qual é realmente a pergunta.",
        reference: "The Answer to Everything"
      },
      {
        question: "O que significa 'Don't Panic' no contexto do livro?",
        option_a: "É o lema da Babel Fish",
        option_b: "São as palavras escritas na capa do Guia do Hitchhiker",
        option_c: "É o nome da nave espacial",
        option_d: "É uma expressão de Arthur Dent",
        correct_answer: "b",
        context: "'Don't Panic' são as palavras tranquilizadoras escritas em letras grandes e amigáveis na capa do Guia do Hitchhiker pela Galáxia.",
        reference: "The Guide"
      }
    ]
  },

  'ray_dalio_changing_autor': {
    title: 'The Changing World Order',
    author: 'Ray Dalio',
    questions: [
      {
        question: "Segundo Dalio, quais são os principais indicadores de declínio de um império?",
        option_a: "Apenas problemas militares",
        option_b: "Dívida excessiva, desigualdade interna e competição externa",
        option_c: "Mudanças climáticas",
        option_d: "Apenas corrupção política",
        correct_answer: "b",
        context: "Dalio identifica padrões históricos: dívida insustentável, divisões internas por desigualdade, e ascensão de poderes rivais como sinais de declínio.",
        reference: "The Big Cycle"
      }
    ]
  }
};

// Gerar perguntas adicionais baseadas na lista de livros
const FAMOUS_BOOKS = {
  'atomic_habits': {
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
      }
    ]
  },
  'principles': {
    title: 'Principles',
    author: 'Ray Dalio', 
    questions: [
      {
        question: "O que significa 'radical transparency' segundo Ray Dalio?",
        option_a: "Partilhar informações financeiras publicamente",
        option_b: "Comunicação completamente aberta, mesmo sobre tópicos difíceis",
        option_c: "Tomar todas as decisões democraticamente",
        option_d: "Eliminar toda a privacidade",
        correct_answer: "b",
        context: "Transparência radical significa ser completamente aberto sobre pensamentos e feedback, mesmo quando desconfortável, para conseguir melhores resultados.",
        reference: "Work Principles"
      }
    ]
  }
};

async function generateQuestions() {
  console.log('\\n📝 Gerando perguntas para livros da biblioteca...');
  
  const allQuestions = { ...BOOK_QUESTIONS, ...FAMOUS_BOOKS };
  
  const stmt = db.prepare(`
    INSERT INTO questions 
    (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  let totalAdded = 0;
  
  for (const [bookId, bookData] of Object.entries(allQuestions)) {
    // Verificar se o livro existe na base de dados (procurar por título/autor)
    const searchTitle = bookData.title.toLowerCase().replace(/[^a-z0-9\s]/g, '');
    
    const book = await new Promise((resolve) => {
      db.get(
        'SELECT id FROM books WHERE LOWER(REPLACE(title, " ", "")) LIKE ? OR id = ?',
        [`%${searchTitle.replace(/\s/g, '')}%`, bookId],
        (err, row) => {
          resolve(row);
        }
      );
    });
    
    if (book) {
      console.log(`   ✅ Gerando para: ${bookData.title}`);
      
      bookData.questions.forEach(q => {
        stmt.run(
          book.id,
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
    } else {
      console.log(`   ⚠️  Livro não encontrado: ${bookData.title}`);
    }
  }
  
  stmt.finalize(() => {
    // Atualizar contagem de perguntas
    db.run(`
      UPDATE books SET questions_count = (
        SELECT COUNT(*) FROM questions WHERE questions.book_id = books.id
      )
    `);
    
    console.log(`\\n✅ ${totalAdded} perguntas geradas!`);
    console.log('\\n📚 Livros com perguntas prontos para quiz!');
    db.close();
  });
}

generateQuestions();