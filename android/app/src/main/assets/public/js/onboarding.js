class OnboardingApp {
  constructor() {
    this.currentStep = 1;
    this.selectedCategories = new Set();
    this.selectedBooks = new Set();
    this.categories = [];
    this.books = [];
    
    this.sessionId = this.generateSessionId();
    
    this.init();
  }
  
  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
  
  async init() {
    this.setupEventListeners();
    await this.loadCategories();
    this.renderCategories();
    
    // Check if user needs onboarding
    await this.checkUserStatus();
  }
  
  setupEventListeners() {
    // Navigation buttons
    document.getElementById('btn-interests-next').addEventListener('click', () => {
      this.goToStep(2);
    });
    
    document.getElementById('btn-books-back').addEventListener('click', () => {
      this.goToStep(1);
    });
    
    document.getElementById('btn-books-next').addEventListener('click', () => {
      this.completeOnboarding();
    });
    
    document.getElementById('btn-start-quiz').addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
  
  async checkUserStatus() {
    try {
      const response = await fetch('/api/user', {
        headers: {
          'session-id': this.sessionId
        }
      });
      const data = await response.json();
      
      if (!data.needsOnboarding) {
        // User already completed onboarding, redirect to main app
        window.location.href = 'index.html';
        return;
      }
      
      // If user has some data, try to restore it
      if (data.user.selected_categories) {
        const categories = JSON.parse(data.user.selected_categories);
        this.selectedCategories = new Set(categories);
        this.updateCategorySelection();
        this.updateInterestsButton();
      }
      
    } catch (error) {
      console.warn('Could not check user status:', error);
    }
  }
  
  async loadCategories() {
    try {
      this.showLoading();
      const response = await fetch('/api/categories');
      if (!response.ok) throw new Error('Failed to load categories');
      
      this.categories = await response.json();
    } catch (error) {
      console.error('Error loading categories:', error);
      this.showError('Erro ao carregar categorias. Tente recarregar a página.');
    } finally {
      this.hideLoading();
    }
  }
  
  renderCategories() {
    const container = document.getElementById('categories-container');
    container.innerHTML = '';
    
    this.categories.forEach(category => {
      const card = document.createElement('div');
      card.className = 'category-card';
      card.dataset.categoryId = category.id;
      
      card.innerHTML = `
        <span class="category-icon">${category.icon}</span>
        <h3 class="category-name">${category.name}</h3>
        <p class="category-description">${category.description}</p>
      `;
      
      card.addEventListener('click', () => {
        this.toggleCategory(category.id, card);
      });
      
      container.appendChild(card);
    });
  }
  
  toggleCategory(categoryId, cardElement) {
    if (this.selectedCategories.has(categoryId)) {
      this.selectedCategories.delete(categoryId);
      cardElement.classList.remove('selected');
    } else {
      this.selectedCategories.add(categoryId);
      cardElement.classList.add('selected');
    }
    
    this.updateInterestsButton();
  }
  
  updateCategorySelection() {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => {
      const categoryId = card.dataset.categoryId;
      if (this.selectedCategories.has(categoryId)) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });
  }
  
  updateInterestsButton() {
    const button = document.getElementById('btn-interests-next');
    button.disabled = this.selectedCategories.size === 0;
  }
  
  async goToStep(stepNumber) {
    if (stepNumber === 2) {
      await this.saveInterests();
      await this.loadBooks();
      this.renderBooks();
    }
    
    // Hide all steps
    document.querySelectorAll('.step-content').forEach(step => {
      step.classList.remove('active');
    });
    
    // Show target step
    const targetStep = stepNumber === 1 ? 'step-interests' : 
                     stepNumber === 2 ? 'step-books' : 'step-complete';
    document.getElementById(targetStep).classList.add('active');
    
    // Update progress
    this.updateProgress(stepNumber);
    this.currentStep = stepNumber;
  }
  
  updateProgress(stepNumber) {
    document.querySelectorAll('.progress-step').forEach((step, index) => {
      const stepNum = index + 1;
      step.classList.remove('active', 'completed');
      
      if (stepNum < stepNumber) {
        step.classList.add('completed');
      } else if (stepNum === stepNumber) {
        step.classList.add('active');
      }
    });
    
    document.querySelectorAll('.progress-line').forEach((line, index) => {
      if (index < stepNumber - 1) {
        line.classList.add('completed');
      } else {
        line.classList.remove('completed');
      }
    });
  }
  
  async saveInterests() {
    try {
      this.showLoading();
      
      const response = await fetch('/api/user/interests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'session-id': this.sessionId
        },
        body: JSON.stringify({
          categories: Array.from(this.selectedCategories)
        })
      });
      
      if (!response.ok) throw new Error('Failed to save interests');
      
    } catch (error) {
      console.error('Error saving interests:', error);
      this.showError('Erro ao salvar interesses. Tente novamente.');
      throw error;
    } finally {
      this.hideLoading();
    }
  }
  
  async loadBooks() {
    try {
      this.showLoading();
      
      const response = await fetch('/api/books/by-interests', {
        headers: {
          'session-id': this.sessionId
        }
      });
      
      if (!response.ok) throw new Error('Failed to load books');
      
      this.books = await response.json();
      
    } catch (error) {
      console.error('Error loading books:', error);
      this.showError('Erro ao carregar livros. Tente novamente.');
      throw error;
    } finally {
      this.hideLoading();
    }
  }
  
  renderBooks() {
    const container = document.getElementById('books-container');
    container.innerHTML = '';
    
    // Group books by category
    const booksByCategory = {};
    this.books.forEach(book => {
      if (!booksByCategory[book.category_id]) {
        booksByCategory[book.category_id] = {
          name: book.category_name,
          icon: book.category_icon,
          books: []
        };
      }
      booksByCategory[book.category_id].books.push(book);
    });
    
    // Render each category section
    Object.entries(booksByCategory).forEach(([categoryId, categoryData]) => {
      const section = document.createElement('div');
      section.className = 'category-section';
      
      const header = document.createElement('div');
      header.className = 'category-header';
      header.innerHTML = `
        <span class="category-header-icon">${categoryData.icon}</span>
        <h3 class="category-header-name">${categoryData.name}</h3>
      `;
      section.appendChild(header);
      
      const booksGrid = document.createElement('div');
      booksGrid.className = 'books-grid';
      
      categoryData.books.forEach(book => {
        const bookCard = this.createBookCard(book);
        booksGrid.appendChild(bookCard);
      });
      
      section.appendChild(booksGrid);
      container.appendChild(section);
    });
    
    this.updateBooksButton();
  }
  
  createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.dataset.bookId = book.id;
    
    const difficultyStars = '★'.repeat(book.difficulty) + '☆'.repeat(5 - book.difficulty);
    
    card.innerHTML = `
      <h4 class="book-title">${book.title}</h4>
      <p class="book-author">por ${book.author}</p>
      <p class="book-description">${book.description}</p>
      <div class="book-meta">
        <span class="difficulty-indicator" title="Dificuldade: ${book.difficulty}/5">
          ${difficultyStars}
        </span>
        <span>${book.pages} páginas • ${book.year}</span>
      </div>
    `;
    
    card.addEventListener('click', () => {
      this.toggleBook(book.id, card);
    });
    
    return card;
  }
  
  toggleBook(bookId, cardElement) {
    if (this.selectedBooks.has(bookId)) {
      this.selectedBooks.delete(bookId);
      cardElement.classList.remove('selected');
    } else {
      this.selectedBooks.add(bookId);
      cardElement.classList.add('selected');
    }
    
    this.updateBooksButton();
  }
  
  updateBooksButton() {
    const button = document.getElementById('btn-books-next');
    button.disabled = this.selectedBooks.size === 0;
  }
  
  async completeOnboarding() {
    try {
      this.showLoading();
      
      const response = await fetch('/api/user/books-read', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'session-id': this.sessionId
        },
        body: JSON.stringify({
          bookIds: Array.from(this.selectedBooks)
        })
      });
      
      if (!response.ok) throw new Error('Failed to complete onboarding');
      
      // Show completion step
      this.renderCompletionSummary();
      this.goToStep(3);
      
    } catch (error) {
      console.error('Error completing onboarding:', error);
      this.showError('Erro ao finalizar configuração. Tente novamente.');
    } finally {
      this.hideLoading();
    }
  }
  
  renderCompletionSummary() {
    const summaryContainer = document.getElementById('setup-summary');
    
    const selectedCategoryNames = this.categories
      .filter(cat => this.selectedCategories.has(cat.id))
      .map(cat => cat.name);
    
    const selectedBookTitles = this.books
      .filter(book => this.selectedBooks.has(book.id))
      .map(book => book.title);
    
    summaryContainer.innerHTML = `
      <div class="summary-item">
        <span class="summary-icon">🎯</span>
        <span class="summary-text">
          <strong>${selectedCategoryNames.length} categorias</strong> de interesse: 
          ${selectedCategoryNames.join(', ')}
        </span>
      </div>
      <div class="summary-item">
        <span class="summary-icon">📚</span>
        <span class="summary-text">
          <strong>${selectedBookTitles.length} livros</strong> marcados como lidos
        </span>
      </div>
      <div class="summary-item">
        <span class="summary-icon">🎮</span>
        <span class="summary-text">
          Pronto para fazer <strong>quizzes inteligentes</strong> e ganhar estrelas!
        </span>
      </div>
    `;
  }
  
  showLoading() {
    document.getElementById('loading-overlay').classList.add('active');
  }
  
  hideLoading() {
    document.getElementById('loading-overlay').classList.remove('active');
  }
  
  showError(message) {
    alert(message); // Simple for now, could be improved with a toast system
  }
}

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', () => {
  new OnboardingApp();
});