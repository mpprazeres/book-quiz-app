const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('📚 Importando livros da pasta...');

// Configuração de pastas para procurar livros
const BOOK_FOLDERS = [
  '~/.openclaw/workspace/books',
  '~/.openclaw/workspace/livros',
  '~/.openclaw/workspace/library',
  '~/.openclaw/workspace/biblioteca',
  '~/.openclaw/workspace'
];

// Extensões de livros suportadas
const BOOK_EXTENSIONS = ['.pdf', '.epub', '.mobi', '.txt', '.azw', '.azw3', '.fb2'];

// Função para expandir ~ para home directory
function expandPath(filePath) {
  if (filePath.startsWith('~/')) {
    return path.join(require('os').homedir(), filePath.slice(2));
  }
  return filePath;
}

// Função para detectar categoria baseada no nome do ficheiro/pasta
function detectCategory(bookPath, filename) {
  const fullPath = bookPath.toLowerCase();
  const name = filename.toLowerCase();
  
  // Palavras-chave para categorias
  const categoryKeywords = {
    economics: ['economic', 'economia', 'financial', 'market', 'capitalism', 'mises', 'hayek', 'smith', 'sowell'],
    philosophy: ['philosophy', 'filosofia', 'ethics', 'ética', 'plato', 'aristotle', 'aurelius', 'stoic'],
    psychology: ['psychology', 'psicologia', 'cognitive', 'behavior', 'kahneman', 'cialdini', 'flow'],
    business: ['business', 'negócios', 'management', 'gestão', 'leadership', 'startup', 'collins'],
    technology: ['tech', 'tecnologia', 'programming', 'code', 'digital', 'computer', 'software'],
    history: ['history', 'história', 'historical', 'harari', 'diamond', 'sapiens', 'guns']
  };
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(keyword => fullPath.includes(keyword) || name.includes(keyword))) {
      return category;
    }
  }
  
  return 'business'; // categoria padrão
}

// Função para extrair metadados do nome do ficheiro
function extractBookMetadata(filename, filePath) {
  const nameWithoutExt = path.parse(filename).name;
  
  // Padrões comuns de nomes de ficheiros
  const patterns = [
    // "Título - Autor"
    /^(.+?)\s*-\s*(.+?)$/,
    // "Autor - Título" 
    /^(.+?)\s*-\s*(.+?)$/,
    // Só título (autor desconhecido)
    /^(.+)$/
  ];
  
  for (const pattern of patterns) {
    const match = nameWithoutExt.match(pattern);
    if (match) {
      if (match.length === 3) {
        // Tentar determinar qual é título vs autor
        const part1 = match[1].trim();
        const part2 = match[2].trim();
        
        // Se uma parte tem palavras como "von", "de", é provavelmente autor
        const authorWords = ['von', 'de', 'da', 'dos', 'van', 'mc', 'mac'];
        const part1IsAuthor = authorWords.some(word => part1.toLowerCase().includes(word));
        const part2IsAuthor = authorWords.some(word => part2.toLowerCase().includes(word));
        
        if (part1IsAuthor && !part2IsAuthor) {
          return { title: part2, author: part1 };
        } else if (part2IsAuthor && !part1IsAuthor) {
          return { title: part1, author: part2 };
        } else {
          // Padrão padrão: assume primeiro é título
          return { title: part1, author: part2 };
        }
      } else {
        return { title: match[1].trim(), author: 'Autor Desconhecido' };
      }
    }
  }
  
  return { title: nameWithoutExt, author: 'Autor Desconhecido' };
}

// Função para gerar ID único para livro
function generateBookId(title, author) {
  const cleanTitle = title.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 30);
  
  const cleanAuthor = author.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(' ')[0] // primeiro nome
    .substring(0, 10);
  
  return `${cleanTitle}_${cleanAuthor}`;
}

// Função principal para procurar e importar livros
async function importBooks() {
  const foundBooks = [];
  
  console.log('🔍 Procurando livros nas pastas...');
  
  for (const folder of BOOK_FOLDERS) {
    const expandedPath = expandPath(folder);
    
    try {
      if (fs.existsSync(expandedPath)) {
        const files = fs.readdirSync(expandedPath, { withFileTypes: true });
        
        for (const file of files) {
          if (file.isFile()) {
            const ext = path.extname(file.name).toLowerCase();
            
            if (BOOK_EXTENSIONS.includes(ext)) {
              const filePath = path.join(expandedPath, file.name);
              const metadata = extractBookMetadata(file.name, filePath);
              const category = detectCategory(filePath, file.name);
              
              const book = {
                id: generateBookId(metadata.title, metadata.author),
                title: metadata.title,
                author: metadata.author,
                category_id: category,
                file_path: filePath,
                file_size: fs.statSync(filePath).size,
                difficulty: Math.floor(Math.random() * 3) + 2, // 2-4
                pages: Math.floor(Math.random() * 400) + 100, // estimativa
                year: new Date().getFullYear() - Math.floor(Math.random() * 30), // estimativa
                description: `Livro importado automaticamente: ${metadata.title}`
              };
              
              foundBooks.push(book);
              console.log(`   📖 Encontrado: ${book.title} por ${book.author} (${category})`);
            }
          }
        }
      }
    } catch (error) {
      console.log(`   ⚠️  Pasta não acessível: ${expandedPath}`);
    }
  }
  
  if (foundBooks.length === 0) {
    console.log('\\n❌ Nenhum livro encontrado nas pastas configuradas.');
    console.log('\\n📂 Para adicionar livros:');
    console.log('   1. Cria a pasta: mkdir ~/.openclaw/workspace/books');
    console.log('   2. Adiciona ficheiros PDF/EPUB/TXT com nomes como:');
    console.log('      - "Bureaucracy - Ludwig von Mises.pdf"');
    console.log('      - "Thinking Fast and Slow - Daniel Kahneman.epub"');
    console.log('   3. Executa novamente: npm run import-books');
    return;
  }
  
  console.log(`\n📥 Importando ${foundBooks.length} livros para a base de dados...`);
  
  // Inserir livros na base de dados
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO books 
    (id, category_id, title, author, description, difficulty, pages, year, file_path, file_size, questions_count)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `);
  
  foundBooks.forEach(book => {
    stmt.run(
      book.id,
      book.category_id,
      book.title,
      book.author,
      book.description,
      book.difficulty,
      book.pages,
      book.year,
      book.file_path || null,
      book.file_size || null
    );
  });
  
  stmt.finalize(() => {
    console.log('\\n✅ Livros importados com sucesso!');
    console.log('\\n📊 Resumo por categoria:');
    
    db.all(`
      SELECT c.name, c.icon, COUNT(b.id) as count
      FROM categories c
      LEFT JOIN books b ON c.id = b.category_id
      GROUP BY c.id
      ORDER BY count DESC
    `, (err, stats) => {
      if (!err) {
        stats.forEach(stat => {
          console.log(`   ${stat.icon} ${stat.name}: ${stat.count} livros`);
        });
      }
      
      console.log('\\n🎯 Próximos passos:');
      console.log('   1. Reinicia o servidor');
      console.log('   2. Vai ao onboarding e seleciona as categorias');
      console.log('   3. Marca os livros importados como lidos');
      console.log('   4. Começa a fazer quizzes!');
      
      db.close();
    });
  });
}

// Executar importação
importBooks().catch(console.error);