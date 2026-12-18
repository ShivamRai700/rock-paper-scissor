console.log(`WELCOME TO THE ROCK-PAPER-SCISSORS GAME !!!`);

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

function getHumanChoice() {
  let humanChoice = prompt("What is your choice ?");

  if (!humanChoice) {
    console.log("Please enter valid choice!");
    return;
  }

  return humanChoice.toLowerCase();
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock" && computerChoice === "scissors") {
      console.log("You win! Rock beats Scissors");
      humanScore++;
      return;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      console.log("You lose! Paper beats Rock");
      computerScore++;
      return;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      console.log("You win! Paper beats Rock");
      humanScore++;
      return;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      console.log("You lose! Scissors beat Paper");
      computerScore++;
      return;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
      console.log("You lose! Rock beats scissors");
      humanScore++;
      return;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      console.log("You win! Scissors beat Paper");
      computerScore++;
      return;
    } else if (humanChoice === computerChoice) {
      console.log("Tie!");
      return;
    }
  }

  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  if (humanScore > computerScore) {
    console.log(`Your score : ${humanScore}
computer score : ${computerScore}
You win!!`);
  } else if (computerScore > humanScore) {
    console.log(`Your score : ${humanScore}
computer score : ${computerScore}
You lose!!`);
  }
}

playGame();
