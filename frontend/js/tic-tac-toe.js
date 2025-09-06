const board = document.getElementById("board");
const status = document.getElementById("status");
let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];

function renderBoard() {
  board.innerHTML = "";
  gameState.forEach((cell, i) => {
    const div = document.createElement("div");
    div.className = "cell";
    div.textContent = cell;
    div.addEventListener("click", () => handleClick(i));
    board.appendChild(div);
  });
}

function handleClick(i) {
  if (gameState[i] !== "") return;
  gameState[i] = currentPlayer;
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  renderBoard();
  checkWinner();
}

function checkWinner() {
  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];

  for (let combo of winningCombos) {
    const [a,b,c] = combo;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      status.textContent = `🎉 اللاعب ${gameState[a]} فاز!`;
      return;
    }
  }
}

renderBoard();
