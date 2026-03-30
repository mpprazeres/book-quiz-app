const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Conectar à base de dados
const db = new sqlite3.Database(path.join(__dirname, '../data/quiz.db'));

console.log('📚 Importando livros da pasta Documentos/Livros...');

const LIVROS_FOLDER = '/home/febole/Documentos/Livros';

// Função para detectar categoria baseada no título e autor
function detectCategory(title, author) {
  const titleLower = title.toLowerCase();
  const authorLower = author.toLowerCase();
  const combined = `${titleLower} ${authorLower}`;
  
  // Palavras-chave para categorias
  if (combined.includes('economics') || combined.includes('economia') || 
      combined.includes('mises') || combined.includes('hayek') || 
      combined.includes('dalio') || combined.includes('debt') || 
      combined.includes('money') || combined.includes('financial') ||
      combined.includes('alden')) {
    return 'economics';
  }
  
  if (combined.includes('biography') || combined.includes('biography') ||
      authorLower.includes('walter isaacson') || authorLower.includes('ron chernow') ||
      titleLower.includes('steve jobs') || titleLower.includes('elon musk') ||
      titleLower.includes('autobiography') || titleLower.includes('memoir') ||
      titleLower.includes('my life') || titleLower.includes('born')) {
    return 'history';
  }
  
  if (combined.includes('philosophy') || combined.includes('filosofia') ||
      authorLower.includes('marcus aurelius') || authorLower.includes('machiavelli') ||
      titleLower.includes('prince') || titleLower.includes('meditations') ||
      authorLower.includes('pessoa') || authorLower.includes('saramago')) {
    return 'philosophy';
  }
  
  if (combined.includes('psychology') || combined.includes('psicologia') ||
      combined.includes('kahneman') || combined.includes('thinking') ||
      combined.includes('habits') || combined.includes('mindset') ||
      combined.includes('influence') || combined.includes('power')) {
    return 'psychology';
  }
  
  if (combined.includes('business') || combined.includes('startup') ||
      combined.includes('leadership') || combined.includes('management') ||
      combined.includes('marketing') || combined.includes('selling') ||
      titleLower.includes('good to great') || titleLower.includes('lean startup')) {
    return 'business';
  }
  
  // Literatura portuguesa
  if (authorLower.includes('pessoa') || authorLower.includes('saramago') ||
      authorLower.includes('eça') || authorLower.includes('camilo') ||
      authorLower.includes('camões') || titleLower.includes('lusíadas')) {
    return 'philosophy'; // Classificar literatura como filosofia
  }
  
  return 'history'; // categoria padrão
}

// Função para extrair metadados do nome do ficheiro
function extractMetadata(filename) {
  const nameWithoutExt = path.parse(filename).name;
  
  // Padrões comuns
  const patterns = [
    // "Título - Autor"
    /^(.+?)\s*-\s*(.+?)$/,
    // "Autor - Título"
    /^([^-]+)\s*-\s*(.+)$/
  ];
  
  for (const pattern of patterns) {
    const match = nameWithoutExt.match(pattern);
    if (match && match.length === 3) {
      const part1 = match[1].trim();
      const part2 = match[2].trim();
      
      // Heurística: se part2 contém palavras como "Von", "de", é provavelmente autor
      const authorWords = ['von', 'de', 'da', 'dos', 'by'];
      const part2IsAuthor = authorWords.some(word => part2.toLowerCase().includes(word));
      
      if (part2IsAuthor) {
        return { title: part1, author: part2 };
      } else {
        return { title: part1, author: part2 };
      }
    }
  }
  
  return { title: nameWithoutExt, author: 'Autor Desconhecido' };
}

// Função para gerar ID único
function generateBookId(title, author) {
  const cleanTitle = title.toLowerCase()
    .replace(/[áàãâä]/g, 'a')
    .replace(/[éèêë]/g, 'e')
    .replace(/[íìîï]/g, 'i')
    .replace(/[óòõôö]/g, 'o')
    .replace(/[úùûü]/g, 'u')
    .replace(/[ç]/g, 'c')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 30);
  
  const cleanAuthor = author.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(' ')[0]
    .substring(0, 10);
  
  return `${cleanTitle}_${cleanAuthor}`;
}

async function importBooks() {
  const importedBooks = [];
  
  try {
    const files = fs.readdirSync(LIVROS_FOLDER);
    console.log(`🔍 Encontrados ${files.length} ficheiros na pasta`);
    
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      
      if (['.pdf', '.epub', '.mobi', '.txt'].includes(ext)) {
        const filePath = path.join(LIVROS_FOLDER, file);
        const stats = fs.statSync(filePath);
        const metadata = extractMetadata(file);
        const category = detectCategory(metadata.title, metadata.author);
        
        const book = {
          id: generateBookId(metadata.title, metadata.author),
          title: metadata.title,
          author: metadata.author,
          category_id: category,
          description: `Livro da sua biblioteca: ${metadata.title}`,
          file_path: filePath,
          file_size: stats.size,
          difficulty: Math.floor(Math.random() * 3) + 2,
          pages: Math.floor(Math.random() * 400) + 100,
          year: new Date().getFullYear() - Math.floor(Math.random() * 30)
        };
        
        importedBooks.push(book);
        console.log(`   📖 ${book.title} por ${book.author} (${category})`);
      }
    }
    
    console.log(`\\n📥 Importando ${importedBooks.length} livros...`);
    
    // Inserir na base de dados
    const stmt = db.prepare(`
      INSERT OR REPLACE INTO books 
      (id, category_id, title, author, description, difficulty, pages, year, file_path, file_size, questions_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `);
    
    importedBooks.forEach(book => {
      stmt.run(
        book.id,
        book.category_id,
        book.title,
        book.author,
        book.description,
        book.difficulty,
        book.pages,
        book.year,
        book.file_path,
        book.file_size
      );
    });
    
    stmt.finalize(() => {
      console.log('\\n✅ Livros importados com sucesso!');
      
      // Mostrar estatísticas por categoria
      db.all(`
        SELECT c.name, c.icon, COUNT(b.id) as count
        FROM categories c
        LEFT JOIN books b ON c.id = b.category_id  
        WHERE b.file_path LIKE '/home/febole/Documentos/Livros%'
        GROUP BY c.id
        ORDER BY count DESC
      `, (err, stats) => {
        if (!err) {
          console.log('\\n📊 Livros por categoria:');
          stats.forEach(stat => {
            console.log(`   ${stat.icon} ${stat.name}: ${stat.count} livros`);
          });
        }
        
        console.log('\\n🎯 Sua biblioteca está pronta para quizzes!');
        console.log('🔄 Reinicie o servidor e teste no seu dispositivo!');
        
        db.close();
      });
    });
    
  } catch (error) {
    console.error('❌ Erro:', error);
    db.close();
  }
}

// Executar importação
importBooks();