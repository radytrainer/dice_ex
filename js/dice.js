document.addEventListener("DOMContentLoaded", function () {
    const rollBtn = document.getElementById("rollBtn");
    const result = document.getElementById("result");
    const guessInput = document.getElementById("guess");
    const message = document.getElementById("message");

    rollBtn.addEventListener("click", function () {
        // Generate random number 1–6
        const dice = Math.floor(Math.random() * 6) + 1;
        result.textContent = dice;

        // Get user guess
        const guess = Number(guessInput.value);

        // Validate input
        if (guess < 1 || guess > 6) {
            message.textContent = "Please enter a number between 1 and 6";
            message.style.color = "black";
            return;
        }

        // Check win or lose
        if (guess === dice) {
            message.textContent = "You win 🎉";
            message.style.color = "green";
        } else {
            message.textContent = "You lose ❌";
            message.style.color = "red";
        }
    });
});
