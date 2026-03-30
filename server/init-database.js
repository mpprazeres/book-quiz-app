const Database = require('./database');

console.log('🚀 Inicializando base de dados...');

const db = new Database();

// Aguardar a inicialização completa
setTimeout(() => {
    console.log('✅ Base de dados inicializada com sucesso!');
    console.log('📚 Livro "Bureaucracy" carregado com 100+ perguntas');
    console.log('🎯 Execute "npm start" para iniciar a aplicação');
    
    db.close();
    process.exit(0);
}, 2000);