const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('🔍 Verificando estrutura da base de dados...\n');

// Listar todas as tabelas
db.all("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name", (err, tables) => {
  if (err) {
    console.error('❌ Erro ao ler tabelas:', err);
    return;
  }
  
  console.log('📋 TABELAS EXISTENTES:');
  tables.forEach(table => {
    console.log(`   📁 ${table.name}`);
  });
  
  console.log(`\nTotal: ${tables.length} tabelas\n`);
  
  // Verificar estrutura de cada tabela importante
  const importantTables = ['users', 'user_books', 'books', 'questions'];
  
  let completed = 0;
  importantTables.forEach(tableName => {
    db.all(`PRAGMA table_info(${tableName})`, (err, columns) => {
      completed++;
      
      if (err) {
        console.log(`❌ Tabela ${tableName}: NÃO EXISTE`);
      } else {
        console.log(`✅ Tabela ${tableName}:`);
        columns.forEach(col => {
          console.log(`     ${col.name} (${col.type})`);
        });
        console.log('');
      }
      
      if (completed === importantTables.length) {
        db.close();
      }
    });
  });
});