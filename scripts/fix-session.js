const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

const SESSION_ID = 'session_1774876021698_rj5tp5m8i';
const USER_ID = 'user_1774876021703_vzq39qexc';

console.log(`🔧 Corrigindo dados para sessão: ${SESSION_ID}...\n`);

// Primeiro, marcar o onboarding como completo
db.run(
  'UPDATE users SET onboarding_completed = 1, selected_categories = ? WHERE session_id = ?',
  [JSON.stringify(['economics', 'philosophy', 'business']), SESSION_ID],
  function(err) {
    if (err) {
      console.error('❌ Erro ao actualizar utilizador:', err);
      return;
    }
    
    console.log(`✅ Utilizador actualizado: onboarding completo`);
    
    // Agora, marcar alguns livros como lidos
    const booksToMark = [
      'bureaucracy_ludwig',
      'principles_for_navigating_big__autor', 
      'the_prince_niccol',
      'meditations_aurelius',
      'atomic_habits_james',
      'good_to_great'
    ];
    
    console.log(`📚 Marcando ${booksToMark.length} livros como lidos...`);
    
    // Limpar livros existentes
    db.run('DELETE FROM user_books_read WHERE user_id = ?', [USER_ID], (err) => {
      if (err) {
        console.error('❌ Erro ao limpar livros:', err);
        return;
      }
      
      // Inserir novos livros
      const stmt = db.prepare('INSERT INTO user_books_read (user_id, book_id, marked_at) VALUES (?, ?, datetime("now"))');
      
      let completed = 0;
      booksToMark.forEach(bookId => {
        stmt.run(USER_ID, bookId, (err) => {
          completed++;
          if (err) {
            console.log(`   ❌ ${bookId}: erro`);
          } else {
            console.log(`   ✅ ${bookId}: marcado como lido`);
          }
          
          if (completed === booksToMark.length) {
            stmt.finalize();
            
            console.log(`\\n🎉 Setup completo para sessão ${SESSION_ID}!`);
            console.log('🔄 Recarregue a página no browser para ver os livros disponíveis.');
            
            db.close();
          }
        });
      });
    });
  }
);