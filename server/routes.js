const express = require('express');
const { db, getOrCreateUser } = require('./database');
const router = express.Router();

// Middleware para obter utilizador
async function getUser(req, res, next) {
  try {
    const sessionId = req.headers['session-id'] || req.sessionID || 'anonymous';
    const user = await getOrCreateUser(sessionId);
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao obter utilizador' });
  }
}

// GET /api/user - Obter dados do utilizador atual
router.get('/user', getUser, (req, res) => {
  res.json({
    user: req.user,
    needsOnboarding: !req.user.onboarding_completed
  });
});

// GET /api/categories - Obter todas as categorias
router.get('/categories', (req, res) => {
  db.all('SELECT * FROM categories ORDER BY name', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// POST /api/user/interests - Definir categorias de interesse
router.post('/user/interests', getUser, (req, res) => {
  const { categories } = req.body;
  
  if (!Array.isArray(categories) || categories.length === 0) {
    res.status(400).json({ error: 'Selecione pelo menos uma categoria' });
    return;
  }

  const categoriesJson = JSON.stringify(categories);
  
  db.run(
    'UPDATE users SET selected_categories = ? WHERE id = ?',
    [categoriesJson, req.user.id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Interesses salvos com sucesso' });
    }
  );
});

// GET /api/books/by-interests - Obter livros das categorias de interesse
router.get('/books/by-interests', getUser, (req, res) => {
  if (!req.user.selected_categories) {
    res.status(400).json({ error: 'Categorias de interesse não definidas' });
    return;
  }

  const categories = JSON.parse(req.user.selected_categories);
  const placeholders = categories.map(() => '?').join(',');
  
  db.all(
    `SELECT b.*, c.name as category_name, c.icon as category_icon 
     FROM books b 
     JOIN categories c ON b.category_id = c.id 
     WHERE b.category_id IN (${placeholders})
     ORDER BY c.name, b.title`,
    categories,
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// POST /api/user/books-read - Marcar livros como lidos
router.post('/user/books-read', getUser, (req, res) => {
  const { bookIds } = req.body;
  
  if (!Array.isArray(bookIds) || bookIds.length === 0) {
    res.status(400).json({ error: 'Selecione pelo menos um livro' });
    return;
  }

  db.serialize(() => {
    db.run('DELETE FROM user_books_read WHERE user_id = ?', [req.user.id]);
    
    const stmt = db.prepare('INSERT INTO user_books_read (user_id, book_id) VALUES (?, ?)');
    
    bookIds.forEach(bookId => {
      stmt.run(req.user.id, bookId);
    });
    
    stmt.finalize((err) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      
      // Marcar onboarding como completo
      db.run(
        'UPDATE users SET onboarding_completed = TRUE WHERE id = ?',
        [req.user.id],
        (err) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ message: 'Livros marcados e onboarding completo!' });
        }
      );
    });
  });
});

// GET /api/user/available-books - Livros disponíveis para quiz (lidos)
router.get('/user/available-books', getUser, (req, res) => {
  db.all(
    `SELECT b.*, c.name as category_name, c.icon as category_icon,
     COUNT(q.id) as questions_count
     FROM user_books_read ubr
     JOIN books b ON ubr.book_id = b.id
     JOIN categories c ON b.category_id = c.id
     LEFT JOIN questions q ON b.id = q.book_id
     WHERE ubr.user_id = ?
     GROUP BY b.id
     ORDER BY c.name, b.title`,
    [req.user.id],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// GET /api/quiz/questions/:bookId - Obter perguntas para quiz
router.get('/quiz/questions/:bookId', getUser, (req, res) => {
  const { bookId } = req.params;
  
  // Verificar se o utilizador marcou este livro como lido
  db.get(
    'SELECT 1 FROM user_books_read WHERE user_id = ? AND book_id = ?',
    [req.user.id, bookId],
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      
      if (!row) {
        res.status(403).json({ error: 'Livro não está marcado como lido' });
        return;
      }
      
      // Obter perguntas aleatórias
      db.all(
        'SELECT * FROM questions WHERE book_id = ? ORDER BY RANDOM() LIMIT 30',
        [bookId],
        (err, questions) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json(questions);
        }
      );
    }
  );
});

// POST /api/quiz/start - Iniciar novo quiz
router.post('/quiz/start', getUser, (req, res) => {
  const { bookId } = req.body;
  
  // Verificar se livro está disponível
  db.get(
    'SELECT 1 FROM user_books_read WHERE user_id = ? AND book_id = ?',
    [req.user.id, bookId],
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      
      if (!row) {
        res.status(403).json({ error: 'Livro não disponível para quiz' });
        return;
      }
      
      res.json({ message: 'Quiz autorizado', bookId });
    }
  );
});

// POST /api/quiz/submit - Submeter quiz completo
router.post('/quiz/submit', getUser, (req, res) => {
  const { bookId, answers, timeSpent, consecutiveStreak } = req.body;
  
  // Calcular pontuação
  let correctCount = 0;
  let totalQuestions = answers.length;
  
  // Primeiro obter as perguntas e respostas corretas
  const questionIds = answers.map(a => a.questionId);
  const placeholders = questionIds.map(() => '?').join(',');
  
  db.all(
    `SELECT id, correct_answer FROM questions WHERE id IN (${placeholders})`,
    questionIds,
    (err, questions) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      
      const correctAnswers = {};
      questions.forEach(q => {
        correctAnswers[q.id] = q.correct_answer;
      });
      
      // Verificar respostas
      answers.forEach(answer => {
        if (answer.userAnswer === correctAnswers[answer.questionId]) {
          correctCount++;
        }
      });
      
      const score = Math.round((correctCount / totalQuestions) * 100);
      const passed = score >= 90;
      const starsEarned = Math.floor(consecutiveStreak / 5);
      
      // Inserir tentativa de quiz
      db.run(
        `INSERT INTO quiz_attempts 
         (user_id, book_id, score, total_questions, time_spent, passed, stars_earned, consecutive_streak)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [req.user.id, bookId, score, totalQuestions, timeSpent, passed, starsEarned, consecutiveStreak],
        function(err) {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          
          const quizAttemptId = this.lastID;
          
          // Inserir respostas individuais
          const answerStmt = db.prepare(
            'INSERT INTO quiz_answers (quiz_attempt_id, question_id, user_answer, correct_answer, is_correct, time_spent) VALUES (?, ?, ?, ?, ?, ?)'
          );
          
          answers.forEach(answer => {
            const isCorrect = answer.userAnswer === correctAnswers[answer.questionId];
            answerStmt.run(
              quizAttemptId,
              answer.questionId,
              answer.userAnswer,
              correctAnswers[answer.questionId],
              isCorrect,
              answer.timeSpent || 0
            );
          });
          
          answerStmt.finalize(() => {
            // Atualizar estatísticas do utilizador
            db.run(
              'UPDATE users SET total_quizzes = total_quizzes + 1, total_score = total_score + ? WHERE id = ?',
              [score, req.user.id],
              () => {
                res.json({
                  score,
                  passed,
                  correctCount,
                  totalQuestions,
                  starsEarned,
                  consecutiveStreak
                });
              }
            );
          });
        }
      );
    }
  );
});

// GET /api/user/stats - Estatísticas do utilizador
router.get('/user/stats', getUser, (req, res) => {
  db.all(
    `SELECT 
     COUNT(*) as total_attempts,
     AVG(score) as avg_score,
     MAX(score) as best_score,
     SUM(CASE WHEN passed = 1 THEN 1 ELSE 0 END) as passed_count,
     MAX(consecutive_streak) as best_streak,
     SUM(stars_earned) as total_stars
     FROM quiz_attempts 
     WHERE user_id = ?`,
    [req.user.id],
    (err, stats) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      
      db.all(
        `SELECT b.title, b.author, qa.score, qa.passed, qa.completed_at
         FROM quiz_attempts qa
         JOIN books b ON qa.book_id = b.id
         WHERE qa.user_id = ?
         ORDER BY qa.completed_at DESC
         LIMIT 10`,
        [req.user.id],
        (err, history) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          
          res.json({
            stats: stats[0] || {},
            recentHistory: history
          });
        }
      );
    }
  );
});

// GET /api/user/achievements - Conquistas do utilizador
router.get('/user/achievements', getUser, (req, res) => {
  db.all(
    `SELECT a.*, ua.earned_at,
     CASE WHEN ua.user_id IS NOT NULL THEN 1 ELSE 0 END as earned
     FROM achievements a
     LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ?
     ORDER BY earned DESC, a.name`,
    [req.user.id],
    (err, achievements) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(achievements);
    }
  );
});

module.exports = router;