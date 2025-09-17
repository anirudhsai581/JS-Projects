const questions = [
  {
    question: "What is Anirudh's Fav Prog Language?",
    answers: [
      { text: "CPP", correct: false },
      { text: "Java", correct: false },
      { text: "JS", correct: true },
      { text: "Python", correct: false },
    ],
  },
  {
    question: "What is Anirudh's Fav Color?",
    answers: [
      { text: "Blue", correct: false },
      { text: "Red", correct: true },
      { text: "Green", correct: false },
      { text: "White", correct: false },
    ],
  },
  {
    question: "What is Anirudh's DOB?",
    answers: [
      { text: "July-27", correct: false },
      { text: "Aug-29", correct: false },
      { text: "Jan-1", correct: false },
      { text: "May-28", correct: true },
    ],
  },
  {
    question: "What is Anirudh's Fav Number?",
    answers: [
      { text: "1", correct: true },
      { text: "9", correct: false },
      { text: "27", correct: false },
      { text: "28", correct: false },
    ],
  },
  {
    question: "What comes next in the pattern J,F,M,A,M,?",
    answers: [
      { text: "A", correct: false },
      { text: "S", correct: false },
      { text: "J", correct: true },
      { text: "O", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  //   answerButtons.innerHTML = "";//i did this but there is other way
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You Scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Take Quiz Again";
  nextButton.style.display = "block";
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
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});
startQuiz();
