// src/utils/gameLogic.js
const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkForWin(board) {
  console.log("check for win");
  // Check all winning combinations
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        winningCombo: combo,
      };
    }
  }

  // if condition if each square of the game board is not null
  // return an object with winner and winning combo but winner is 'DRAW'
  if (board.every((cell) => cell !== null)) {
    return { winner: "DRAW", winningCombo: null };
  }

  return { winner: null, winningCombo: null };
}

export function isValidMove(board, position) {
  // position must be 0-8
  // if case to check the position against the range
  // return an object with key of valid as a boolean, key of reason with a string describing the error
  if (position < 0 || position > 8) {
    return { valid: false, reason: "Please select 0-8" };
  }

  // position must be empty
  // if position played is not null ("X" or "O")
  // tell player choose an empty spot
  if (board[position]) {
    return { valid: false, reason: "Pick an empty spot" };
  }

  // success condition
  return { valid: true };
}

export function applyMove(board, position, player) {
  // assign a spread of board to const newBoard
  const newBoard = [...board];
  // assign player to newBoard at index of position
  newBoard[position] = player;
  // return newBoard
  return newBoard;
}

export function switchPlayer(currentPlayer) {
  return currentPlayer === "X" ? "O" : "X";
}

export function createInitialGameState() {
  return {
    board: Array(9).fill(null),
    currentPlayer: "X",
    winner: null,
    winningCombo: null,
    gameOver: false
  };
}
