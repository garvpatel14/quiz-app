const questions = [
    {
        question: "What is the primary function of the Virtual DOM in React?",
        answers: [
            { text: "To directly update the actual DOM structure", correct: false },
            { text: "To store a lightweight copy of the DOM for performance optimization", correct: true },
            { text: "To create backend API endpoints automatically", correct: false },
            { text: "To manage global state across all components", correct: false },
        ]
    },
    {
        question: "Which of these is NOT a valid JavaScript data type?",
        answers: [
            { text: "Undefined", correct: false },
            { text: "Boolean", correct: false },
            { text: "Character", correct: true },
            { text: "Symbol", correct: false },
        ]
    },
    {
        question: "What does the 'use strict' directive do in JavaScript?",
        answers: [
            { text: "Enforces stricter parsing and error handling in the code", correct: true },
            { text: "Encrypts the source code for security", correct: false },
            { text: "Compiles JavaScript down to WebAssembly", correct: false },
            { text: "Automatically imports missing dependencies", correct: false },
        ]
    },
    {
        question: "What will `console.log(typeof NaN)` output?",
        answers: [
            { text: '"undefined"', correct: false },
            { text: '"NaN"', correct: false },
            { text: '"string"', correct: false },
            { text: '"number"', correct: true },
        ]
    },
    {
        question: "Which CSS property is used to create a glassmorphism effect?",
        answers: [
            { text: "box-shadow", correct: false },
            { text: "backdrop-filter", correct: true },
            { text: "opacity", correct: false },
            { text: "transform", correct: false },
        ]
    }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const scoreScreen = document.getElementById("score-screen");

const startButton = document.getElementById("start-btn");
const nameInput = document.getElementById("player-name");
const questionElement = document.getElementById("question");
const optionsGrid = document.getElementById("options-grid");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const scoreTracker = document.getElementById("score-tracker");
const progressBar = document.getElementById("progress-bar");
const timeLeftElement = document.getElementById("time-left");
const timerContainer = document.getElementById("timer-container");
const leaderboardList = document.getElementById("leaderboard-list");

let currentQuestionIndex = 0;
let score = 0;
let playerName = "Anonymous";
let timer;
let timeLeft = 15;



startButton.addEventListener("click", () => {
    if(nameInput.value.trim() !== "") {
        playerName = nameInput.value.trim();
    }
    startScreen.style.display = "none";
    quizScreen.style.display = "block";
    startQuiz();
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = 'Continue <i class="fa-solid fa-arrow-right" style="margin-left: 8px;"></i>';
    showQuestion();
}

function startTimer() {
    timeLeft = 15;
    timeLeftElement.innerText = timeLeft;
    timerContainer.classList.remove("warning");
    
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timeLeftElement.innerText = timeLeft;
        
        if (timeLeft <= 5) {
            timerContainer.classList.add("warning");
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    Array.from(optionsGrid.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
    nextButton.style.animation = "fadeUp 0.4s ease forwards";
}

function showQuestion() {
    resetState();
    startTimer();
    
    let currentQuestion = questions[currentQuestionIndex];
    scoreTracker.innerText = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Update progress bar
    const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    
    questionElement.innerHTML = currentQuestion.question;
    
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("option-btn");
        button.style.animation = `fadeUp 0.4s ease forwards ${index * 0.1}s`;
        button.style.opacity = "0";
        
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        optionsGrid.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (optionsGrid.firstChild) {
        optionsGrid.removeChild(optionsGrid.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timer);
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    
    Array.from(optionsGrid.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    
    nextButton.style.display = "block";
    nextButton.style.animation = "fadeUp 0.4s ease forwards";
}

function saveScoreAndFetchLeaderboard() {
    // Save to localStorage
    const scores = JSON.parse(localStorage.getItem('quizScores')) || [];
    scores.push({ name: playerName, score: score, total: questions.length });
    
    // Sort scores descending by score
    scores.sort((a, b) => b.score - a.score);
    
    // Keep only top 5
    const topScores = scores.slice(0, 5);
    localStorage.setItem('quizScores', JSON.stringify(topScores));
    
    // Display leaderboard
    leaderboardList.innerHTML = "";
    if (topScores.length === 0) {
        leaderboardList.innerHTML = "<li>No scores yet!</li>";
    } else {
        topScores.forEach(s => {
            const li = document.createElement("li");
            li.innerHTML = `<span>${s.name}</span> <span>${s.score}/${s.total}</span>`;
            leaderboardList.appendChild(li);
        });
    }
}

function showScore() {
    resetState();
    clearInterval(timer);
    progressBar.style.width = `100%`;
    quizScreen.style.display = "none";
    scoreScreen.style.display = "block";
    
    const percentage = questions.length ? Math.round((score / questions.length) * 100) : 0;
    const circle = document.getElementById("score-circle");
    const scoreText = document.getElementById("score-text");
    circle.style.stroke = percentage >= 80 ? "#4ade80" : percentage >= 50 ? "#fbbf24" : "#f87171";
    circle.setAttribute("stroke-dasharray", `${percentage}, 100`);
    scoreText.textContent = percentage + "%";
    const finalScoreText = document.getElementById("final-score-text");
    finalScoreText.innerHTML = `You scored <strong>${score}</strong> out of <strong>${questions.length}</strong>`;
    
    // Save to localStorage and update leaderboard
    saveScoreAndFetchLeaderboard();
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    handleNextButton();
});

restartButton.addEventListener("click", () => {
    scoreScreen.style.display = "none";
    startScreen.style.display = "block";
});
