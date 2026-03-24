const quizQuestions = [
	{
		question: "What is the capital of France?",
		answers: [
			{ text: "London", correct: false },
			{ text: "Berlin", correct: false },
			{ text: "Paris", correct: true },
			{ text: "Madrid", correct: false },
		],
	},
	{
		question: "Which planet is known as the Red Planet?",
		answers: [
			{ text: "Venus", correct: false },
			{ text: "Mars", correct: true },
			{ text: "Jupiter", correct: false },
			{ text: "Saturn", correct: false },
		],
	},
	{
		question: "What is the largest ocean on Earth?",
		answers: [
			{ text: "Atlantic Ocean", correct: false },
			{ text: "Indian Ocean", correct: false },
			{ text: "Arctic Ocean", correct: false },
			{ text: "Pacific Ocean", correct: true },
		],
	},
	{
		question: "Which of these is NOT a programming language?",
		answers: [
			{ text: "Java", correct: false },
			{ text: "Python", correct: false },
			{ text: "Banana", correct: true },
			{ text: "JavaScript", correct: false },
		],
	},
	{
		question: "What is the chemical symbol for gold?",
		answers: [
			{ text: "Go", correct: false },
			{ text: "Gd", correct: false },
			{ text: "Au", correct: true },
			{ text: "Ag", correct: false },
		],
	},
];

const $startBtn = document.querySelector("#start-btn");
const $quizScreen = document.querySelector("#quiz-screen");
const $startScreen = document.querySelector("#start-screen");
const $questionText = document.querySelector("#question-text");
const $currentQuestion = document.querySelector("#current-question");
const $totalQuestions = document.querySelector("#total-questions");

$startBtn.addEventListener("click", () => {
	$startScreen.classList.remove("active");
	$quizScreen.classList.add("active");

	$questionText.textContent = quizQuestions
});
