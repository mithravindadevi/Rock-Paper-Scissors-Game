let playerScore = 0;
let computerScore = 0;
const choices = document.querySelectorAll(".choice");
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
const playerImage = document.getElementById("playerImage");
const computerImage = document.getElementById("computerImage");
const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");
const result = document.getElementById("result");
const playAgain = document.getElementById("playAgain");
const resetScore = document.getElementById("resetScore");
const moves = ["rock", "paper", "scissors"];
choices.forEach(button => {
    button.addEventListener("click", function () {
        const playerMove = button.dataset.choice;
        playGame(playerMove);
    });
});
function playGame(playerMove) {
    const computerMove = moves[Math.floor(Math.random() * 3)];
    playerImage.src = "images/" + playerMove + ".jpg";
    playerImage.style.display = "block";
    playerChoice.textContent =
        playerMove.charAt(0).toUpperCase() + playerMove.slice(1);

    computerImage.src = "images/" + computerMove + ".jpg";
    computerImage.style.display = "block";
    computerChoice.textContent =
        computerMove.charAt(0).toUpperCase() + computerMove.slice(1);
    if (playerMove === computerMove) {
        result.textContent = "🤝 It's a Draw!";
    }
    else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissors" && computerMove === "paper")
    ) {
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
        result.textContent = "🎉 You Win!";
    }
    else {
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        result.textContent = "💻 Computer Wins!";
    }
}
playAgain.addEventListener("click", function () {
    playerImage.style.display = "none";
    computerImage.style.display = "none";
    playerChoice.textContent = "-";
    computerChoice.textContent = "-";
    result.textContent = "Choose a move to start the game.";
});
resetScore.addEventListener("click", function () {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.textContent = "0";
    computerScoreDisplay.textContent = "0";
    playerImage.style.display = "none";
    computerImage.style.display = "none";
    playerChoice.textContent = "-";
    computerChoice.textContent = "-";
    result.textContent = "Scores Reset! Start Playing.";
});