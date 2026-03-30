const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔧 Atualizando tabela de livros para suportar ficheiros...');

db.serialize(() => {
  // Adicionar colunas para informação do ficheiro
  db.run(`
    ALTER TABLE books ADD COLUMN file_path TEXT
  `, (err) => {
    if (err && !err.message.includes('duplicate column')) {
      console.error('Erro ao adicionar file_path:', err.message);
    }
  });
  
  db.run(`
    ALTER TABLE books ADD COLUMN file_size INTEGER
  `, (err) => {
    if (err && !err.message.includes('duplicate column')) {
      console.error('Erro ao adicionar file_size:', err.message);
    }
  });
  
  db.run(`
    ALTER TABLE books ADD COLUMN imported_at DATETIME DEFAULT CURRENT_TIMESTAMP
  `, (err) => {
    if (err && !err.message.includes('duplicate column')) {
      console.error('Erro ao adicionar imported_at:', err.message);
    }
  });
  
  console.log('✅ Tabela atualizada para suportar ficheiros!');
  
  console.log('\n📂 Para importar livros:');
  console.log('   1. Cria pasta: mkdir ~/.openclaw/workspace/books');
  console.log('   2. Adiciona ficheiros PDF/EPUB com nomes como:');
  console.log('      "Título do Livro - Nome do Autor.pdf"');
  console.log('   3. Executa: npm run import-books');
  
  db.close();
});