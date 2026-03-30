# 📚 BookQuiz - Reading Comprehension App

A Progressive Web App (PWA) that tests your knowledge of books you've read through intelligent quizzes.

## ✨ Features

- 📱 **Progressive Web App** - Install as native mobile app
- 📚 **Personal Library Import** - Automatically detect books from your collection
- 🎯 **30-Question Quizzes** - Perfect length for engagement
- 🌟 **Gamification** - Earn stars and track progress
- 📊 **Smart Categories** - Economics, Philosophy, Business, History, Psychology, Technology
- 💡 **Contextual Explanations** - Learn from every answer
- 🎮 **Real-time Progress** - Timer, streak counter, and visual feedback
- 🔄 **Always Different** - Random question selection every time
- 📱 **Mobile-First** - Optimized for smartphones and tablets

## 🎯 Currently Supported Books

### Economics 💰
- **Bureaucracy** by Ludwig von Mises
- **Principles For Navigating Big Debt Crises** by Ray Dalio

### Philosophy 🤔  
- **The Prince** by Niccolò Machiavelli
- **Meditations** by Marcus Aurelius

### Business 📊
- **Atomic Habits** by James Clear
- **Good to Great** by Jim Collins

*Total: 180 curated questions across 6 books*

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/book-quiz-app.git
cd book-quiz-app

# Install dependencies
npm install

# Start the development server
npm start
```

The app will be available at `http://localhost:4000`

### Mobile Installation (PWA)

1. Open the app in Chrome on your mobile device
2. Tap the menu (⋮) → "Add to Home Screen"
3. Launch from your home screen like a native app

## 📱 Screenshots

*Coming soon - the app is designed mobile-first with a clean, modern interface*

## 🏗️ Architecture

### Backend
- **Node.js** with Express
- **SQLite** database for questions, users, and progress
- **Session-based** user management
- **RESTful API** design

### Frontend  
- **Vanilla JavaScript** for lightweight performance
- **Progressive Web App** with service worker
- **Responsive CSS** with glassmorphism design
- **Local Storage** for session persistence

### Database Schema
- `users` - Session and preference management
- `books` - Book metadata and question counts
- `questions` - Quiz questions with contextual explanations
- `user_books_read` - Reading status tracking
- `quiz_attempts` - Performance analytics

## 🔧 Adding New Books

1. **Import books** from your library:
```bash
node scripts/import-livros-folder.js
```

2. **Generate questions** for new books:
```bash
node scripts/generate-30-questions-all-books.js
```

3. **Restart the server** to load changes

## 📊 Question Format

Each question includes:
- Multiple choice (A, B, C, D)
- Correct answer with explanation
- Contextual information about the concept
- Reference to book section/chapter
- Difficulty rating (1-5 stars)

## 🎮 Gamification

- **⭐ Stars**: Earn 1 star per 5 consecutive correct answers
- **🏆 Completion**: 90% accuracy required to "pass" a quiz  
- **📈 Progress**: Track improvement over time
- **🔥 Streaks**: Build momentum with consecutive sessions

## 🌐 Deployment

### Development
```bash
PORT=4000 npm start
```

### Production
```bash
NODE_ENV=production PORT=80 npm start
```

### Docker (Optional)
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Adding New Books

We welcome contributions of new books! Please ensure:
- Minimum 30 high-quality questions per book
- Questions test comprehension, not memorization  
- Include contextual explanations for learning
- Follow the existing question format

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for readers who want to test and improve their comprehension
- Inspired by the need for quality over quantity in reading assessment
- Special thanks to the authors whose works are featured

## 📧 Contact

For questions, suggestions, or contributions, please open an issue on GitHub.

---

**Happy Reading! 📖✨**