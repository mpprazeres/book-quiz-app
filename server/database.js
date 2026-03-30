const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { CATEGORIES, BOOKS_BY_CATEGORY } = require('../data/categories_books');

const dbPath = path.join(__dirname, '../data/quiz.db');
const db = new sqlite3.Database(dbPath);

// Função para inicializar a base de dados
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Tabela de categorias
      db.run(`
        CREATE TABLE IF NOT EXISTS categories (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          icon TEXT NOT NULL,
          description TEXT NOT NULL,
          color TEXT NOT NULL
        )
      `);

      // Tabela de livros (expandida)
      db.run(`
        CREATE TABLE IF NOT EXISTS books (
          id TEXT PRIMARY KEY,
          category_id TEXT NOT NULL,
          title TEXT NOT NULL,
          author TEXT NOT NULL,
          description TEXT NOT NULL,
          difficulty INTEGER NOT NULL,
          pages INTEGER NOT NULL,
          year INTEGER NOT NULL,
          questions_count INTEGER DEFAULT 0,
          FOREIGN KEY (category_id) REFERENCES categories (id)
        )
      `);

      // Tabela de utilizadores
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          session_id TEXT UNIQUE,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          onboarding_completed BOOLEAN DEFAULT FALSE,
          selected_categories TEXT, -- JSON array das categorias de interesse
          total_quizzes INTEGER DEFAULT 0,
          total_score INTEGER DEFAULT 0
        )
      `);

      // Tabela de livros lidos pelo utilizador
      db.run(`
        CREATE TABLE IF NOT EXISTS user_books_read (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          book_id TEXT NOT NULL,
          marked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id),
          FOREIGN KEY (book_id) REFERENCES books (id),
          UNIQUE(user_id, book_id)
        )
      `);

      // Tabela de tentativas de quiz (histórico expandido)
      db.run(`
        CREATE TABLE IF NOT EXISTS quiz_attempts (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          book_id TEXT NOT NULL,
          score INTEGER NOT NULL,
          total_questions INTEGER NOT NULL,
          time_spent INTEGER NOT NULL, -- em segundos
          completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          passed BOOLEAN NOT NULL,
          stars_earned INTEGER DEFAULT 0,
          consecutive_streak INTEGER DEFAULT 0,
          FOREIGN KEY (user_id) REFERENCES users (id),
          FOREIGN KEY (book_id) REFERENCES books (id)
        )
      `);

      // Tabela de respostas individuais (novo - para analytics detalhadas)
      db.run(`
        CREATE TABLE IF NOT EXISTS quiz_answers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          quiz_attempt_id INTEGER NOT NULL,
          question_id INTEGER NOT NULL,
          user_answer TEXT NOT NULL,
          correct_answer TEXT NOT NULL,
          is_correct BOOLEAN NOT NULL,
          time_spent INTEGER NOT NULL, -- tempo gasto nesta pergunta
          answered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (quiz_attempt_id) REFERENCES quiz_attempts (id),
          FOREIGN KEY (question_id) REFERENCES questions (id)
        )
      `);

      // Atualizar tabela de perguntas se necessário
      db.run(`
        CREATE TABLE IF NOT EXISTS questions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          book_id TEXT NOT NULL,
          question TEXT NOT NULL,
          option_a TEXT NOT NULL,
          option_b TEXT NOT NULL,
          option_c TEXT NOT NULL,
          option_d TEXT NOT NULL,
          correct_answer TEXT NOT NULL,
          context TEXT,
          reference TEXT,
          difficulty INTEGER DEFAULT 1,
          FOREIGN KEY (book_id) REFERENCES books (id)
        )
      `);

      // Tabela de conquistas/achievements (nova)
      db.run(`
        CREATE TABLE IF NOT EXISTS achievements (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          icon TEXT NOT NULL,
          condition_type TEXT NOT NULL, -- 'quiz_passed', 'streak', 'total_score', etc.
          condition_value INTEGER NOT NULL
        )
      `);

      // Tabela de conquistas do utilizador
      db.run(`
        CREATE TABLE IF NOT EXISTS user_achievements (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          achievement_id TEXT NOT NULL,
          earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id),
          FOREIGN KEY (achievement_id) REFERENCES achievements (id),
          UNIQUE(user_id, achievement_id)
        )
      `);

      console.log('✅ Tabelas da base de dados criadas/verificadas');
      resolve();
    });
  });
}

// Função para popular categorias e livros
function populateCategoriesAndBooks() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Inserir categorias
      const categoryStmt = db.prepare(`
        INSERT OR REPLACE INTO categories (id, name, icon, description, color)
        VALUES (?, ?, ?, ?, ?)
      `);

      Object.entries(CATEGORIES).forEach(([id, category]) => {
        categoryStmt.run(id, category.name, category.icon, category.description, category.color);
      });
      categoryStmt.finalize();

      // Inserir livros
      const bookStmt = db.prepare(`
        INSERT OR REPLACE INTO books (id, category_id, title, author, description, difficulty, pages, year)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      Object.entries(BOOKS_BY_CATEGORY).forEach(([categoryId, books]) => {
        books.forEach(book => {
          bookStmt.run(
            book.id,
            categoryId,
            book.title,
            book.author,
            book.description,
            book.difficulty,
            book.pages,
            book.year
          );
        });
      });
      bookStmt.finalize();

      // Atualizar contagem de perguntas para cada livro
      db.run(`
        UPDATE books SET questions_count = (
          SELECT COUNT(*) FROM questions WHERE questions.book_id = books.id
        )
      `);

      console.log('✅ Categorias e livros inseridos');
      resolve();
    });
  });
}

// Função para inserir conquistas padrão
function insertDefaultAchievements() {
  return new Promise((resolve) => {
    const achievements = [
      {
        id: 'first_quiz',
        name: 'Primeiro Passo',
        description: 'Complete seu primeiro quiz',
        icon: '🎯',
        condition_type: 'quiz_completed',
        condition_value: 1
      },
      {
        id: 'first_pass',
        name: 'Primeira Vitória', 
        description: 'Passe no primeiro quiz (90%+)',
        icon: '🏆',
        condition_type: 'quiz_passed',
        condition_value: 1
      },
      {
        id: 'scholar',
        name: 'Erudito',
        description: 'Passe em 5 quizzes diferentes',
        icon: '🎓',
        condition_type: 'quiz_passed',
        condition_value: 5
      },
      {
        id: 'streak_master',
        name: 'Mestre das Sequências',
        description: 'Consiga 20 respostas consecutivas corretas',
        icon: '🔥',
        condition_type: 'streak',
        condition_value: 20
      },
      {
        id: 'polymath',
        name: 'Polímata',
        description: 'Leia livros de pelo menos 4 categorias diferentes',
        icon: '🧠',
        condition_type: 'categories_read',
        condition_value: 4
      }
    ];

    const stmt = db.prepare(`
      INSERT OR REPLACE INTO achievements (id, name, description, icon, condition_type, condition_value)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    achievements.forEach(achievement => {
      stmt.run(
        achievement.id,
        achievement.name,
        achievement.description,
        achievement.icon,
        achievement.condition_type,
        achievement.condition_value
      );
    });

    stmt.finalize(() => {
      console.log('✅ Conquistas padrão inseridas');
      resolve();
    });
  });
}

// Função para criar/obter utilizador
function getOrCreateUser(sessionId) {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT * FROM users WHERE session_id = ?',
      [sessionId],
      (err, row) => {
        if (err) {
          reject(err);
          return;
        }

        if (row) {
          resolve(row);
        } else {
          // Criar novo utilizador
          const userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
          // Auto-setup para novos utilizadores
          const defaultCategories = ['economics', 'philosophy', 'business'];
          const defaultBooks = [
            'the_prince_niccol',
            'meditations_aurelius', 
            'atomic_habits_james',
            'good_to_great',
            'bureaucracy_ludwig',
            'principles_for_navigating_big__autor'
          ];
          
          db.run(
            'INSERT INTO users (id, session_id, onboarding_completed, selected_categories) VALUES (?, ?, ?, ?)',
            [userId, sessionId, 1, JSON.stringify(defaultCategories)],
            function(err) {
              if (err) {
                reject(err);
                return;
              }
              
              // Adicionar livros padrão para o utilizador
              const stmt = db.prepare('INSERT INTO user_books_read (user_id, book_id, marked_at) VALUES (?, ?, datetime("now"))');
              defaultBooks.forEach(bookId => {
                stmt.run(userId, bookId);
              });
              stmt.finalize();
              
              resolve({
                id: userId,
                session_id: sessionId,
                onboarding_completed: true,
                selected_categories: JSON.stringify(defaultCategories),
                total_quizzes: 0,
                total_score: 0
              });
            }
          );
        }
      }
    );
  });
}

// Inicializar tudo
async function setupDatabase() {
  try {
    await initializeDatabase();
    await populateCategoriesAndBooks();
    await insertDefaultAchievements();
    console.log('🚀 Base de dados totalmente configurada!');
  } catch (error) {
    console.error('❌ Erro ao configurar base de dados:', error);
  }
}

module.exports = {
  db,
  setupDatabase,
  getOrCreateUser,
  initializeDatabase,
  populateCategoriesAndBooks
};