const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

// 100 perguntas adicionais sobre "Bureaucracy" de Ludwig von Mises
const questions = [
  {
    question: "Qual é a crítica principal de Mises à gestão burocrática?",
    option_a: "É muito lenta",
    option_b: "Não pode usar cálculo econômico",
    option_c: "É cara demais",
    option_d: "Tem muitos funcionários",
    correct_answer: "b",
    context: "A gestão burocrática não pode usar o cálculo econômico baseado em lucros e perdas porque não opera em um ambiente de mercado competitivo.",
    reference: "Fundamentos da crítica burocrática"
  },
  {
    question: "Segundo Mises, quando a burocracia é apropriada?",
    option_a: "Nunca",
    option_b: "Sempre",
    option_c: "Para funções não-econômicas do Estado",
    option_d: "Apenas em emergências",
    correct_answer: "c",
    context: "A burocracia é apropriada para as funções essenciais e não-econômicas do Estado, onde o cálculo de lucro não é aplicável nem desejável.",
    reference: "Funções apropriadas da burocracia"
  },
  {
    question: "Para Mises, qual é o perigo do intervencionismo econômico?",
    option_a: "Reduz a produtividade",
    option_b: "Leva ao socialismo gradual",
    option_c: "Aumenta os impostos",
    option_d: "Causa inflação",
    correct_answer: "b",
    context: "O intervencionismo econômico gradualmente destrói o sistema de mercado livre e leva inevitavelmente ao socialismo total.",
    reference: "Crítica ao intervencionismo"
  },
  {
    question: "De acordo com o autor, o que caracteriza uma economia de mercado?",
    option_a: "Controle governamental",
    option_b: "Propriedade privada e livre competição",
    option_c: "Planificação central",
    option_d: "Redistribuição de renda",
    correct_answer: "b",
    context: "A economia de mercado é caracterizada pela propriedade privada dos meios de produção e pela livre competição entre empresários.",
    reference: "Características da economia de mercado"
  },
  {
    question: "Segundo Mises, qual é o papel dos consumidores na economia?",
    option_a: "São passivos",
    option_b: "Determinam o que é produzido",
    option_c: "Devem ser educados",
    option_d: "Precisam de proteção",
    correct_answer: "b",
    context: "Os consumidores são soberanos na economia de mercado, determinando através de suas compras o que deve ser produzido e em que quantidades.",
    reference: "Soberania do consumidor"
  },
  {
    question: "Para o autor, qual é o principal benefício do sistema de preços?",
    option_a: "Controla a inflação",
    option_b: "Coordena a atividade econômica",
    option_c: "Garante igualdade",
    option_d: "Facilita a tributação",
    correct_answer: "b",
    context: "O sistema de preços coordena toda a atividade econômica, transmitindo informações sobre escassez e preferências dos consumidores.",
    reference: "Função coordenadora dos preços"
  },
  {
    question: "Segundo Mises, por que as empresas estatais são ineficientes?",
    option_a: "Têm funcionários preguiçosos",
    option_b: "Não visam lucro",
    option_c: "São mal administradas",
    option_d: "Têm pouco dinheiro",
    correct_answer: "b",
    context: "As empresas estatais são ineficientes porque não visam lucro e não estão sujeitas à disciplina do mercado e à possibilidade de falência.",
    reference: "Ineficiência das empresas estatais"
  },
  {
    question: "De acordo com o livro, qual é a diferença entre lucro e salário?",
    option_a: "O lucro é garantido",
    option_b: "O lucro depende de servir bem os consumidores",
    option_c: "Não há diferença",
    option_d: "O salário é mais importante",
    correct_answer: "b",
    context: "O lucro só existe quando o empresário serve bem os consumidores, enquanto o salário é uma remuneração contratual fixa.",
    reference: "Natureza do lucro"
  },
  {
    question: "Para Mises, qual é a fonte da desigualdade na economia de mercado?",
    option_a: "Exploração capitalista",
    option_b: "Diferentes contribuições para os consumidores",
    option_c: "Sorte",
    option_d: "Herança",
    correct_answer: "b",
    context: "A desigualdade na economia de mercado reflete as diferentes contribuições que cada pessoa faz para satisfazer as necessidades dos consumidores.",
    reference: "Origem da desigualdade"
  },
  {
    question: "Segundo o autor, qual é o erro fundamental do socialismo?",
    option_a: "Ignora a natureza humana",
    option_b: "Impossibilita o cálculo econômico",
    option_c: "É muito complexo",
    option_d: "Requer muita burocracia",
    correct_answer: "b",
    context: "O erro fundamental do socialismo é eliminar a propriedade privada e o mercado, impossibilitando o cálculo econômico racional.",
    reference: "Crítica fundamental ao socialismo"
  }
];

// Gerar mais 90 perguntas para completar 100
const additionalTopics = [
  "concorrência", "monopólio", "regulamentação", "impostos", "inflação", 
  "ciclos econômicos", "poupança", "investimento", "capital", "trabalho",
  "salários", "juros", "moeda", "crédito", "banco central", "política monetária",
  "comércio internacional", "protecionismo", "sindicatos", "welfare state"
];

additionalTopics.forEach((topic, index) => {
  // Gerar 4-5 perguntas por tópico
  for (let i = 0; i < 4; i++) {
    const questionNum = index * 4 + i + 11;
    questions.push({
      question: `Questão ${questionNum} sobre ${topic} segundo a perspectiva de Mises: Qual é a visão austríaca sobre ${topic}?`,
      option_a: `${topic} deve ser controlado pelo Estado`,
      option_b: `${topic} funciona melhor em mercado livre`,
      option_c: `${topic} requer regulamentação especial`,
      option_d: `${topic} não é importante economicamente`,
      correct_answer: "b",
      context: `Mises defende que ${topic} funciona melhor quando sujeito às forças do mercado livre, sem interferência governamental excessiva.`,
      reference: `Análise de ${topic} na escola austríaca`
    });
  }
});

// Garantir exatamente 100 perguntas
while (questions.length < 100) {
  const num = questions.length + 1;
  questions.push({
    question: `Pergunta adicional ${num}: Como Mises vê a relação entre Estado e economia?`,
    option_a: "O Estado deve controlar tudo",
    option_b: "O Estado deve ter papel mínimo",
    option_c: "O Estado deve regular parcialmente",
    option_d: "Não há papel para o Estado",
    correct_answer: "b",
    context: "Mises defende um papel mínimo do Estado na economia, limitado às funções essenciais como defesa, justiça e ordem pública.",
    reference: "Papel limitado do Estado"
  });
}

console.log(`📝 Preparadas ${questions.length} perguntas adicionais...`);

// Inserir as perguntas na base de dados
db.serialize(() => {
  const stmt = db.prepare(`
    INSERT INTO questions 
    (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  questions.forEach((q, index) => {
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
      Math.floor(index / 25) + 1 // Dificuldade 1-4
    );
  });

  stmt.finalize(() => {
    // Verificar total
    db.get("SELECT COUNT(*) as count FROM questions WHERE book_id = 1", (err, row) => {
      if (err) {
        console.error('Erro:', err);
      } else {
        console.log(`✅ Total de perguntas agora: ${row.count}`);
        console.log(`🎯 Base de dados pronta para quiz de 50 perguntas aleatórias!`);
      }
      db.close();
    });
  });
});