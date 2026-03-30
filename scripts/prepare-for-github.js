const fs = require('fs');
const path = require('path');

console.log('🧹 Preparing project for GitHub publication...\n');

// Remove sensitive files and data
const filesToRemove = [
  'data/quiz.db',
  'data/quiz.sqlite',
  'data/quiz.sqlite3'
];

const foldersToCheck = [
  'data',
  'logs',
  'temp'
];

// Clean sensitive files
filesToRemove.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`✅ Removed: ${file}`);
  }
});

// Clean folders
foldersToCheck.forEach(folder => {
  const folderPath = path.join(__dirname, '..', folder);
  if (fs.existsSync(folderPath)) {
    const files = fs.readdirSync(folderPath);
    files.forEach(file => {
      const filePath = path.join(folderPath, file);
      const stat = fs.statSync(filePath);
      if (stat.isFile() && (file.endsWith('.db') || file.endsWith('.sqlite') || file.endsWith('.log'))) {
        fs.unlinkSync(filePath);
        console.log(`✅ Cleaned: ${folder}/${file}`);
      }
    });
  }
});

// Create sample environment file
const sampleEnv = `# BookQuiz Environment Configuration

# Server Configuration
PORT=4000
NODE_ENV=development

# Database
DB_PATH=./data/quiz.db

# Session Secret (change this in production!)
SESSION_SECRET=your-secret-key-here

# Optional: File upload size limit
MAX_FILE_SIZE=10mb

# Optional: Rate limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
`;

fs.writeFileSync(path.join(__dirname, '..', '.env.example'), sampleEnv);
console.log('✅ Created .env.example');

// Update gitignore to ensure sensitive data is excluded
const additionalGitignore = `

# Personal data
/personal-library/
/user-data/
*.personal.*

# Environment files
.env
.env.local
.env.*.local

# Production builds
dist/
build/
`;

const gitignorePath = path.join(__dirname, '..', '.gitignore');
if (!fs.readFileSync(gitignorePath, 'utf8').includes('# Personal data')) {
  fs.appendFileSync(gitignorePath, additionalGitignore);
  console.log('✅ Updated .gitignore');
}

// Create example data structure
const exampleData = {
  books: [
    {
      id: "example_book",
      title: "Example Book Title",
      author: "Author Name", 
      category: "philosophy",
      description: "Example description of the book content and themes",
      difficulty: 3,
      pages: 200,
      year: 2020,
      questions_count: 30
    }
  ],
  questions: [
    {
      book_id: "example_book",
      question: "What is the main theme of this example book?",
      option_a: "Option A text",
      option_b: "Option B text (correct)",
      option_c: "Option C text", 
      option_d: "Option D text",
      correct_answer: "b",
      context: "Explanation of why option B is correct and what concept it teaches",
      reference: "Chapter 1"
    }
  ]
};

fs.writeFileSync(
  path.join(__dirname, '..', 'data', 'example-data.json'), 
  JSON.stringify(exampleData, null, 2)
);
console.log('✅ Created example data structure');

// Create deployment guide
const deploymentGuide = `# Deployment Guide

## Local Development

\`\`\`bash
npm install
npm start
# App available at http://localhost:4000
\`\`\`

## Environment Variables

Copy \`.env.example\` to \`.env\` and configure:

\`\`\`bash
cp .env.example .env
# Edit .env with your settings
\`\`\`

## Database Setup

The app automatically creates and populates the SQLite database on first run.

For custom book imports:
\`\`\`bash
# Import books from a directory
node scripts/import-livros-folder.js

# Generate questions for books
node scripts/generate-30-questions-all-books.js
\`\`\`

## Production Deployment

### Option 1: Traditional Server

\`\`\`bash
NODE_ENV=production PORT=80 npm start
\`\`\`

### Option 2: Docker

\`\`\`bash
docker build -t book-quiz-app .
docker run -p 4000:4000 book-quiz-app
\`\`\`

### Option 3: Platform Deployment

The app works on any Node.js hosting platform:
- Heroku
- Vercel
- Railway
- DigitalOcean App Platform
- AWS Elastic Beanstalk

## Mobile App (PWA)

Users can install as a mobile app:
1. Open in mobile browser
2. "Add to Home Screen" 
3. Launch like a native app

## Security Considerations

- Change SESSION_SECRET in production
- Use HTTPS in production
- Consider rate limiting for public deployments
- Regular security updates for dependencies

## Performance

- SQLite performs well for personal/small team use
- For high traffic, consider PostgreSQL/MySQL
- Add caching for static assets in production
- Use CDN for global distribution
`;

fs.writeFileSync(path.join(__dirname, '..', 'DEPLOYMENT.md'), deploymentGuide);
console.log('✅ Created deployment guide');

console.log('\n🎉 Project ready for GitHub publication!');
console.log('\nNext steps:');
console.log('1. git init');
console.log('2. git add .');
console.log('3. git commit -m "Initial commit"');
console.log('4. git remote add origin <your-github-repo>');
console.log('5. git push -u origin main');