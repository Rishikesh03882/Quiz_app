const questions = [
    {
        question: "1. What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Machine Language", correct: false },
            { text: "Hyperlinks Text Mark Language", correct: false },
            { text: "Home Tool Markup Language", correct: false }
        ]
    },
    {
        question: "2. Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Java", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "3. Which JavaScript keyword is used to declare a variable?",
        answers: [
            { text: "var", correct: true },
            { text: "int", correct: false },
            { text: "string", correct: false },
            { text: "define", correct: false }
        ]
    },
    {
        question: "4. Which of the following is NOT a JavaScript data type?",
        answers: [
            { text: "Boolean", correct: false },
            { text: "String", correct: false },
            { text: "Number", correct: false },
            { text: "Character", correct: true }
        ]
    },
    {
        question: "5. What is the correct HTML element for inserting a line break?",
        answers: [
            { text: "<br>", correct: true },
            { text: "<lb>", correct: false },
            { text: "<break>", correct: false },
            { text: "<line>", correct: false }
        ]
    },
    {
        question: "6. Which CSS property controls the text size?",
        answers: [
            { text: "font-style", correct: false },
            { text: "text-size", correct: false },
            { text: "font-size", correct: true },
            { text: "text-style", correct: false }
        ]
    },
    {
        question: "7. Which built-in method removes the last element from an array in JavaScript?",
        answers: [
            { text: "pop()", correct: true },
            { text: "push()", correct: false },
            { text: "shift()", correct: false },
            { text: "unshift()", correct: false }
        ]
    },
    {
        question: "8. Which symbol is used for comments in JavaScript?",
        answers: [
            { text: "//", correct: true },
            { text: "<!-- -->", correct: false },
            { text: "/* */", correct: true },
            { text: "#", correct: false }
        ]
    },
    {
        question: "9. What does CSS stand for?",
        answers: [
            { text: "Cascading Style Sheets", correct: true },
            { text: "Computer Style Sheets", correct: false },
            { text: "Creative Style System", correct: false },
            { text: "Colorful Style Sheets", correct: false }
        ]
    },
    {       question: "10. Which HTML attribute is used to define inline styles?",
        answers: [
            { text: "class", correct: false },
            { text: "style", correct: true },
            { text: "font", correct: false },
            { text: "css", correct: false }
        ]
    }
];


const questionEl = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-btn");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

let currentQuestion = 0;
let score = 0;

startQuiz();

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    resultEl.innerText = "";
    nextBtn.innerText = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    const q = questions[currentQuestion];
    questionEl.innerText = q.question;

    q.answers.forEach((answer, index) => {
        const btn = answerButtons[index];
        btn.innerText = answer.text;
        btn.onclick = () => selectAnswer(answer, btn);
    });
}

function resetState() {
    nextBtn.style.display = "none";
    answerButtons.forEach(btn => {
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
    });
}

function selectAnswer(answer, button) {
    if (answer.correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }

    answerButtons.forEach(btn => btn.disabled = true);
    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.innerText = "Quiz Completed 🎉";
    resultEl.innerText = `Your Score: ${score} / ${questions.length}`;
    nextBtn.innerText = "Restart Quiz";
    nextBtn.style.display = "block";
    nextBtn.onclick = startQuiz;
}
