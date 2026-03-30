const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔧 Corrigindo TODAS as sessões para bypass do onboarding...\n');

// Marcar TODOS os utilizadores como tendo completado o onboarding
db.run(
  `UPDATE users 
   SET onboarding_completed = 1, 
       selected_categories = ? 
   WHERE onboarding_completed = 0 OR selected_categories IS NULL`,
  [JSON.stringify(['economics', 'philosophy', 'business'])],
  function(err) {
    if (err) {
      console.error('❌ Erro ao actualizar utilizadores:', err);
      return;
    }
    
    console.log(`✅ ${this.changes} utilizadores actualizados`);
    
    // Agora marcar alguns livros principais para TODOS os utilizadores
    const mainBooks = [
      'the_prince_niccol',
      'meditations_aurelius', 
      'atomic_habits_james',
      'good_to_great'
    ];
    
    // Obter todos os utilizadores
    db.all('SELECT id FROM users', (err, users) => {
      if (err) {
        console.error('❌ Erro ao obter utilizadores:', err);
        return;
      }
      
      console.log(`📚 Marcando livros para ${users.length} utilizadores...`);
      
      let completed = 0;
      users.forEach(user => {
        // Inserir livros principais para cada utilizador (ignore duplicates)
        const stmt = db.prepare(`
          INSERT OR IGNORE INTO user_books_read (user_id, book_id, marked_at) 
          VALUES (?, ?, datetime("now"))
        `);
        
        mainBooks.forEach(bookId => {
          stmt.run(user.id, bookId);
        });
        
        stmt.finalize((err) => {
          completed++;
          if (err) {
            console.log(`   ❌ ${user.id}: erro`);
          } else {
            console.log(`   ✅ ${user.id}: ${mainBooks.length} livros adicionados`);
          }
          
          if (completed === users.length) {
            console.log(`\\n🎉 Setup global completo!`);
            console.log('🔄 Todos os utilizadores agora têm livros disponíveis.');
            console.log('📱 Recarrega qualquer sessão para ver os livros.');
            
            db.close();
          }
        });
      });
    });
  }
);