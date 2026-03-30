const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔍 Verificando tabela user_books_read...\n');

// Verificar estrutura da tabela
db.all("PRAGMA table_info(user_books_read)", (err, columns) => {
  if (err) {
    console.error('❌ Erro ao ler estrutura:', err);
    return;
  }
  
  console.log('📋 ESTRUTURA DA TABELA user_books_read:');
  columns.forEach(col => {
    console.log(`   ${col.name} (${col.type})`);
  });
  
  // Verificar dados na tabela
  console.log('\n📚 DADOS NA TABELA:');
  db.all('SELECT * FROM user_books_read ORDER BY user_id', (err, rows) => {
    if (err) {
      console.error('❌ Erro ao ler dados:', err);
      return;
    }
    
    if (rows.length === 0) {
      console.log('❌ Tabela está vazia!');
    } else {
      console.log(`✅ ${rows.length} entradas encontradas:`);
      rows.forEach(row => {
        console.log(`   📖 User: ${row.user_id} → Book: ${row.book_id}`);
      });
    }
    
    // Verificar quantos utilizadores têm livros
    console.log('\n📊 RESUMO POR UTILIZADOR:');
    db.all(`
      SELECT u.id, u.session_id, u.onboarding_completed, COUNT(ubr.book_id) as books_count
      FROM users u
      LEFT JOIN user_books_read ubr ON u.id = ubr.user_id
      GROUP BY u.id
      ORDER BY u.created_at DESC
      LIMIT 5
    `, (err, summary) => {
      if (err) {
        console.error('❌ Erro ao criar resumo:', err);
        return;
      }
      
      summary.forEach(s => {
        const status = s.onboarding_completed ? '✅' : '❌';
        console.log(`   ${status} ${s.id}: ${s.books_count} livros`);
        console.log(`       Session: ${s.session_id.substring(0, 20)}...`);
      });
      
      db.close();
    });
  });
});