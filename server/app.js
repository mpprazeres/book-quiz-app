const express = require('express');
const path = require('path');
const session = require('express-session');
const { setupDatabase } = require('./database');
const routes = require('./routes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

// Session configuration
app.use(session({
  secret: 'quiz-app-secret-' + Math.random().toString(36),
  resave: false,
  saveUninitialized: true,
  cookie: { 
    secure: false,
    maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
  }
}));

// API Routes
app.use('/api', routes);

// Serve main app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

// Serve onboarding
app.get('/onboarding', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/onboarding.html'));
});

// Catch all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 4000;

// Initialize database and start server
async function startServer() {
  try {
    console.log('🔧 Configurando base de dados...');
    await setupDatabase();
    
    app.listen(PORT, () => {
      console.log('🚀 Servidor rodando em http://localhost:' + PORT);
      console.log('📚 Quiz App com sistema de onboarding pronto!');
      console.log('🎯 Acesso: http://localhost:' + PORT + '/onboarding');
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();