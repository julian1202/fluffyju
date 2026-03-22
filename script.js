"use strict";

const infoBox = document.querySelector(".info-box");
const scoreX = document.querySelector(".score-X");
const scoreO = document.querySelector(".score-O");
const cells = document.querySelectorAll(".cell");
const restartBtn = document.querySelector(".restart");
const resetBtn = document.querySelector(".reset");

let defaultPlayer = "X";
let currentPlayer = "X";
let XValue = 0;
let OValue = 0;
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];
let gameOver = false;

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (cell.textContent || gameOver) return;

    cell.textContent = currentPlayer;
    if (checkWinner() || drawCheck()) {
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    infoBox.textContent = "Giliran " + currentPlayer;
  });
});

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      pattern.forEach(index => {
        cells[index].classList.add("highlight");
      });

      infoBox.textContent = currentPlayer + " menang!";

      if (currentPlayer === "X") {
        XValue++;
        scoreX.textContent = "X: " + XValue;
      } else {
        OValue++;
        scoreO.textContent = "O: " + OValue;
      }
      return true;
    }
  }
  return false;
}

function drawCheck() {
  if ([...cells].every(cell => cell.textContent)) {
    infoBox.textContent = "Seri!";

    cells.forEach(cell => {
      cell.classList.add("highlight");
    });
    return true;
  }
  return false;
}

restartBtn.addEventListener("click", () => {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("highlight");
  });

  if (gameOver === true) {
    defaultPlayer = defaultPlayer === "X" ? "O" : "X";
  }
  currentPlayer = defaultPlayer;
  infoBox.textContent = "Giliran " + currentPlayer;

  gameOver = false;
});

resetBtn.addEventListener("click", () => {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("highlight");
  });

  defaultPlayer = "X";
  currentPlayer = defaultPlayer;
  infoBox.textContent = "Giliran " + currentPlayer;
  
  XValue = 0;
  OValue = 0;
  scoreX.textContent = "X: " + XValue;
  scoreO.textContent = "O: " + OValue;

  gameOver = false;
});
