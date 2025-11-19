//  Select all boxes and reset button
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");

let turnO = true; // Player O's turn by default
let gameActive = true;

//  All possible win patterns
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Add click event to each box
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (!gameActive) return;

    if (turnO) {
      box.innerText = "O";
      box.style.color = "blue";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "red";
      turnO = true;
    }

    box.disabled = true;

    checkWinner();
  });
});

//  Function to check winner
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return;
      }
    }
  }

  // Check for draw
  if ([...boxes].every((box) => box.innerText !== "")) {
    showDraw();
  }
};
const fi= 34832
console.log(fi);

// Show winner
const showWinner = (winner) => {
  alert(` Winner is ${winner}!`);
  gameActive = false;
  disableAllBoxes();
};

//  Show draw
const showDraw = () => {
  alert("🤝 It's a Draw!");
  gameActive = false;
};

//  Disable all boxes
const disableAllBoxes = () => {
  boxes.forEach((box) => (box.disabled = true));
};

//  Reset game
resetBtn.addEventListener("click", () => {
  turnO = true;
  gameActive = true;
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
});

// const choices = document.querySelectorAll(".choice");
// const userChoiceDisplay = document.querySelector("#user-choice");
// const computerChoiceDisplay = document.querySelector("#computer-choice");
// const winnerDisplay = document.querySelector("#winner");
// const resetBtn = document.querySelector("#reset-btn");

// let userChoice;
// let computerChoice;

// // When user clicks a choice
// choices.forEach((choice) => {
//   choice.addEventListener("click", () => {
//     userChoice = choice.id;
//     userChoiceDisplay.textContent = `You chose: ${userChoice}`;
//     generateComputerChoice();
//     checkWinner();
//   });
// });

// // Generate computer's choice randomly
// function generateComputerChoice() {
//   const options = ["rock", "paper", "scissors"];
//   const randomIndex = Math.floor(Math.random() * 3);
//   computerChoice = options[randomIndex];
//   computerChoiceDisplay.textContent = `Computer chose: ${computerChoice}`;
// }

// // Determine winner
// function checkWinner() {
//   if (userChoice === computerChoice) {
//     winnerDisplay.textContent = "Result: It's a Draw 🤝";
//     winnerDisplay.style.color = "#555";
//   } else if (
//     (userChoice === "rock" && computerChoice === "scissors") ||
//     (userChoice === "paper" && computerChoice === "rock") ||
//     (userChoice === "scissors" && computerChoice === "paper")
//   ) {
//     winnerDisplay.textContent = "Result: You Win 🎉";
//     winnerDisplay.style.color = "green";
//   } else {
//     winnerDisplay.textContent = "Result: You Lose 😢";
//     winnerDisplay.style.color = "red";
//   }
// }

// // Reset game
// resetBtn.addEventListener("click", () => {
//   userChoiceDisplay.textContent = "You chose: -";
//   computerChoiceDisplay.textContent = "Computer chose: -";
//   winnerDisplay.textContent = "Result: -";
//   winnerDisplay.style.color = "#000";
// });
