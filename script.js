// Array of question objects
const questions = [
    {
        question: 'What is the capital of Nigeria?',
        choices: ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
        correct: 'Abuja'
    },
    {
        question: 'Which language runs in a web browser?',
        choices: ['Python', 'Java', 'JavaScript', 'C++'],
        correct: 'JavaScript'
    },
    {
        question: 'What does HTML stand for?',
        choices: [
            'Hyper Text Markup Language',
            'High Tech Modern Language',
            'Hyper Transfer Mode Link',
            'Home Tool Markup Language'
        ],
        correct: 'Hyper Text Markup Language'
    },
    {
        question: 'Which symbol is used for id in CSS?',
        choices: ['.', '#', '*', '!'],
        correct: '#'
    },
    {
        question: 'What is 10 + 5 * 2 in JavaScript?',
        choices: ['30', '25', '20', '40'],
        correct: '20'
    }
];

// Game variables
let currentQuestion = 0;
let score = 0;
let answered = false;

// Getting HTML elements by their id
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const choicesContainer = document.getElementById('choices-container');
const feedback = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');
const nextBtn = document.getElementById('next-btn');

// FUNCTION 1 - Show the current question on the page
function showQuestion() {
    // reset answered state for new question
    answered = false;

    // get the current question object from the array
    let current = questions[currentQuestion];

    // update question number text
    questionNumber.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + questions.length;

    // update question text
    questionText.textContent = current.question;

    // clear previous choices and feedback
    choicesContainer.innerHTML = '';
    feedback.textContent = '';
    nextBtn.style.display = 'none';

    // LOOP through choices array and create a button for each
    for (let i = 0; i < current.choices.length; i++) {
        let button = document.createElement('button');
        button.textContent = current.choices[i];
        button.addEventListener('click', checkAnswer);
        choicesContainer.appendChild(button);
    }
}

// FUNCTION 2 - Check if the answer is correct or wrong
function checkAnswer(event) {
    // prevent clicking multiple answers
    if (answered) return;
    answered = true;

    // get what the player clicked
    let selectedAnswer = event.target.textContent;
    let current = questions[currentQuestion];

    // CONDITION - was the answer correct or wrong?
    if (selectedAnswer === current.correct) {
        score++;
        feedback.textContent = '✅ Correct!';
        feedback.style.color = '#2ecc71';
        event.target.classList.add('correct');
    } else {
        feedback.textContent = '❌ Wrong! Correct answer: ' + current.correct;
        feedback.style.color = '#e74c3c';
        event.target.classList.add('wrong');
    }

    // update score display
    scoreDisplay.textContent = 'Score: ' + score;

    // show next button
    nextBtn.style.display = 'block';
}

// FUNCTION 3 - Move to the next question
function nextQuestion() {
    currentQuestion++;

    // CONDITION - are there more questions or is game over?
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endGame();
    }
}

// FUNCTION 4 - End the game and show final score
function endGame() {
    questionNumber.textContent = 'Game Over!';
    questionText.textContent = '🎉 You finished the quiz!';
    choicesContainer.innerHTML = '';
    feedback.textContent = '';
    nextBtn.style.display = 'none';

    // CONDITION - show different message based on score
    if (score === questions.length) {
        scoreDisplay.textContent = 'Perfect Score! ' + score + '/' + questions.length + ' 🏆';
        scoreDisplay.style.color = '#2ecc71';
    } else if (score >= 3) {
        scoreDisplay.textContent = 'Great job! ' + score + '/' + questions.length + ' ⭐';
        scoreDisplay.style.color = '#f39c12';
    } else {
        scoreDisplay.textContent = 'Keep practicing! ' + score + '/' + questions.length + ' 💪';
        scoreDisplay.style.color = '#e74c3c';
    }
}

// Event listener for next button
nextBtn.addEventListener('click', nextQuestion);

// Start the game
showQuestion();