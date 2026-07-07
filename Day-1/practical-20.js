// Practical 20 : Quiz App

// Important for the Interview


// Questions Data
let questions = [
    {
        question: "JavaScript is?",
        options: ["Programming Language", "Database", "Browser", "Operating System"],
        answer: "Programming Language"
    },

    {
        question: "Which keyword declare a variable?",
        option: ["let", "print", "echo", "define"],
        answer: "let"
    },

    {
        question: "HTML stands for?",
        option: [
            "Hyper Text Markup Langage",
            "High Text Machine Language",
            "Home Tool Markup Language",
            "Hyper Tool Machine Language"
        ],

        answer: "Hyper Text Markup Language"
    }

];


// User Answer
let userAnswer = [
    "Programming Language",
    "let",
    "High Text Machine Language"
];

// Score Variables
let score = 0;
let correct = 0;
let wrong = 0;

// Answer Checking LOgic

for(let i=0; i<questions.length; i++) {

    console.log("\nQuestion :", questions[i].question);

    console.log("\nYour Answer :", userAnswer[i]);

    console.log("\nCorrect Answer :", questions[i].answer);

    if(userAnswer[i] === questions[i].answer) {
        console.log("Correct, Ohhh Congratulations Congratulations your answer is Correct...!");

        score += 5;
        correct++;

    } else {
        console.log("Wrong, So sorry yaar better luck next time");

        score -= 2;
        wrong++;
    }
}


// Final Result Answer as below:

console.log("\n===== Quiz Result =====");
console.log("\nCorrect :", correct);
console.log("\nWrong :", wrong);
console.log("\nFinal Score :", score);