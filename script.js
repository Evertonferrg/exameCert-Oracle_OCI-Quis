// Variáveis e elementos do DOM
const startOrderedButton = document.getElementById("start-ordered");
const startRandomButton = document.getElementById("start-random");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-button");
const endQuizButton = document.getElementById("end-quiz-button");
const scoreText = document.getElementById("score-text");
const restartButton = document.getElementById("restart-button");
const reviewWrongButton = document.getElementById("review-wrong-button");
const numQuestionsInput = document.getElementById("num-questions");

let currentQuestionIndex = 0;
let shuffledQuestions = [];
let score = 0;
let wrongAnswers = [];

// O array 'questions' deve ser carregado do arquivo questions.js
// Verifique se o <script src="questions.js"></script> está no seu HTML antes do script.js

// Eventos de clique para os botões de iniciar
startOrderedButton.addEventListener("click", () => startQuiz(false));
startRandomButton.addEventListener("click", () => startQuiz(true));

// Botões de navegação
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  setNextQuestion();
});
endQuizButton.addEventListener("click", showResult);
restartButton.addEventListener("click", restartQuiz);
reviewWrongButton.addEventListener("click", reviewWrongAnswers);

// Inicia o quiz
function startQuiz(isRandom) {
  const numQuestions = parseInt(numQuestionsInput.value);

  if (isNaN(numQuestions) || numQuestions <= 0) {
    alert('Por favor, digite um número válido de perguntas.');
    return;
  }

  score = 0;
  wrongAnswers = [];

  let questionsToUse = [...questions]; 
  
  if (isRandom) {
    questionsToUse.sort(() => Math.random() - 0.5);
  }

  shuffledQuestions = questionsToUse.slice(0, numQuestions);

  if (shuffledQuestions.length === 0) {
    alert('Não há perguntas suficientes para o número selecionado.');
    restartQuiz();
    return;
  }

  currentQuestionIndex = 0;
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

// Mostra a pergunta atual
function showQuestion() {
  resetState();

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  questionCounter.textContent = `Pergunta ${currentQuestionIndex + 1} de ${shuffledQuestions.length}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("w-full", "bg-gray-200", "hover:bg-gray-300", "py-2", "rounded-lg", "block");
    
    if (answer.correct) {
      button.dataset.correct = "true";
    }

    button.addEventListener("click", () => selectAnswer(answer, button));
    answerButtons.appendChild(button);
  });
}

// Reseta o estado da tela do quiz
function resetState() {
  nextButton.classList.add("hidden");
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

// Lógica ao selecionar uma resposta
function selectAnswer(answer, button) {
  const correct = answer.correct;

  if (correct) {
    score++;
    button.classList.add('bg-green-400');
  } else {
    button.classList.add('bg-red-400');
    wrongAnswers.push(shuffledQuestions[currentQuestionIndex]);

    const correctAnswerBtn = Array.from(answerButtons.children).find(btn => btn.dataset.correct === "true");
    if (correctAnswerBtn) {
      correctAnswerBtn.classList.add("correct-answer");
    }
  }

  Array.from(answerButtons.children).forEach((btn) => {
    btn.disabled = true;
  });

  if (shuffledQuestions.length > currentQuestionIndex + 1) {
    nextButton.classList.remove("hidden");
  } else {
    showResult();
  }
}

// Define a próxima pergunta
function setNextQuestion() {
  if (currentQuestionIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Mostra o resultado final
function showResult() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreText.textContent = `Você acertou ${score} de ${shuffledQuestions.length} perguntas!`;
  
  if (wrongAnswers.length > 0) {
    reviewWrongButton.classList.remove('hidden');
  } else {
    reviewWrongButton.classList.add('hidden');
  }
}

// Reinicia o quiz
function restartQuiz() {
  resultScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
}

// Inicia a revisão das respostas erradas
function reviewWrongAnswers() {
  shuffledQuestions = wrongAnswers;
  currentQuestionIndex = 0;
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  
  // Assegura que o botão "Próxima" leve de volta ao resultado após a revisão
  nextButton.removeEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
  });
  nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
      showQuestion();
    } else {
      showResult(); // Retorna para o resultado após a revisão
    }
  });

  showQuestion();
}