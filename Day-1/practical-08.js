// Practical 08 : Number Guessing Game

const readline = require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});


// Generate random number between 1 and 100
const randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 5;

function guessNumber() {

    if(attempts === 0) {
        console.log("Game Over!");
        console.log("Correct Number :", randomNumber);
        rl.close();
        return;
    }

    rl.question("Enter your guess (1-100):", (answer) => {

        const guess = Number(answer);


    if(guess === randomNumber) {
        console.log("Congratulations! You guessed the correct number:");
        rl.close();
    } else if (guess > randomNumber) {
        attempts--;
        console.log("Too High!");
        console.log("Attempts Left:", attempts);
        guessNumber();
    } else {
        attempts--;
        console.log("Too Low!");
        console.log("Attempts Left:", attempts);
        guessNumber()
    }
    });
}

guessNumber();