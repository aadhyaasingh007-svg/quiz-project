const questions = [
    {
        question: "1. What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "2. Which language is used for styling web pages?",
        answers: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        correct: 1
    },
    {
        question: "3. Which language makes web pages interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },
    {
        question: "4. Which tag is used to create a hyperlink?",
        answers: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correct: 1
    },
    {
        question: "5. Which symbol is used for comments in JavaScript?",
        answers: [
            "//",
            "<!-- -->",
            "#",
            "**"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = Array(questions.length).fill(null);

const questionElement = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-btn");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");
const progressElement = document.getElementById("progress");

function showQuestion() {
    let q = questions[currentQuestion];

    questionElement.textContent = q.question;
    feedbackElement.textContent = "";

    answerButtons.forEach((button, index) => {
        button.textContent = q.answers[index];
        button.className = "answer-btn";
        button.disabled = false;

        if (userAnswers[currentQuestion] !== null) {
            button.disabled = true;

            if (index === q.correct) {
                button.classList.add("correct");
            }

            if (index === userAnswers[currentQuestion] &&
                index !== q.correct) {
                button.classList.add("incorrect");
            }
        }
    });

    if (userAnswers[currentQuestion] !== null) {
        if (userAnswers[currentQuestion] === q.correct) {
            feedbackElement.textContent = "Correct Answer!";
        } else {
            feedbackElement.textContent = "Incorrect Answer!";
        }
    }

    prevButton.disabled = currentQuestion === 0;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Submit Quiz"
        : "Next";

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
}

function selectAnswer(index) {
    if (userAnswers[currentQuestion] !== null) return;

    userAnswers[currentQuestion] = index;

    let correctAnswer = questions[currentQuestion].correct;

    if (index === correctAnswer) {
        feedbackElement.textContent = "Correct Answer!";
    } else {
        feedbackElement.textContent = "Incorrect Answer!";
    }

    showQuestion();
}

answerButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        selectAnswer(index);
    });
});

nextButton.addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

prevButton.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

function showResult() {
    score = 0;

    userAnswers.forEach((answer, index) => {
        if (answer === questions[index].correct) {
            score++;
        }
    });

    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");

    document.getElementById("score").textContent =
        `Your Score: ${score} / ${questions.length}`;
}

document.getElementById("restart-btn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    userAnswers = Array(questions.length).fill(null);

    document.getElementById("quiz-box").classList.remove("hidden");
    document.getElementById("result-box").classList.add("hidden");

    showQuestion();
});

showQuestion();