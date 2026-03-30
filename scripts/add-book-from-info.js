const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to database
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('📚 Adding book and generating questions from information...');

// TEMPLATE: Fill this out for any book
const NEW_BOOK = {
  // Basic book information
  id: 'thinking_fast_slow_kahneman',
  title: 'Thinking, Fast and Slow',
  author: 'Daniel Kahneman',
  category: 'psychology',
  description: 'Explores the two systems of thinking that drive our decisions and judgments.',
  year: 2011,
  pages: 499,
  difficulty: 3,
  
  // Key themes and concepts (used to generate questions)
  key_themes: [
    'System 1 vs System 2 thinking',
    'Cognitive biases',
    'Prospect theory', 
    'Anchoring effect',
    'Availability heuristic',
    'Loss aversion'
  ],
  
  // Pre-written questions (can be based on summaries, reviews, etc.)
  questions: [
    {
      question: "What is the main difference between System 1 and System 2 thinking according to Kahneman?",
      option_a: "System 1 is logical, System 2 is emotional",
      option_b: "System 1 is fast and automatic, System 2 is slow and deliberate", 
      option_c: "System 1 is conscious, System 2 is unconscious",
      option_d: "There is no significant difference",
      correct_answer: "b",
      context: "Kahneman describes System 1 as fast, automatic, intuitive thinking, while System 2 is slow, deliberate, analytical thinking that requires mental effort.",
      reference: "Introduction - Two Systems"
    },
    {
      question: "What is 'anchoring' in Kahneman's framework?",
      option_a: "The tendency to stick to first impressions",
      option_b: "Being influenced by the first number or information presented",
      option_c: "The bias toward confirming existing beliefs", 
      option_d: "The tendency to avoid making decisions",
      correct_answer: "b",
      context: "Anchoring occurs when people rely too heavily on the first piece of information encountered (the 'anchor') when making decisions or estimates.",
      reference: "Chapter 11 - Anchors"
    },
    {
      question: "According to prospect theory, how do people typically view losses versus gains?",
      option_a: "Losses and gains are valued equally",
      option_b: "Gains are felt more strongly than losses",
      option_c: "Losses are felt about twice as strongly as equivalent gains",
      option_d: "People ignore small losses and gains",
      correct_answer: "c", 
      context: "Prospect theory shows that people are loss averse - the pain of losing is psychologically twice as powerful as the pleasure of gaining the same amount.",
      reference: "Chapter 26 - Prospect Theory"
    },
    {
      question: "What does Kahneman mean by the 'availability heuristic'?",
      option_a: "People make decisions based on available options",
      option_b: "Judging probability by how easily examples come to mind",
      option_c: "Only using information that is readily available",
      option_d: "Making decisions when resources are available",
      correct_answer: "b",
      context: "The availability heuristic causes people to overestimate the likelihood of events that are easily recalled, often because they're recent or emotionally charged.",
      reference: "Chapter 13 - Availability"
    },
    {
      question: "What is 'regression to the mean' and why do people struggle with this concept?",
      option_a: "Statistical averages are always more accurate",
      option_b: "Extreme measurements tend to be closer to the average on repeated measurement",
      option_c: "People prefer average outcomes",
      option_d: "Measurements become more extreme over time",
      correct_answer: "b",
      context: "Regression to the mean is a statistical phenomenon where extreme measurements tend to be closer to the average on subsequent measurements, but people often create causal explanations for this natural tendency.",
      reference: "Chapter 17 - Regression to the Mean"
    }
  ],
  
  // Auto-generated question templates (these get filled in automatically)
  auto_questions: [
    {
      template: "main_concept",
      topic: "dual-system thinking",
      difficulty: 2
    },
    {
      template: "practical_application", 
      scenario: "decision making",
      difficulty: 3
    },
    {
      template: "comparison",
      concept1: "cognitive biases",
      concept2: "rational thinking",
      difficulty: 3
    }
  ]
};

// Template-based question generation
const QUESTION_TEMPLATES = {
  main_concept: (book, topic) => ({
    question: `What is ${book.author}'s main insight about ${topic} in ${book.title}?`,
    option_a: "It's completely predictable and logical",
    option_b: "It's influenced by systematic biases and shortcuts", 
    option_c: "It's purely random and unpredictable",
    option_d: "It's the same for all people",
    correct_answer: "b",
    context: `${book.author} demonstrates how ${topic} is systematically influenced by cognitive biases and mental shortcuts.`,
    reference: "Core Concepts"
  }),
  
  practical_application: (book, scenario) => ({
    question: `According to ${book.title}, how can understanding cognitive biases improve ${scenario}?`,
    option_a: "By eliminating all emotional factors",
    option_b: "By being aware of biases and using systematic approaches",
    option_c: "By relying entirely on intuition", 
    option_d: "By avoiding all complex decisions",
    correct_answer: "b",
    context: `${book.author} suggests that awareness of our cognitive limitations allows us to develop better strategies for ${scenario}.`,
    reference: "Practical Applications"
  }),
  
  comparison: (book, concept1, concept2) => ({
    question: `How does ${book.title} contrast ${concept1} with ${concept2}?`,
    option_a: "They are essentially the same thing",
    option_b: "They represent different modes of thinking with distinct characteristics",
    option_c: "One is always superior to the other",
    option_d: "They are only relevant in academic settings", 
    correct_answer: "b",
    context: `${book.author} shows how ${concept1} and ${concept2} represent different approaches to thinking and decision-making.`,
    reference: "Conceptual Framework"
  })
};

async function addBookAndQuestions() {
  try {
    console.log(`\n📖 Adding book: ${NEW_BOOK.title} by ${NEW_BOOK.author}`);
    
    // Add book to database
    await new Promise((resolve, reject) => {
      db.run(`
        INSERT OR REPLACE INTO books 
        (id, category_id, title, author, description, difficulty, pages, year, questions_count)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)
      `, [
        NEW_BOOK.id,
        NEW_BOOK.category,
        NEW_BOOK.title,
        NEW_BOOK.author,
        NEW_BOOK.description,
        NEW_BOOK.difficulty,
        NEW_BOOK.pages,
        NEW_BOOK.year
      ], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    console.log(`✅ Book added to database`);
    
    // Generate all questions
    const allQuestions = [...NEW_BOOK.questions];
    
    // Add auto-generated questions
    NEW_BOOK.auto_questions.forEach(autoQ => {
      if (QUESTION_TEMPLATES[autoQ.template]) {
        const generated = QUESTION_TEMPLATES[autoQ.template](NEW_BOOK, autoQ.topic || autoQ.scenario || autoQ.concept1);
        allQuestions.push(generated);
      }
    });
    
    console.log(`📝 Generated ${allQuestions.length} questions total`);
    
    // Insert questions
    const stmt = db.prepare(`
      INSERT INTO questions 
      (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    allQuestions.forEach(q => {
      stmt.run(
        NEW_BOOK.id,
        q.question,
        q.option_a,
        q.option_b,
        q.option_c,
        q.option_d,
        q.correct_answer,
        q.context,
        q.reference,
        q.difficulty || NEW_BOOK.difficulty
      );
    });

    stmt.finalize(() => {
      // Update question count
      db.run(`
        UPDATE books SET questions_count = (
          SELECT COUNT(*) FROM questions WHERE questions.book_id = books.id
        ) WHERE id = ?
      `, [NEW_BOOK.id]);
      
      console.log(`✅ ${allQuestions.length} questions added successfully!`);
      console.log(`\n🎯 Book "${NEW_BOOK.title}" is now ready for quizzes!`);
      console.log(`\n📚 To add more books:`);
      console.log(`   1. Edit NEW_BOOK object in this script`);
      console.log(`   2. Add questions based on summaries/reviews/knowledge`);
      console.log(`   3. Run the script again`);
      
      db.close();
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
    db.close();
  }
}

// Run the script
addBookAndQuestions();