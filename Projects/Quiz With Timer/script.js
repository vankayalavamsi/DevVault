// Quiz questions
const questions = [
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Which language is used to create web page structure?",
        answers: [
            "Python",
            "Java",
            "HTML",
            "C++"
        ],
        correct: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            "//",
            "<!-- -->",
            "##",
            "**"
        ],
        correct: 0
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correct: 1
    },
    {
        question: "Which method displays a message in the browser console?",
        answers: [
            "print()",
            "display()",
            "console.log()",
            "message()"
        ],
        correct: 2
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            "background",
            "font-style",
            "text-size",
            "color"
        ],
        correct: 3
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            "let",
            "define",
            "variable",
            "int"
        ],
        correct: 0
    },
    {
        question: "Which HTML tag creates the largest heading?",
        answers: [
            "<h6>",
            "<head>",
            "<h1>",
            "<heading>"
        ],
        correct: 2
    },
    {
        question: "Which CSS property adds space inside an element?",
        answers: [
            "margin",
            "padding",
            "border",
            "spacing"
        ],
        correct: 1
    },
    {
        question: "Which function converts a JSON string into a JavaScript object?",
        answers: [
            "JSON.stringify()",
            "JSON.convert()",
            "JSON.parse()",
            "JSON.object()"
        ],
        correct: 2
    }
];

// HTML elements
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const feedbackElement = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

const resultScreen = document.getElementById("resultScreen");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");

// Quiz variables
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

// Start quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;

    scoreElement.textContent = "Score: 0";

    resultScreen.classList.add("hidden");
    document.querySelector(".quiz-info").classList.remove("hidden");
    document.querySelector(".progress-container").classList.remove("hidden");
    questionElement.classList.remove("hidden");
    answersElement.classList.remove("hidden");
    document.querySelector(".quiz-footer").classList.remove("hidden");
    feedbackElement.classList.remove("hidden");

    showQuestion();
}

// Display question
function showQuestion() {
    clearInterval(timerInterval);

    answered = false;
    timeLeft = 15;

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    questionCount.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersElement.replaceChildren();

    feedbackElement.textContent = "";
    feedbackElement.style.color = "#555";

    nextBtn.disabled = true;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });

    updateTimer();
    startTimer();
}

// Update timer display
function updateTimer() {
    timerElement.textContent = `⏱ ${timeLeft}s`;

    timerElement.classList.toggle("warning", timeLeft <= 5);
}

// Start countdown
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
    }, 1000);
}

// Check answer
function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correctIndex = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== correctIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        feedbackElement.textContent = "✅ Correct Answer!";
        feedbackElement.style.color = "#16a34a";
    } else {
        feedbackElement.textContent = "❌ Incorrect Answer!";
        feedbackElement.style.color = "#dc2626";
    }

    updateScore();
    nextBtn.disabled = false;
}

// When time runs out
function timeUp() {
    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }
    });

    feedbackElement.textContent = "⏰ Time's up!";
    feedbackElement.style.color = "#dc2626";

    nextBtn.disabled = false;
}

// Update score
function updateScore() {
    scoreElement.textContent = `Score: ${score}`;
}

// Next question
nextBtn.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Display final result
function showResult() {
    clearInterval(timerInterval);

    document.querySelector(".quiz-info").classList.add("hidden");
    document.querySelector(".progress-container").classList.add("hidden");
    questionElement.classList.add("hidden");
    answersElement.classList.add("hidden");
    document.querySelector(".quiz-footer").classList.add("hidden");
    feedbackElement.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        `Your Score: ${score} / ${questions.length}`;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "🏆 Perfect Score! Excellent work!";
    } else if (percentage >= 70) {
        resultMessage.textContent = "🎉 Great job! You did very well!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "👍 Good effort! Keep practicing!";
    } else {
        resultMessage.textContent = "💪 Keep learning. You can do better!";
    }
}

// Restart quiz
restartBtn.addEventListener("click", startQuiz);

// Start application
startQuiz();