const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to database
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🧠 Generating questions from book knowledge...');

// Question generation templates and knowledge base
const QUESTION_TEMPLATES = {
  main_theme: [
    "What is the central theme of {title}?",
    "According to {author}, what is the primary message of {title}?", 
    "Which concept is most fundamental to {title}?",
    "What is the core argument presented in {title}?"
  ],
  
  author_position: [
    "What is {author}'s position on {topic}?",
    "How does {author} argue for {concept} in {title}?",
    "According to {author}, what causes {problem}?",
    "What solution does {author} propose for {issue}?"
  ],
  
  comparison: [
    "How does {title} differ from traditional views on {topic}?",
    "What distinguishes {author}'s approach from other {field} thinkers?",
    "Which aspect makes {title} unique in {genre} literature?",
    "How does {concept1} relate to {concept2} in {title}?"
  ],
  
  application: [
    "How would {author} respond to {scenario}?",
    "What would {title}'s principles suggest about {situation}?",
    "According to {title}, what would be the best approach to {problem}?",
    "How does {concept} from {title} apply to {context}?"
  ]
};

// Book-specific knowledge base
const BOOK_KNOWLEDGE = {
  'atomic_habits_clear': {
    author: 'James Clear',
    title: 'Atomic Habits',
    topics: ['habit formation', 'behavior change', 'continuous improvement'],
    key_concepts: ['1% better', 'habit stacking', 'environment design', 'identity change'],
    questions: [
      {
        question: "What is the core principle behind 'atomic habits' according to James Clear?",
        option_a: "Making dramatic changes quickly",
        option_b: "Small improvements compound over time to create remarkable results", 
        option_c: "Focusing only on big goals",
        option_d: "Eliminating all bad habits immediately",
        correct_answer: "b",
        context: "Clear argues that tiny changes (1% improvements) compound over time to produce significant results, like compound interest for personal development.",
        reference: "Chapter 1 - The Surprising Power of Atomic Habits"
      },
      {
        question: "What are the four laws of behavior change in Atomic Habits?",
        option_a: "Make it obvious, attractive, easy, and satisfying",
        option_b: "Set goals, track progress, stay motivated, celebrate wins",
        option_c: "Plan, execute, measure, improve", 
        option_d: "Think, act, reflect, repeat",
        correct_answer: "a",
        context: "Clear's four laws create a framework for building good habits: cue (obvious), craving (attractive), response (easy), and reward (satisfying).",
        reference: "Chapter 3 - The Four Laws of Behavior Change"
      },
      {
        question: "According to Clear, what is more important than setting goals?",
        option_a: "Having enough willpower",
        option_b: "Creating good systems and processes",
        option_c: "Finding the right motivation",
        option_d: "Working harder",
        correct_answer: "b", 
        context: "Clear argues that systems are more important than goals - good systems lead to good results regardless of specific goal achievement.",
        reference: "Chapter 1 - Goals vs Systems"
      },
      {
        question: "What does Clear mean by 'habit stacking'?",
        option_a: "Doing multiple habits at the same time",
        option_b: "Building habits on top of each other in sequence",
        option_c: "Linking a new habit to an established habit as a cue",
        option_d: "Creating a ranking of habits by importance",
        correct_answer: "c",
        context: "Habit stacking uses an existing habit as the cue for a new habit: 'After I [current habit], I will [new habit]'.",
        reference: "Chapter 5 - The Best Way to Start a New Habit"
      }
    ]
  },

  'principles_dalio': {
    author: 'Ray Dalio',
    title: 'Principles',
    topics: ['decision-making', 'radical transparency', 'principled thinking'],
    key_concepts: ['principles-based thinking', 'believability-weighted decision making', 'ego barrier', 'meaningful work'],
    questions: [
      {
        question: "What does Ray Dalio mean by 'radical transparency'?",
        option_a: "Sharing all company financial information publicly",
        option_b: "Complete openness in communication, even about difficult topics",
        option_c: "Making all business decisions democratically",
        option_d: "Eliminating all privacy in the workplace",
        correct_answer: "b",
        context: "Radical transparency means being completely open about thoughts, concerns, and feedback, even when it's uncomfortable, to achieve better outcomes.",
        reference: "Part II - Work Principles"
      },
      {
        question: "According to Dalio, what is the biggest barrier to good decision-making?",
        option_a: "Lack of information",
        option_b: "Time constraints", 
        option_c: "The ego barrier - our need to be right",
        option_d: "Insufficient resources",
        correct_answer: "c",
        context: "Dalio identifies the ego barrier as the main obstacle - our psychological need to be right prevents us from seeing reality clearly and learning from mistakes.",
        reference: "Chapter 4 - Understanding Your Barriers"
      }
    ]
  },

  'sapiens_harari': {
    author: 'Yuval Noah Harari',
    title: 'Sapiens',
    topics: ['human evolution', 'cognitive revolution', 'agricultural revolution', 'myths and cooperation'],
    key_concepts: ['shared myths', 'cognitive revolution', 'imagined realities', 'agricultural trap'],
    questions: [
      {
        question: "According to Harari, what was the key factor that allowed Sapiens to dominate other human species?",
        option_a: "Superior physical strength",
        option_b: "Better tools and technology",
        option_c: "The ability to cooperate in large numbers through shared myths",
        option_d: "More aggressive behavior",
        correct_answer: "c",
        context: "Harari argues that the Cognitive Revolution gave Sapiens the unique ability to create and believe in shared myths (religions, money, laws), enabling cooperation in groups much larger than 150 individuals.",
        reference: "Chapter 2 - The Tree of Knowledge"
      },
      {
        question: "How does Harari characterize the Agricultural Revolution?",
        option_a: "Humanity's greatest achievement",
        option_b: "A gradual improvement in quality of life",
        option_c: "History's biggest fraud that trapped humans",
        option_d: "An inevitable step in human progress",
        correct_answer: "c",
        context: "Harari controversially argues that agriculture was a 'fraud' because it increased total food production but decreased quality of life for individual humans - more work, less varied diet, increased disease.",
        reference: "Chapter 5 - History's Biggest Fraud"
      }
    ]
  },

  'wealth_of_nations': {
    author: 'Adam Smith',
    title: 'The Wealth of Nations',
    topics: ['division of labor', 'invisible hand', 'market economics', 'self-interest'],
    key_concepts: ['invisible hand', 'division of labor', 'absolute advantage', 'pin factory'],
    questions: [
      {
        question: "What does Adam Smith's 'invisible hand' refer to?",
        option_a: "Government regulation of markets",
        option_b: "The way self-interested actions unintentionally benefit society",
        option_c: "Divine intervention in economics",
        option_d: "Hidden manipulation by wealthy elites",
        correct_answer: "b",
        context: "The invisible hand describes how individuals pursuing their own self-interest in free markets unintentionally promote the good of society as a whole.",
        reference: "Book IV - The Invisible Hand"
      },
      {
        question: "What is Smith's famous example to illustrate the power of division of labor?",
        option_a: "A shoe factory",
        option_b: "A pin factory", 
        option_c: "A textile mill",
        option_d: "A farm",
        correct_answer: "b",
        context: "Smith uses the pin factory example to show how dividing production into specialized steps dramatically increases productivity - from 1 pin per day to thousands.",
        reference: "Chapter 1 - Of the Division of Labour"
      }
    ]
  }
};

// Function to generate questions for a book
function generateQuestionsForBook(bookId, bookData) {
  const questions = bookData.questions || [];
  
  // Add some dynamically generated questions based on templates
  const additionalQuestions = [
    {
      question: `What is the main contribution of ${bookData.title} to ${bookData.topics[0]}?`,
      option_a: "It provides a completely new theory",
      option_b: "It synthesizes existing knowledge with new insights",
      option_c: "It disproves previous theories",
      option_d: "It confirms traditional approaches",
      correct_answer: "b",
      context: `${bookData.title} builds on existing knowledge while providing fresh perspectives and practical applications.`,
      reference: "General Themes"
    },
    {
      question: `Which approach best characterizes ${bookData.author}'s methodology in ${bookData.title}?`,
      option_a: "Pure theoretical analysis",
      option_b: "Empirical research only",
      option_c: "Practical application combined with underlying principles",
      option_d: "Historical narrative without analysis",
      correct_answer: "c", 
      context: `${bookData.author} combines theoretical understanding with practical applications and real-world examples.`,
      reference: "Methodological Approach"
    }
  ];

  return [...questions, ...additionalQuestions];
}

// Function to add questions to database
async function addQuestionsToDatabase(bookId, questions) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(`
      INSERT INTO questions 
      (book_id, question, option_a, option_b, option_c, option_d, correct_answer, context, reference, difficulty)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    let inserted = 0;
    questions.forEach(q => {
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
        2 // Default difficulty
      );
      inserted++;
    });

    stmt.finalize((err) => {
      if (err) {
        reject(err);
      } else {
        resolve(inserted);
      }
    });
  });
}

// Main function to generate questions
async function generateQuestions() {
  console.log('\n🎯 Available books for question generation:');
  
  for (const [bookId, bookData] of Object.entries(BOOK_KNOWLEDGE)) {
    console.log(`   📖 ${bookData.title} - ${bookData.author}`);
  }

  console.log('\n📝 Generating questions...');

  for (const [bookId, bookData] of Object.entries(BOOK_KNOWLEDGE)) {
    try {
      const questions = generateQuestionsForBook(bookId, bookData);
      const inserted = await addQuestionsToDatabase(bookId, questions);
      console.log(`   ✅ ${bookData.title}: ${inserted} questions added`);
    } catch (error) {
      console.log(`   ❌ ${bookData.title}: Error - ${error.message}`);
    }
  }

  // Update question counts
  db.run(`
    UPDATE books SET questions_count = (
      SELECT COUNT(*) FROM questions WHERE questions.book_id = books.id
    )
  `);

  console.log('\n📊 Question generation complete!');
  console.log('\n🎯 To add more books:');
  console.log('   1. Add book knowledge to BOOK_KNOWLEDGE object');
  console.log('   2. Include key concepts, themes, and sample questions');
  console.log('   3. Run this script again');
  console.log('\n📚 Books with questions can now be used for quizzes!');
  
  db.close();
}

// Run the generation
generateQuestions().catch(console.error);