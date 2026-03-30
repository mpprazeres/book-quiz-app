# Contributing to BookQuiz

Thank you for your interest in contributing to BookQuiz! This document provides guidelines and instructions for contributors.

## 🎯 Ways to Contribute

### 1. Adding New Books
- Add high-quality questions for classic and popular books
- Minimum 30 questions per book
- Focus on comprehension, not memorization
- Include contextual explanations

### 2. Improving Features
- UI/UX enhancements
- Performance optimizations
- New gamification elements
- Mobile experience improvements

### 3. Bug Fixes
- Report issues with detailed reproduction steps
- Fix existing bugs listed in Issues
- Improve error handling

## 📚 Adding a New Book

### Step 1: Book Selection Criteria
- **Classic literature** or widely-read non-fiction
- **Educational value** - teaches valuable concepts
- **Public domain** or fair use for educational purposes
- **Popular demand** - books people actually read

### Step 2: Question Creation Guidelines

#### Quality Standards
- **Comprehension-focused**: Test understanding, not memorization
- **Multiple difficulty levels**: Mix easy, medium, and hard questions
- **Contextual explanations**: Each answer should teach something
- **Variety**: Mix conceptual, application, and analytical questions

#### Question Format
```javascript
{
  question: "Clear, specific question about a key concept",
  option_a: "Incorrect but plausible option",
  option_b: "Correct answer",
  option_c: "Incorrect but plausible option", 
  option_d: "Incorrect but plausible option",
  correct_answer: "b",
  context: "Detailed explanation of why this answer is correct and what it teaches",
  reference: "Chapter/section reference from the book"
}
```

#### Example Question
```javascript
{
  question: "According to Marcus Aurelius, how should we react to external events?",
  option_a: "With immediate emotional responses",
  option_b: "With acceptance and focus on our response",
  option_c: "By trying to control every outcome", 
  option_d: "By avoiding all difficult situations",
  correct_answer: "b",
  context: "Marcus Aurelius teaches that we cannot control external events, only our responses to them. This is a core principle of Stoic philosophy - focusing our energy on what we can actually influence.",
  reference: "Meditations, Book II"
}
```

### Step 3: Implementation

1. **Add book metadata** to `server/database.js`:
```javascript
'book_id': {
  title: 'Book Title',
  author: 'Author Name', 
  category: 'philosophy', // economics, philosophy, business, history, psychology, technology
  description: 'Brief description',
  difficulty: 3, // 1-5 stars
  pages: 200,
  year: 2020
}
```

2. **Create question file** in `scripts/`:
```javascript
// scripts/generate-questions-[book-name].js
const BOOK_QUESTIONS = {
  'book_id': {
    questions: [
      // Your 30+ questions here
    ]
  }
};
```

3. **Test thoroughly**:
```bash
node scripts/generate-questions-[book-name].js
npm start
# Test all questions in the UI
```

## 🔧 Technical Contribution Guidelines

### Code Standards
- **ES6+ JavaScript** - Use modern syntax
- **Comments for complex logic** - Explain the why, not the what
- **Consistent formatting** - Follow existing style
- **Error handling** - Always handle potential failures

### Testing
- Test new features thoroughly on mobile and desktop
- Verify quiz flow works end-to-end
- Check that questions display correctly
- Ensure explanations are helpful and accurate

### Database Changes
- Use proper SQL migrations for schema changes
- Test with sample data
- Ensure backward compatibility when possible

## 🐛 Bug Reports

### Before Submitting
- Check if the issue already exists
- Try to reproduce consistently  
- Test on different devices/browsers

### Bug Report Template
```
**Describe the bug**
Clear description of what happened

**To Reproduce**  
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should have happened

**Screenshots**
If applicable

**Device info:**
- OS: [e.g. Android 12]
- Browser: [e.g. Chrome 95]
- App version: [e.g. 1.0.0]
```

## 🚀 Feature Requests

We welcome ideas for new features! Please include:
- **Use case**: Who would benefit and how?
- **Implementation ideas**: Technical approach if you have thoughts
- **Priority**: How important is this feature?

## 📝 Pull Request Process

1. **Fork** the repository
2. **Create a feature branch** from `main`
3. **Make your changes** following the guidelines above
4. **Test thoroughly** on multiple devices
5. **Update documentation** if needed
6. **Submit PR** with clear description

### PR Template
```
## Changes Made
- Brief list of changes

## Testing Done  
- Devices/browsers tested
- Specific scenarios verified

## Screenshots
- Before/after if UI changes

## Questions/Notes
- Any concerns or questions for reviewers
```

## 📖 Content Guidelines

### Educational Focus
- Questions should enhance understanding
- Explanations should provide learning value
- Avoid trivia or obscure details
- Focus on main concepts and practical applications

### Accuracy Requirements
- Verify all facts against reliable sources
- Include specific chapter/section references
- Avoid subjective interpretations
- Stick to what the author actually wrote

### Quality Over Quantity
- 30 excellent questions > 50 mediocre ones
- Each question should serve a learning purpose
- Eliminate redundancy and overlap
- Test at multiple comprehension levels

## 🤝 Community

- Be respectful and constructive in discussions
- Help newcomers learn the contribution process
- Share knowledge about books and effective questioning
- Celebrate each other's contributions

## 🏆 Recognition

Contributors will be recognized in:
- README acknowledgments
- Release notes for significant contributions
- Special recognition for high-quality book additions

Thank you for helping make BookQuiz better for readers everywhere! 📚✨