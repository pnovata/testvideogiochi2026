// IMPORTANTE: Inserirai qui l'URL della Web App di Google che genererai seguendo le istruzioni
const GOOGLE_SCRIPT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzINrDZgHaaIQbQOxXQ6I8ZWZGfp2z-SNAC7Y-ftfT4dCyYRSFebU_fRgX5wea0jjJG/exec";

const quizData = [
  {
    question: "Qual è il videogioco più venduto di tutti i tempi?",
    answers: ["Minecraft", "Tetris", "Grand Theft Auto V", "Super Mario Bros."],
    correct: 0
  },
  {
    question: "A quale console appartiene la serie esclusiva Halo?",
    answers: ["PlayStation", "Nintendo", "Xbox", "SEGA"],
    correct: 2
  },
  {
    question: "In che anno è uscito il primo gioco dei Pokémon?",
    answers: ["1992", "1996", "1998", "2000"],
    correct: 1
  },
  {
    question: "Come si chiama il protagonista della serie 'The Legend of Zelda'?",
    answers: ["Zelda", "Ganon", "Navi", "Link"],
    correct: 3
  },
  {
    question: "Quale di questi giochi è un noto 'Battle Royale'?",
    answers: ["The Witcher 3", "Cyberpunk 2077", "Fortnite", "Red Dead Redemption 2"],
    correct: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;
let username = "";

// Elementi DOM
const elStartScreen = document.getElementById('start-screen');
const elQuizScreen = document.getElementById('quiz-screen');
const elEndScreen = document.getElementById('end-screen');

const btnStart = document.getElementById('start-btn');
const inputUsername = document.getElementById('username');

const textQuestion = document.getElementById('question-text');
const valProgress = document.getElementById('question-progress');
const valScore = document.getElementById('score-display');
const containerAnswers = document.getElementById('answers-container');
const fillProgress = document.getElementById('progress-fill');

const txtFinalScore = document.getElementById('final-score');
const btnRestart = document.getElementById('restart-btn');
const overlayLoading = document.getElementById('loading-overlay');
const alertSuccess = document.getElementById('success-message');

// EVENT LISTENERS
btnStart.addEventListener('click', startGame);
btnRestart.addEventListener('click', resetGame);

function startGame() {
  const name = inputUsername.value.trim();
  if(!name) {
    alert("Per favore, inserisci un Nickname per iniziare!");
    inputUsername.focus();
    return;
  }
  
  username = name;
  score = 0;
  currentQuestionIndex = 0;
  
  hideScreen(elStartScreen);
  showScreen(elQuizScreen);
  loadQuestion();
}

function loadQuestion() {
  const q = quizData[currentQuestionIndex];
  textQuestion.innerText = q.question;
  valProgress.innerText = `Domanda ${currentQuestionIndex + 1}/${quizData.length}`;
  valScore.innerText = `Punteggio: ${score}`;
  
  // Update progress bar
  const percent = ((currentQuestionIndex) / quizData.length) * 100;
  fillProgress.style.width = `${percent}%`;

  containerAnswers.innerHTML = '';

  q.answers.forEach((ans, index) => {
    const btn = document.createElement('button');
    btn.classList.add('answer-btn');
    btn.innerText = ans;
    btn.dataset.index = index;
    btn.addEventListener('click', handleAnswer);
    containerAnswers.appendChild(btn);
  });
}

function handleAnswer(e) {
  const selectedBtn = e.target;
  const selectedIndex = parseInt(selectedBtn.dataset.index);
  const correctIndex = quizData[currentQuestionIndex].correct;
  
  // Disable all buttons
  const buttons = containerAnswers.querySelectorAll('.answer-btn');
  buttons.forEach(b => b.disabled = true);

  if(selectedIndex === correctIndex) {
    selectedBtn.classList.add('correct');
    score += 100;
    valScore.innerText = `Punteggio: ${score}`;
  } else {
    selectedBtn.classList.add('wrong');
    // Highlight correct
    buttons[correctIndex].classList.add('correct');
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if(currentQuestionIndex < quizData.length) {
      loadQuestion();
    } else {
      endGame();
    }
  }, 1200);
}

function endGame() {
  hideScreen(elQuizScreen);
  showScreen(elEndScreen);
  
  const finalScoreVal = Math.round((score / (quizData.length * 100)) * 100); // in percentuale o assoluto
  txtFinalScore.innerText = score;
  fillProgress.style.width = '100%';

  sendDataToGoogleSheets(username, score);
}

function resetGame() {
  inputUsername.value = '';
  hideScreen(elEndScreen);
  showScreen(elStartScreen);
  alertSuccess.classList.add('hidden');
}

function hideScreen(screen) {
  screen.classList.remove('active');
  screen.classList.add('hidden');
}

function showScreen(screen) {
  screen.classList.remove('hidden');
  screen.classList.add('active');
}

// Invia dati al backend
async function sendDataToGoogleSheets(player, punteggio) {
  if (GOOGLE_SCRIPT_WEB_APP_URL === "INSERISCI_QUI_IL_TUO_URL_DI_GOOGLE_APPS_SCRIPT") {
    overlayLoading.classList.add('hidden');
    alertSuccess.classList.remove('hidden');
    alertSuccess.innerText = "ATTENZIONE: Hai giocato in locale, ma non hai ancora inserito l'URL di Google Apps Script in main.js. Segui le istruzioni!";
    return;
  }

  overlayLoading.style.display = 'flex';
  alertSuccess.classList.add('hidden');

    // Trasformiamo i dati in parametri per l'URL (es. ?name=Vale&score=100)
    const queryParams = new URLSearchParams({
      name: player,
      score: punteggio,
      date: new Date().toISOString()
    }).toString();

    // Creiamo il link finale
    const finalUrl = `${GOOGLE_SCRIPT_WEB_APP_URL}?${queryParams}`;

    // TECNICA DEFINITIVA per bypassare Chrome e CORS su file locali: 
    // Usiamo il caricamento di un finto script (JSONP style). 
    // Essendo un tag html, il browser non applica MAI il blocco CORS.
    const dummyScript = document.createElement('script');
    dummyScript.src = finalUrl;
    document.body.appendChild(dummyScript);

    // Attendiamo solo un secondo per dare tempo, poi nascondiamo il loader
    setTimeout(() => {
      overlayLoading.style.display = 'none';
      alertSuccess.classList.remove('hidden');
      alertSuccess.innerText = "✅ Risultati inviati al tuo Excel di Google!";
      
      // Pulizia
      document.body.removeChild(dummyScript);
    }, 1500);

}
