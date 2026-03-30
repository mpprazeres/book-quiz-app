const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔍 Debugando base de dados...\n');

// Verificar livros
console.log('📚 LIVROS NA BASE DE DADOS:');
db.all('SELECT id, title, author, category_id, questions_count FROM books', (err, books) => {
  if (err) {
    console.error('❌ Erro ao ler livros:', err);
    return;
  }
  
  if (books.length === 0) {
    console.log('❌ PROBLEMA: Nenhum livro encontrado na base de dados!');
  } else {
    books.forEach(book => {
      console.log(`   📖 ${book.title} - ${book.author} (${book.category_id}) [${book.questions_count} perguntas]`);
    });
  }
  
  console.log(`\nTotal: ${books.length} livros\n`);
  
  // Verificar categorias
  console.log('🏷️ CATEGORIAS:');
  db.all('SELECT id, name FROM categories', (err, categories) => {
    if (err) {
      console.error('❌ Erro ao ler categorias:', err);
      return;
    }
    
    categories.forEach(cat => {
      console.log(`   ${cat.id}: ${cat.name}`);
    });
    
    console.log(`\nTotal: ${categories.length} categorias\n`);
    
    // Verificar perguntas
    console.log('❓ PERGUNTAS POR LIVRO:');
    db.all(`
      SELECT b.title, b.author, COUNT(q.id) as question_count 
      FROM books b 
      LEFT JOIN questions q ON b.id = q.book_id 
      GROUP BY b.id
    `, (err, stats) => {
      if (err) {
        console.error('❌ Erro ao contar perguntas:', err);
        return;
      }
      
      stats.forEach(stat => {
        const status = stat.question_count > 0 ? '✅' : '❌';
        console.log(`   ${status} ${stat.title} - ${stat.question_count} perguntas`);
      });
      
      const booksWithQuestions = stats.filter(s => s.question_count > 0).length;
      console.log(`\n📊 Livros com perguntas: ${booksWithQuestions}/${stats.length}`);
      
      db.close();
    });
  });
});