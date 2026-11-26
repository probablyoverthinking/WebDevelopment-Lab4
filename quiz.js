
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for styling web pages?",
        answer: "css"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method displays a message in a popup box?",
        answer: "alert"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer!");
        } else {
            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Final Score: " + score + "/" + quizQuestions.length);
}

runQuiz();
