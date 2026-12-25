const buttonList = document.querySelectorAll(".choice");
const div = document.querySelector(".result");
const startGame = document.querySelector("#startGame");

let humanScore = 0;
let computerScore = 0;
let isGameActive = false;

function getComputerChoice() {
  let randNum = Math.floor(Math.random() * 100) + 1;
  if (randNum >= 1 && randNum <= 33) {
    return "rock";
  } else if (randNum > 33 && randNum <= 66) {
    return "paper";
  } else {
    return "scissors";
  }
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return "Tie";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    ++humanScore;
    return `You Win`;
  } else {
    ++computerScore;
    return `You Lose`;
  }
}

function playGame() {
  humanScore = 0;
  computerScore = 0;
  isGameActive = true;
  div.innerHTML = `<p style="font-size:20px;"><strong>Game Started, start choosing</strong></p>`;
}

buttonList.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (!isGameActive || humanScore == 5 || computerScore == 5) {
      return;
    }

    let comp = getComputerChoice();
    let roundStatus = playRound(e.target.textContent.toLowerCase(), comp);

    if (humanScore == 5) {
      isGameActive = false;
      div.innerHTML = `<p><strong>You Win !!</strong></p>
<p><strong>Final score : You : ${humanScore} , computer : ${computerScore}</strong></p>`;
      return;
    } else if (computerScore == 5) {
      isGameActive = false;
      div.innerHTML = `<p><strong>Computer Wins ! You lose!</strong></p>
<p><strong>Final score : You : ${humanScore} , computer : ${computerScore}</strong></p>`;
      return;
    }

    div.innerHTML = `
<p><strong>${roundStatus}</strong></p>
<p><strong> You : ${button.textContent.toLowerCase()} , Computer : ${comp} </strong></p>
<p><strong>Your score : ${humanScore}</strong></p>
<p><strong>Computer Score : ${computerScore}</strong></p>`;
  });
});

startGame.addEventListener("click", playGame);
