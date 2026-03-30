const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const Database = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../client')));

// Inicializar database
const db = new Database();

// Rotas da API
app.get('/api/books', async (req, res) => {
  try {
    const books = await db.getBooks();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/quiz/:bookId', async (req, res) => {
  try {
    const { bookId } = req.params;
    const questions = await db.getRandomQuestions(bookId, 50);
    
    if (questions.length === 0) {
      return res.status(404).json({ error: 'Livro não encontrado ou sem perguntas' });
    }
    
    res.json({
      bookId: parseInt(bookId),
      questions: questions.map(q => ({
        id: q.id,
        question: q.question,
        options: [q.option_a, q.option_b, q.option_c, q.option_d],
        correctAnswer: q.correct_answer
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/quiz/:bookId/submit', async (req, res) => {
  try {
    const { bookId } = req.params;
    const { answers, timeSpent } = req.body;
    
    const questions = await db.getQuestionsByIds(Object.keys(answers));
    
    let correct = 0;
    const results = [];
    
    for (const question of questions) {
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correct_answer;
      
      if (isCorrect) correct++;
      
      results.push({
        questionId: question.id,
        question: question.question,
        userAnswer,
        correctAnswer: question.correct_answer,
        isCorrect,
        explanation: isCorrect ? null : question.context,
        reference: question.reference
      });
    }
    
    const score = Math.round((correct / questions.length) * 100);
    const stars = Math.floor(correct / 5); // 1 estrela a cada 5 acertos consecutivos
    const passed = score >= 90;
    
    res.json({
      score,
      correct,
      total: questions.length,
      passed,
      stars,
      timeSpent,
      results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/question/:questionId/context', async (req, res) => {
  try {
    const { questionId } = req.params;
    const question = await db.getQuestionContext(questionId);
    
    if (!question) {
      return res.status(404).json({ error: 'Pergunta não encontrada' });
    }
    
    res.json({
      context: question.context,
      reference: question.reference
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Servir a aplicação cliente
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log('📚 Quiz App pronto para testar conhecimentos!');
});