const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔍 Verificando dados de sessão...\n');

// Verificar todos os utilizadores
console.log('👥 UTILIZADORES NA BASE DE DADOS:');
db.all('SELECT * FROM users ORDER BY created_at DESC LIMIT 10', (err, users) => {
  if (err) {
    console.error('❌ Erro ao ler utilizadores:', err);
    return;
  }
  
  if (users.length === 0) {
    console.log('❌ Nenhum utilizador encontrado!');
  } else {
    users.forEach(user => {
      const categories = user.selected_categories ? JSON.parse(user.selected_categories) : null;
      const completed = user.onboarding_completed ? '✅' : '❌';
      console.log(`   ${completed} ${user.id}`);
      console.log(`       Session: ${user.session_id}`);
      console.log(`       Onboarding: ${user.onboarding_completed ? 'COMPLETO' : 'PENDENTE'}`);
      console.log(`       Categorias: ${categories ? categories.join(', ') : 'NENHUMA'}`);
      console.log(`       Created: ${user.created_at}`);
      console.log('');
    });
  }
  
  // Verificar utilizadores com livros marcados
  console.log('📚 UTILIZADORES COM LIVROS MARCADOS:');
  db.all(`
    SELECT u.id, u.session_id, u.onboarding_completed, 
           COUNT(ub.book_id) as books_read_count
    FROM users u
    LEFT JOIN user_books ub ON u.id = ub.user_id AND ub.read_status = 1
    GROUP BY u.id
    HAVING books_read_count > 0
  `, (err, userBooks) => {
    if (err) {
      console.error('❌ Erro ao verificar livros:', err);
      return;
    }
    
    if (userBooks.length === 0) {
      console.log('❌ Nenhum utilizador tem livros marcados como lidos!');
    } else {
      userBooks.forEach(ub => {
        console.log(`   📖 ${ub.id}: ${ub.books_read_count} livros lidos`);
      });
    }
    
    // Verificar a tabela user_books directamente
    console.log('\n📋 TABELA USER_BOOKS:');
    db.all('SELECT * FROM user_books WHERE read_status = 1 LIMIT 10', (err, readBooks) => {
      if (err) {
        console.error('❌ Erro ao ler user_books:', err);
        db.close();
        return;
      }
      
      if (readBooks.length === 0) {
        console.log('❌ Nenhum livro marcado como lido na tabela user_books!');
      } else {
        readBooks.forEach(rb => {
          console.log(`   ✅ User ${rb.user_id} → Book ${rb.book_id} (lido)`);
        });
      }
      
      console.log(`\\nTotal entries: ${readBooks.length}`);
      db.close();
    });
  });
});