class QuizApp {
  constructor() {
    this.sessionId = this.generateSessionId();
    this.currentQuiz = null;
    this.currentQuestionIndex = 0;
    this.userAnswers = [];
    this.startTime = null;
    this.questionStartTime = null;
    this.consecutiveCorrect = 0;
    this.totalStars = 0;
    
    this.init();
  }
  
  generateSessionId() {
    // Try to get existing session ID from localStorage
    let sessionId = localStorage.getItem('quiz-session-id');
    if (!sessionId) {
      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('quiz-session-id', sessionId);
    }
    return sessionId;
  }
  
  async init() {
    try {
      // Check user status and onboarding
      const userStatus = await this.checkUserStatus();
      
      if (userStatus.needsOnboarding) {
        this.showWelcomeSection();
        return;
      }
      
      // Load user's available books
      await this.loadAvailableBooks();
      await this.loadUserStats();
      this.setupEventListeners();
      
    } catch (error) {
      console.error('Initialization error:', error);
      this.showError('Erro ao carregar a aplicação. Tente recarregar a página.');
    }
  }
  
  async checkUserStatus() {
    const response = await fetch('/api/user', {
      headers: {
        'session-id': this.sessionId
      }
    });
    
    if (!response.ok) throw new Error('Failed to get user status');
    return await response.json();
  }
  
  showWelcomeSection() {
    document.getElementById('welcome-section').style.display = 'block';
    document.getElementById('books-section').style.display = 'none';
  }
  
  async loadAvailableBooks() {
    const response = await fetch('/api/user/available-books', {
      headers: {
        'session-id': this.sessionId
      }
    });
    
    if (!response.ok) throw new Error('Failed to load available books');
    
    const books = await response.json();
    this.renderAvailableBooks(books);
  }
  
  renderAvailableBooks(books) {
    const container = document.getElementById('available-books');
    
    if (books.length === 0) {
      container.innerHTML = `
        <div class="no-books-message">
          <h3>📖 Nenhum livro disponível</h3>
          <p>Você ainda não marcou nenhum livro como lido.</p>
          <button class="btn btn-primary" onclick="window.location.href='/onboarding'">
            ➕ Adicionar Livros
          </button>
        </div>
      `;
      return;
    }
    
    // Group books by category
    const booksByCategory = {};
    books.forEach(book => {
      if (!booksByCategory[book.category_id]) {
        booksByCategory[book.category_id] = {
          name: book.category_name,
          icon: book.category_icon,
          books: []
        };
      }
      booksByCategory[book.category_id].books.push(book);
    });
    
    container.innerHTML = '';
    
    Object.entries(booksByCategory).forEach(([categoryId, categoryData]) => {
      const section = document.createElement('div');
      section.className = 'category-section';
      
      section.innerHTML = `
        <div class="category-header">
          <span class="category-icon">${categoryData.icon}</span>
          <h3 class="category-title">${categoryData.name}</h3>
        </div>
        <div class="books-grid">
          ${categoryData.books.map(book => this.renderBookCard(book)).join('')}
        </div>
      `;
      
      container.appendChild(section);
    });
  }
  
  renderBookCard(book) {
    const questionsAvailable = book.questions_count > 0;
    const difficultyStars = '★'.repeat(book.difficulty) + '☆'.repeat(5 - book.difficulty);
    
    return `
      <div class="book-card ${!questionsAvailable ? 'disabled' : ''}" 
           ${questionsAvailable ? `onclick="startQuiz('${book.id}')"` : ''}>
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">por ${book.author}</p>
        <p class="book-description">${book.description}</p>
        <div class="book-meta">
          <span class="difficulty" title="Dificuldade: ${book.difficulty}/5">
            ${difficultyStars}
          </span>
          <span class="questions-count">
            ${questionsAvailable ? `${book.questions_count} perguntas` : 'Sem perguntas'}
          </span>
        </div>
        ${!questionsAvailable ? '<div class="overlay">Em breve</div>' : ''}
      </div>
    `;
  }
  
  async loadUserStats() {
    try {
      const response = await fetch('/api/user/stats', {
        headers: {
          'session-id': this.sessionId
        }
      });
      
      if (!response.ok) return;
      
      const data = await response.json();
      const stats = data.stats;
      
      document.getElementById('total-stars').textContent = stats.total_stars || 0;
      document.getElementById('quizzes-passed').textContent = stats.passed_count || 0;
      
    } catch (error) {
      console.warn('Could not load user stats:', error);
    }
  }
  
  setupEventListeners() {
    document.getElementById('submit-btn').addEventListener('click', () => {
      this.submitAnswer();
    });
    
    document.getElementById('next-btn').addEventListener('click', () => {
      this.nextQuestion();
    });
    
    document.getElementById('exit-quiz-btn').addEventListener('click', () => {
      this.exitQuiz();
    });
    
    // Global function assignments for onclick handlers
    window.startQuiz = (bookId) => this.startQuiz(bookId);
    window.showStats = () => this.showStats();
    window.closeStats = () => this.closeStats();
    window.returnToHome = () => this.returnToHome();
    window.tryAgain = () => this.tryAgain();
  }
  
  async startQuiz(bookId) {
    try {
      // Authorize quiz start
      const authResponse = await fetch('/api/quiz/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'session-id': this.sessionId
        },
        body: JSON.stringify({ bookId })
      });
      
      if (!authResponse.ok) {
        throw new Error('Quiz not authorized');
      }
      
      // Load questions
      const questionsResponse = await fetch(`/api/quiz/questions/${bookId}`, {
        headers: {
          'session-id': this.sessionId
        }
      });
      
      if (!questionsResponse.ok) {
        throw new Error('Failed to load questions');
      }
      
      const questions = await questionsResponse.json();
      
      if (questions.length < 30) {
        this.showError(`Este livro tem apenas ${questions.length} perguntas. Mínimo necessário: 30.`);
        return;
      }
      
      // Initialize quiz
      this.currentQuiz = {
        bookId,
        questions: questions.slice(0, 30), // Ensure exactly 30 questions
        startTime: Date.now()
      };
      
      this.currentQuestionIndex = 0;
      this.userAnswers = [];
      this.consecutiveCorrect = 0;
      this.totalStars = 0;
      
      this.showQuizInterface();
      this.displayQuestion();
      this.startTimer();
      
    } catch (error) {
      console.error('Error starting quiz:', error);
      this.showError('Erro ao iniciar quiz. Tente novamente.');
    }
  }
  
  showQuizInterface() {
    document.getElementById('main-content').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
  }
  
  displayQuestion() {
    const question = this.currentQuiz.questions[this.currentQuestionIndex];
    this.questionStartTime = Date.now();
    
    // Update progress
    document.getElementById('question-counter').textContent = 
      `${this.currentQuestionIndex + 1}/30`;
    document.getElementById('progress-fill').style.width = 
      `${((this.currentQuestionIndex + 1) / 30) * 100}%`;
    
    // Clean question text (remove numbering)
    let cleanQuestion = question.question;
    cleanQuestion = cleanQuestion.replace(/^(Questão|Pergunta)\s*\d+\s*[:.]\s*/i, '');
    cleanQuestion = cleanQuestion.replace(/^(Pergunta adicional|Questao adicional)\s*\d+\s*[:.]\s*/i, '');
    
    document.getElementById('question-text').textContent = cleanQuestion;
    
    // Create option elements
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    const options = [
      { label: 'A', text: question.option_a },
      { label: 'B', text: question.option_b },
      { label: 'C', text: question.option_c },
      { label: 'D', text: question.option_d }
    ];
    
    options.forEach(option => {
      const optionElement = document.createElement('div');
      optionElement.className = 'option';
      optionElement.innerHTML = `
        <div class="option-label">${option.label}</div>
        <div class="option-text">${option.text}</div>
      `;
      
      optionElement.addEventListener('click', () => {
        this.selectOption(option.label, optionElement);
      });
      
      optionsContainer.appendChild(optionElement);
    });
    
    // Reset UI state
    document.getElementById('submit-btn').disabled = true;
    document.getElementById('context-panel').style.display = 'none';
    this.clearOptionStyles();
  }
  
  selectOption(label, element) {
    // Clear previous selection
    document.querySelectorAll('.option').forEach(opt => {
      opt.classList.remove('selected');
    });
    
    // Select current option
    element.classList.add('selected');
    this.selectedAnswer = label;
    
    document.getElementById('submit-btn').disabled = false;
  }
  
  submitAnswer() {
    if (!this.selectedAnswer) return;
    
    const question = this.currentQuiz.questions[this.currentQuestionIndex];
    const isCorrect = this.selectedAnswer === question.correct_answer;
    const timeSpent = Date.now() - this.questionStartTime;
    
    // Store answer
    this.userAnswers.push({
      questionId: question.id,
      userAnswer: this.selectedAnswer,
      timeSpent: Math.floor(timeSpent / 1000)
    });
    
    // Update consecutive counter
    if (isCorrect) {
      this.consecutiveCorrect++;
      
      // Check for star award (every 5 consecutive)
      if (this.consecutiveCorrect % 5 === 0) {
        this.totalStars++;
        this.showStarAnimation();
        document.getElementById('star-counter').textContent = this.totalStars;
      }
    } else {
      this.consecutiveCorrect = 0;
    }
    
    // Show visual feedback
    this.showAnswerFeedback(isCorrect, question);
    
    // Disable submit, enable next (or show context for wrong answers)
    document.getElementById('submit-btn').disabled = true;
    
    if (!isCorrect) {
      this.showContextPanel(question);
    } else {
      // For correct answers, show next button directly
      setTimeout(() => {
        if (this.currentQuestionIndex < 49) {
          this.nextQuestion();
        } else {
          this.finishQuiz();
        }
      }, 1500); // Brief pause to show feedback
    }
  }
  
  showAnswerFeedback(isCorrect, question) {
    const options = document.querySelectorAll('.option');
    
    options.forEach((option, index) => {
      const label = ['A', 'B', 'C', 'D'][index];
      
      if (label === this.selectedAnswer) {
        option.classList.add(isCorrect ? 'correct' : 'incorrect');
      }
      
      if (label === question.correct_answer && !isCorrect) {
        option.classList.add('correct');
      }
      
      option.style.pointerEvents = 'none';
    });
  }
  
  showContextPanel(question) {
    document.getElementById('context-text').textContent = question.context;
    document.getElementById('context-reference').textContent = question.reference;
    document.getElementById('context-panel').style.display = 'block';
  }
  
  showStarAnimation() {
    const overlay = document.getElementById('star-overlay');
    overlay.style.display = 'flex';
    
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 2000);
  }
  
  nextQuestion() {
    this.currentQuestionIndex++;
    
    if (this.currentQuestionIndex < 30) {
      this.displayQuestion();
    } else {
      this.finishQuiz();
    }
  }
  
  async finishQuiz() {
    const endTime = Date.now();
    const totalTimeSpent = Math.floor((endTime - this.currentQuiz.startTime) / 1000);
    
    try {
      // Submit quiz results
      const response = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'session-id': this.sessionId
        },
        body: JSON.stringify({
          bookId: this.currentQuiz.bookId,
          answers: this.userAnswers,
          timeSpent: totalTimeSpent,
          consecutiveStreak: this.consecutiveCorrect
        })
      });
      
      if (!response.ok) throw new Error('Failed to submit quiz');
      
      const results = await response.json();
      this.showResults(results, totalTimeSpent);
      
    } catch (error) {
      console.error('Error finishing quiz:', error);
      this.showError('Erro ao submeter quiz. Tente novamente.');
    }
  }
  
  showResults(results, totalTimeSpent) {
    const passed = results.passed;
    
    document.getElementById('results-title').textContent = 
      passed ? '🏆 Parabéns! Aprovado!' : '📚 Não foi desta vez';
    
    document.getElementById('final-score').textContent = `${results.score}%`;
    document.getElementById('correct-answers').textContent = 
      `${results.correctCount}/${results.totalQuestions}`;
    document.getElementById('stars-earned').textContent = results.starsEarned;
    document.getElementById('max-streak').textContent = results.consecutiveStreak;
    document.getElementById('total-time').textContent = this.formatTime(totalTimeSpent);
    
    // Update color based on pass/fail
    const scoreElement = document.getElementById('final-score');
    scoreElement.className = passed ? 'score-value passed' : 'score-value failed';
    
    document.getElementById('results-modal').style.display = 'flex';
  }
  
  async showStats() {
    try {
      const response = await fetch('/api/user/stats', {
        headers: {
          'session-id': this.sessionId
        }
      });
      
      if (!response.ok) throw new Error('Failed to load stats');
      
      const data = await response.json();
      this.renderStats(data);
      document.getElementById('stats-modal').style.display = 'flex';
      
    } catch (error) {
      console.error('Error loading stats:', error);
      this.showError('Erro ao carregar estatísticas.');
    }
  }
  
  renderStats(data) {
    const stats = data.stats;
    const history = data.recentHistory;
    
    document.getElementById('stats-content').innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${stats.total_attempts || 0}</div>
        <div class="stat-label">Quizzes Feitos</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-value">${stats.passed_count || 0}</div>
        <div class="stat-label">Aprovações</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-value">${Math.round(stats.avg_score || 0)}%</div>
        <div class="stat-label">Média</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-value">${Math.round(stats.best_score || 0)}%</div>
        <div class="stat-label">Melhor Score</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-value">⭐ ${stats.total_stars || 0}</div>
        <div class="stat-label">Total Estrelas</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-value">${stats.best_streak || 0}</div>
        <div class="stat-label">Melhor Sequência</div>
      </div>
      
      ${history.length > 0 ? `
        <div class="stat-card full-width">
          <div class="stat-label">Histórico Recente</div>
          <div class="history-list">
            ${history.map(quiz => `
              <div class="history-item">
                <span class="book-title">${quiz.title}</span>
                <span class="score ${quiz.passed ? 'passed' : 'failed'}">${quiz.score}%</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }
  
  closeStats() {
    document.getElementById('stats-modal').style.display = 'none';
  }
  
  returnToHome() {
    document.getElementById('results-modal').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
    
    // Reload user stats
    this.loadUserStats();
  }
  
  tryAgain() {
    document.getElementById('results-modal').style.display = 'none';
    this.startQuiz(this.currentQuiz.bookId);
  }
  
  exitQuiz() {
    if (confirm('Tem certeza que quer sair do quiz? O progresso será perdido.')) {
      this.returnToHome();
    }
  }
  
  startTimer() {
    this.timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.currentQuiz.startTime) / 1000);
      document.getElementById('timer').textContent = this.formatTime(elapsed);
    }, 1000);
  }
  
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  clearOptionStyles() {
    document.querySelectorAll('.option').forEach(option => {
      option.classList.remove('selected', 'correct', 'incorrect');
      option.style.pointerEvents = 'auto';
    });
    this.selectedAnswer = null;
  }
  
  showError(message) {
    alert(message); // Simple for now
  }
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
  new QuizApp();
});