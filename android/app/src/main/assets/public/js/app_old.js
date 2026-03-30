class BookQuizApp {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.startTime = null;
        this.timerInterval = null;
        this.consecutiveCorrect = 0;
        this.stars = 0;
        this.questionSubmitted = false;
        this.currentAnswer = null;
        
        this.init();
    }

    init() {
        this.loadBooks();
        this.bindEvents();
    }

    bindEvents() {
        // Home screen events
        document.addEventListener('click', (e) => {
            // Verificar se clicou no card ou em um elemento filho
            let target = e.target;
            while (target && !target.classList.contains('book-card')) {
                target = target.parentElement;
            }
            
            if (target && target.classList.contains('book-card')) {
                const bookId = target.dataset.bookId;
                console.log('Iniciando quiz para livro:', bookId);
                this.startQuiz(bookId);
            }
        });

        // Quiz events
        document.getElementById('submitButton').addEventListener('click', () => {
            this.submitAnswer();
        });
        
        document.getElementById('nextButton').addEventListener('click', () => {
            this.nextQuestion();
        });

        document.getElementById('quitQuiz').addEventListener('click', () => {
            this.quitQuiz();
        });

        // Results events
        document.getElementById('retryQuiz').addEventListener('click', () => {
            if (this.currentQuiz) {
                this.startQuiz(this.currentQuiz.bookId);
            }
        });

        document.getElementById('backToHome').addEventListener('click', () => {
            this.showScreen('homeScreen');
        });

        // Tab navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-btn')) {
                this.switchTab(e.target.dataset.tab);
            }
        });

        // Option selection
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('option') || e.target.parentElement.classList.contains('option')) {
                const option = e.target.classList.contains('option') ? e.target : e.target.parentElement;
                this.selectOption(option);
            }
        });
    }

    async loadBooks() {
        try {
            const response = await fetch('/api/books');
            const books = await response.json();
            
            const booksList = document.getElementById('booksList');
            booksList.innerHTML = '';
            
            books.forEach(book => {
                const bookCard = document.createElement('div');
                bookCard.className = 'book-card';
                bookCard.dataset.bookId = book.id;
                
                bookCard.innerHTML = `
                    <h3>${book.title}</h3>
                    <p class="author">por ${book.author}</p>
                    <p class="description">${book.description}</p>
                `;
                
                booksList.appendChild(bookCard);
            });
        } catch (error) {
            console.error('Erro ao carregar livros:', error);
        }
    }

    async startQuiz(bookId) {
        this.showLoading(true);
        
        try {
            const response = await fetch(`/api/quiz/${bookId}`);
            const quiz = await response.json();
            
            if (quiz.error) {
                alert('Erro: ' + quiz.error);
                return;
            }
            
            this.currentQuiz = quiz;
            this.currentQuestionIndex = 0;
            this.answers = {};
            this.startTime = Date.now();
            this.consecutiveCorrect = 0;
            this.stars = 0;
            this.questionSubmitted = false;
            this.currentAnswer = null;
            
            this.showScreen('quizScreen');
            this.startTimer();
            this.displayQuestion();
            
        } catch (error) {
            console.error('Erro ao carregar quiz:', error);
            alert('Erro ao carregar quiz. Tente novamente.');
        } finally {
            this.showLoading(false);
        }
    }

    displayQuestion() {
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        
        // Reset state
        this.questionSubmitted = false;
        this.currentAnswer = null;
        
        // Atualizar cabeçalho
        this.updateProgress();
        
        // Exibir pergunta (remover numeração se existir)
        let questionText = question.question;
        // Remover padrões como "Questão 53 sobre..." ou "Pergunta adicional 95:"
        questionText = questionText.replace(/^(Questão \d+|Pergunta adicional \d+)[^:]*:\s*/i, '');
        document.getElementById('questionText').textContent = questionText;
        
        // Limpar e criar opções
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';
        
        const labels = ['A', 'B', 'C', 'D'];
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.dataset.value = labels[index].toLowerCase();
            
            optionDiv.innerHTML = `
                <span class="option-label">${labels[index]}</span>
                ${option}
            `;
            
            optionsContainer.appendChild(optionDiv);
        });
        
        // Reset buttons and context
        document.getElementById('submitButton').style.display = 'inline-flex';
        document.getElementById('submitButton').disabled = true;
        document.getElementById('nextButton').style.display = 'none';
        document.getElementById('contextPanel').classList.remove('show');
    }

    selectOption(optionElement) {
        if (this.questionSubmitted) return; // Não permitir mudanças após submissão
        
        // Remover seleção anterior
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Selecionar nova opção
        optionElement.classList.add('selected');
        
        // Salvar resposta temporária
        this.currentAnswer = optionElement.dataset.value;
        
        // Habilitar botão submit
        document.getElementById('submitButton').disabled = false;
    }

    submitAnswer() {
        if (!this.currentAnswer || this.questionSubmitted) return;
        
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        const questionId = question.id;
        const isCorrect = this.currentAnswer === question.correctAnswer;
        
        // Marcar como submetida
        this.questionSubmitted = true;
        this.answers[questionId] = this.currentAnswer;
        
        // Desabilitar todas as opções
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.add('disabled');
        });
        
        // Mostrar resultado visual
        this.showAnswerFeedback(isCorrect, question);
        
        // Atualizar contadores
        if (isCorrect) {
            this.consecutiveCorrect++;
            // Verificar se ganhou estrela
            if (this.consecutiveCorrect > 0 && this.consecutiveCorrect % 5 === 0) {
                this.stars++;
                setTimeout(() => this.showStarAnimation(), 500); // Delay para mostrar feedback primeiro
            }
        } else {
            this.consecutiveCorrect = 0; // Reset consecutivos
        }
        
        this.updateProgress();
        
        // Mostrar botão próxima
        document.getElementById('submitButton').style.display = 'none';
        document.getElementById('nextButton').style.display = 'inline-flex';
        document.getElementById('nextButton').textContent = this.currentQuestionIndex === this.currentQuiz.questions.length - 1 ? 'Finalizar' : 'Próxima';
    }

    showAnswerFeedback(isCorrect, question) {
        const labels = ['a', 'b', 'c', 'd'];
        
        // Marcar resposta correta
        const correctOption = document.querySelector(`[data-value="${question.correctAnswer}"]`);
        if (correctOption) {
            correctOption.classList.add('correct');
        }
        
        // Se errou, marcar a resposta errada e mostrar contexto
        if (!isCorrect) {
            const userOption = document.querySelector(`[data-value="${this.currentAnswer}"]`);
            if (userOption) {
                userOption.classList.add('incorrect');
            }
            
            // Mostrar contexto
            this.showContext(question);
        }
    }

    async showContext(question) {
        try {
            // Buscar contexto da pergunta via API
            const response = await fetch(`/api/question/${question.id}/context`);
            const contextData = await response.json();
            
            const contextPanel = document.getElementById('contextPanel');
            const contextText = document.getElementById('contextText');
            const referenceText = document.getElementById('referenceText');
            
            contextText.textContent = contextData.context;
            referenceText.textContent = `Referência: ${contextData.reference}`;
            
            contextPanel.classList.add('show');
        } catch (error) {
            console.error('Erro ao buscar contexto:', error);
        }
    }

    showStarAnimation() {
        const overlay = document.getElementById('starOverlay');
        overlay.classList.add('active');
        
        // Remover após 2 segundos
        setTimeout(() => {
            overlay.classList.remove('active');
        }, 2000);
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.currentQuiz.questions.length) {
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }

    async finishQuiz() {
        this.showLoading(true);
        clearInterval(this.timerInterval);
        
        const timeSpent = Math.floor((Date.now() - this.startTime) / 1000);
        
        try {
            const response = await fetch(`/api/quiz/${this.currentQuiz.bookId}/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    answers: this.answers,
                    timeSpent
                })
            });
            
            const results = await response.json();
            this.displayResults(results);
            
        } catch (error) {
            console.error('Erro ao submeter quiz:', error);
            alert('Erro ao processar resultados. Tente novamente.');
        } finally {
            this.showLoading(false);
        }
    }

    displayResults(results) {
        this.showScreen('resultsScreen');
        
        // Score principal
        document.getElementById('finalScore').textContent = results.score + '%';
        document.getElementById('correctCount').textContent = results.correct;
        document.getElementById('totalCount').textContent = results.total;
        document.getElementById('finalStars').textContent = '⭐ ' + results.stars;
        document.getElementById('timeSpent').textContent = this.formatTime(results.timeSpent);
        
        // Status de aprovação
        const passStatus = document.getElementById('passStatus');
        passStatus.textContent = results.passed ? '🎉 Aprovado!' : '😔 Reprovado';
        passStatus.className = results.passed ? 'passed' : 'failed';
        
        // Mensagem de resumo
        const summaryMessage = document.getElementById('summaryMessage');
        if (results.passed) {
            summaryMessage.innerHTML = `
                <strong>Parabéns!</strong> Você demonstrou excelente compreensão do livro. 
                Você acertou ${results.correct} de ${results.total} perguntas (${results.score}%), 
                conquistando ${results.stars} estrelas! 🌟
            `;
        } else {
            summaryMessage.innerHTML = `
                Você acertou ${results.correct} de ${results.total} perguntas (${results.score}%). 
                Para ser aprovado, você precisa de pelo menos 90%. 
                Não desista! Revise o conteúdo e tente novamente. 💪
            `;
        }
        
        // Resultados detalhados
        this.displayDetailedResults(results.results);
        this.displayIncorrectAnswers(results.results.filter(r => !r.isCorrect));
    }

    displayDetailedResults(results) {
        const container = document.getElementById('detailedResults');
        container.innerHTML = '';
        
        results.forEach((result, index) => {
            const item = document.createElement('div');
            item.className = `result-item ${result.isCorrect ? 'correct' : 'incorrect'}`;
            
            item.innerHTML = `
                <div class="result-icon ${result.isCorrect ? 'correct' : 'incorrect'}">
                    ${result.isCorrect ? '✓' : '✗'}
                </div>
                <div class="result-question">
                    Pergunta ${index + 1}: ${result.question}
                </div>
                <div class="result-score">
                    ${result.isCorrect ? 'Correto' : 'Incorreto'}
                </div>
            `;
            
            container.appendChild(item);
        });
    }

    displayIncorrectAnswers(incorrectResults) {
        const container = document.getElementById('incorrectAnswers');
        container.innerHTML = '';
        
        if (incorrectResults.length === 0) {
            container.innerHTML = '<p class="summary-text">🎉 Perfeito! Você não errou nenhuma pergunta!</p>';
            return;
        }
        
        incorrectResults.forEach((result, index) => {
            const item = document.createElement('div');
            item.className = 'incorrect-item';
            
            const correctLabel = this.getOptionLabel(result.correctAnswer);
            const userLabel = this.getOptionLabel(result.userAnswer);
            
            item.innerHTML = `
                <div class="incorrect-question">
                    Pergunta ${this.getOriginalQuestionNumber(result)}: ${result.question}
                </div>
                
                <div class="answer-comparison">
                    <div class="answer-line">
                        <span class="answer-label">Sua resposta:</span>
                        <span class="answer-text incorrect">${userLabel} - ${this.getOptionText(result.questionId, result.userAnswer)}</span>
                    </div>
                    <div class="answer-line">
                        <span class="answer-label">Resposta correta:</span>
                        <span class="answer-text correct">${correctLabel} - ${this.getOptionText(result.questionId, result.correctAnswer)}</span>
                    </div>
                </div>
                
                <div class="explanation">
                    <strong>Explicação:</strong> ${result.explanation}<br>
                    <strong>Referência:</strong> ${result.reference}
                </div>
            `;
            
            container.appendChild(item);
        });
    }

    getOptionLabel(value) {
        const labels = { a: 'A', b: 'B', c: 'C', d: 'D' };
        return labels[value] || value;
    }

    getOptionText(questionId, optionValue) {
        const question = this.currentQuiz.questions.find(q => q.id == questionId);
        if (!question) return '';
        
        const optionIndex = { a: 0, b: 1, c: 2, d: 3 }[optionValue];
        return question.options[optionIndex] || '';
    }

    getOriginalQuestionNumber(result) {
        const questionIndex = this.currentQuiz.questions.findIndex(q => q.id == result.questionId);
        return questionIndex + 1;
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.currentQuiz.questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
        document.getElementById('questionNumber').textContent = `${this.currentQuestionIndex + 1}/${this.currentQuiz.questions.length}`;
        document.getElementById('stars').textContent = '⭐ ' + this.stars;
        document.getElementById('consecutive').textContent = this.consecutiveCorrect;
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            document.getElementById('timer').textContent = this.formatTime(elapsed);
        }, 1000);
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    quitQuiz() {
        if (confirm('Tem certeza que deseja sair do quiz? Seu progresso será perdido.')) {
            clearInterval(this.timerInterval);
            this.showScreen('homeScreen');
        }
    }

    switchTab(tabName) {
        // Atualizar botões
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Atualizar conteúdo
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetTab = document.getElementById(tabName + 'Tab');
        if (targetTab) {
            targetTab.classList.add('active');
        }
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }
}

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', () => {
    new BookQuizApp();
});