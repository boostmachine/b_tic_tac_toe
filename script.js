"use strict";
/* Set up your project with HTML, CSS and JavaScript files and get the Git repo all set up.
You’re going to store the gameboard as an array inside of a Gameboard object, so start there! Your players are also going to be stored in objects, and you’re probably going to want an object to control the flow of the game itself.
Your main goal here is to have as little global code as possible. Try tucking as much as you can inside factories. If you only need a single instance of something (e.g. the gameboard, the displayController etc.) then wrap the factory inside an IIFE (module pattern) so it cannot be reused to create additional instances.
In this project, think carefully about where each bit of logic should reside. Each little piece of functionality should be able to fit in the game, player or gameboard objects. Take care to put them in “logical” places. Spending a little time brainstorming here can make your life much easier later! */

/* 

We need play ground, is it better to have divGameboard and then build net 3x3 or just have 3x3 net already. 
Probably first one, so after each button pressing it will build net using dom manipulation.

Function to updateDisplay();
  It needs to do DOM update after I press buttons, for example placing cursor inside div element

Function to choose which player is currently active
  It needs to show which player is making move and after move we need to use updateDisplay()

We need function to check win conditions it's supposed to have name gameOver()
  win conditions for tic tac toe you need to get 3 marks in 1 line, diagonally or horizontal or verticaly


*/

let gameBoard = {
  boardB: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
};

let currentPlayer = "X";
let playing = true;

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

let divGameboard = document.getElementsByClassName("gameBoard");
let divCurrentPlayer = document.getElementById("currentPlayer");

function updateDisplay(rows) {
  divCurrentPlayer.textContent = `Current player: ${currentPlayer}`
  divGameboard[0].innerHTML = "";
  for(let i = 0; i < rows; i++) {
    let newRow = document.createElement(`div`);
    for(let n = 0; n < rows; n++) {
      let newImg = document.createElement(`img`);
      if (gameBoard.boardB[i][n] === 0) {
        newImg.src = "./img/white_square.png"
      } else if (gameBoard.boardB[i][n] === "X") {
        newImg.src = "./img/cross.png"
      } else {
        newImg.src = "./img/circle.png"
      }
      newImg.addEventListener("click", function () {
        if (gameBoard.boardB[i][n] === 0 && playing === true) {
          gameBoard.boardB[i][n] = currentPlayer;
          switchPlayer();
          updateDisplay(3);
          checkWinner();
        } else {
          divGameboard[0].innerHTML = ""
          gameBoard.boardB = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
          playing = true
          updateDisplay(3);
        }
      })
      newRow.append(newImg)
    }
    divGameboard[0].append(newRow)
  }
}

function checkWinner() {
  let b = gameBoard.boardB;

  // Rows
  for (let i = 0; i < 3; i++) {
    if (
      b[i][0] !== 0 &&
      b[i][0] === b[i][1] && 
      b[i][1] === b[i][2]
    ) {
      alert(b[i][0] + " wins!");
      playing = false;
      return;
    }
  }

  // Columns
  for (let i = 0; i < 3; i++) {
    if (
      b[0][i] !== 0 &&
      b[0][i] === b[1][i] &&
      b[1][i] === b[2][i]
    ) {
      alert(b[0][i] + " wins!");
      playing = false;
      return;
    }
  }

  // Diagonals
  if (
    b[0][0] !== 0 &&
    b[0][0] === b[1][1] &&
    b[1][1] === b[2][2]
  ) {
    alert(b[0][0] + " wins!");
    playing = false;
    return;
  }

  if (
    b[0][2] !== 0 &&
    b[0][2] === b[1][1] &&
    b[1][1] === b[2][0]
  ) {
    alert(b[0][2] + "wins!")
    playing = false
    return;
  }

}

updateDisplay(3);