
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById("guess");
const checkBtn = document.getElementById("check");
const restartBtn = document.getElementById("restart");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

checkBtn.addEventListener("click", function () {
    const inputValue = guessInput.value.trim();
    const guess = Number(inputValue);

    if (inputValue === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.textContent = "Please enter a whole number between 1 and 100.";
        return;
    }
    attempts++;
    attemptsDisplay.textContent = attempts;

    if (guess === randomNumber) {
        message.textContent = "Congratulations! You guessed correctly!";
        checkBtn.disabled = true;
    } else if (guess < randomNumber) {
        message.textContent = "Too low! Try again.";
    } else {
        message.textContent = "Too high! Try again.";
    }
    guessInput.value = "";
    guessInput.focus();
});


restartBtn.addEventListener("click", function () {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsDisplay.textContent = attempts;
    message.textContent = "Start guessing!";
    guessInput.value = "";
    checkBtn.disabled = false;
    guessInput.focus();
});
