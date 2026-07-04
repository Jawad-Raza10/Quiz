const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

const currentQuestion = document.getElementById("currentQuestion");
const totalQuestions = document.getElementById("totalQuestions");

const progressBar = document.getElementById("progressBar");

const timer = document.getElementById("time");

const resultScreen = document.getElementById("resultScreen");

const scoreText = document.getElementById("score");

const restartBtn = document.getElementById("restartBtn");

let questionIndex = 0;
let score = 0;
let timeLeft = 30;
let countdown;

totalQuestions.innerHTML = questions.length;

function startQuiz() {

    questionIndex = 0;
    score = 0;

    showQuestion();

}

function showQuestion() {

    resetState();

    startTimer();

    currentQuestion.innerHTML = questionIndex + 1;

    progressBar.style.width =
        ((questionIndex + 1) / questions.length) * 100 + "%";

    let current = questions[questionIndex];

    questionElement.innerHTML = current.question;

    current.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;

        button.classList.add("answer-btn");

        button.addEventListener("click", () => selectAnswer(button, answer.correct));

        answersElement.appendChild(button);

    });

}

function resetState() {

    clearInterval(countdown);

    timeLeft = 30;

    timer.innerHTML = timeLeft;

    nextBtn.style.display = "none";

    answersElement.innerHTML = "";

}

function startTimer() {

    countdown = setInterval(() => {

        timeLeft--;

        timer.innerHTML = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(countdown);

            disableAnswers();

            nextBtn.style.display = "block";

        }

    }, 1000);

}

function selectAnswer(button, correct) {

    clearInterval(countdown);

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => btn.disabled = true);

    if (correct) {

        button.classList.add("correct");

        score++;

    } else {

        button.classList.add("wrong");

        buttons.forEach((btn, index) => {

            if (questions[questionIndex].answers[index].correct) {

                btn.classList.add("correct");

            }

        });

    }

    nextBtn.style.display = "block";

}

function disableAnswers() {

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => btn.disabled = true);

    buttons.forEach((btn, index) => {

        if (questions[questionIndex].answers[index].correct) {

            btn.classList.add("correct");

        }

    });

}

nextBtn.onclick = function () {

    questionIndex++;

    if (questionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}

function showResult() {

    document.querySelector(".container").style.display = "none";

    resultScreen.style.display = "flex";

    scoreText.innerHTML = score + " / " + questions.length;

}

restartBtn.onclick = function () {

    document.querySelector(".container").style.display = "flex";

    resultScreen.style.display = "none";

    startQuiz();

}

document.addEventListener("keydown", (e) => {

    const buttons = document.querySelectorAll(".answer-btn");

    if (e.key === "1" && buttons[0]) buttons[0].click();

    if (e.key === "2" && buttons[1]) buttons[1].click();

    if (e.key === "3" && buttons[2]) buttons[2].click();

    if (e.key === "4" && buttons[3]) buttons[3].click();

    if (e.key === "Enter" && nextBtn.style.display === "block") nextBtn.click();

});

startQuiz();