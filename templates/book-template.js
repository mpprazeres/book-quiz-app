// BOOK TEMPLATE - Copy and modify this for any book
// Just provide the book information and I can generate quality questions

const BOOK_TEMPLATE = {
  // === BASIC INFORMATION ===
  id: 'book_title_author',           // Unique ID: lowercase, underscores
  title: 'Book Title',               // Full book title
  author: 'Author Name',             // Author's name
  category: 'category_id',           // economics, philosophy, psychology, business, technology, history
  description: 'Brief description',   // 1-2 sentence summary
  year: 2020,                        // Publication year
  pages: 300,                        // Approximate page count
  difficulty: 3,                     // 1-5 scale (1=easy, 5=very difficult)
  
  // === KEY THEMES (helps generate questions) ===
  key_themes: [
    'Main theme 1',
    'Important concept 2', 
    'Key idea 3',
    'Central argument 4'
  ],
  
  // === QUESTIONS (based on your knowledge, summaries, reviews) ===
  questions: [
    {
      question: "Question text here?",
      option_a: "Wrong option A",
      option_b: "Correct option B",
      option_c: "Wrong option C", 
      option_d: "Wrong option D",
      correct_answer: "b",                    // a, b, c, or d
      context: "Explanation of why this is correct and what it means",
      reference: "Chapter/section reference"
    },
    // Add more questions...
  ]
};

// === EXAMPLES OF BOOKS I CAN CREATE QUESTIONS FOR ===

const EXAMPLE_BOOKS = [
  // Popular Business Books
  'Good to Great - Jim Collins',
  'Built to Last - Jim Collins', 
  'The Lean Startup - Eric Ries',
  'Zero to One - Peter Thiel',
  'The Hard Thing About Hard Things - Ben Horowitz',
  'Crossing the Chasm - Geoffrey Moore',
  'The Innovator\'s Dilemma - Clayton Christensen',
  
  // Psychology & Self-Development  
  'Thinking, Fast and Slow - Daniel Kahneman',
  'Predictably Irrational - Dan Ariely',
  'Flow - Mihaly Csikszentmihalyi',
  'Mindset - Carol Dweck',
  'Grit - Angela Duckworth',
  'The Power of Habit - Charles Duhigg',
  'Atomic Habits - James Clear',
  
  // Economics & Philosophy
  'Freakonomics - Steven Levitt',
  'Nudge - Richard Thaler',
  'The Black Swan - Nassim Taleb',
  'Antifragile - Nassim Taleb',
  'A Random Walk Down Wall Street - Burton Malkiel',
  'The Intelligent Investor - Benjamin Graham',
  
  // History & Society
  'Sapiens - Yuval Noah Harari',
  'Homo Deus - Yuval Noah Harari',
  '21 Lessons for the 21st Century - Yuval Noah Harari',
  'Guns, Germs, and Steel - Jared Diamond',
  'The Righteous Mind - Jonathan Haidt',
  
  // Technology & Innovation
  'The Lean Startup - Eric Ries',
  'Crossing the Chasm - Geoffrey Moore', 
  'The Tipping Point - Malcolm Gladwell',
  'Outliers - Malcolm Gladwell',
  'Blink - Malcolm Gladwell',
  
  // Classic Literature (can do comprehension questions)
  'To Kill a Mockingbird - Harper Lee',
  '1984 - George Orwell', 
  'Animal Farm - George Orwell',
  'Lord of the Flies - William Golding',
  'The Great Gatsby - F. Scott Fitzgerald',
  
  // Academic/Scholarly Works
  'The Structure of Scientific Revolutions - Thomas Kuhn',
  'A Theory of Justice - John Rawls',
  'The Selfish Gene - Richard Dawkins',
  'On the Origin of Species - Charles Darwin'
];

// === QUESTION GENERATION METHODS ===

const GENERATION_METHODS = {
  1: {
    name: "Knowledge-Based",
    description: "Generate questions from my training knowledge of the book",
    best_for: "Popular, well-known books with established themes"
  },
  
  2: {
    name: "Research-Enhanced", 
    description: "Web search for summaries, analyses, key themes",
    best_for: "Any published book with online presence"
  },
  
  3: {
    name: "Template-Based",
    description: "Use your provided information + question templates",
    best_for: "Any book where you provide key concepts/themes"
  },
  
  4: {
    name: "Summary-Based",
    description: "Create questions from detailed summaries you provide",
    best_for: "Specialized or newer books"
  }
};

// === WHAT YOU NEED TO PROVIDE ===

const MINIMAL_INFO_NEEDED = {
  required: [
    'Book title and author',
    'General category/field', 
    'Brief description of main themes'
  ],
  
  optional_but_helpful: [
    'Key concepts or arguments',
    'Important quotes or principles',
    'Chapter titles or structure',
    'Publication year and context',
    'Target difficulty level'
  ],
  
  advanced: [
    'Specific points you want tested',
    'Particular question types preferred',
    'Learning objectives',
    'Integration with other books'
  ]
};

module.exports = {
  BOOK_TEMPLATE,
  EXAMPLE_BOOKS,
  GENERATION_METHODS,
  MINIMAL_INFO_NEEDED
};