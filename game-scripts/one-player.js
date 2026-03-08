const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('.status');
const scoreText = document.querySelector('.js-score');
const restartBtn = document.querySelector('.restart-btn');
const resetScoreBtn = document.querySelector('.js-reset-scores');
const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let computerPlayer = "O";
let scores = JSON.parse(localStorage.getItem('scores')) || {
  X: {wins: 0, loses: 0, ties: 0},
  O: {wins: 0, loses: 0, ties: 0}
};
let playing = true;

playGame();
updateScoreText();
resetScores();

function playGame() {
  cells.forEach(cell => cell.addEventListener("click", cellClicked));
  restartBtn.addEventListener("click", restartGame);
  statusText.textContent = `${currentPlayer} 's turn`;
  
  playing = true;
}

function computerMove() {
  const emptyCells = board
  .map((value, index) => value === "" ? index : null)
    .filter(index => index !== null);
  
  if (emptyCells.length > 0 && playing) {
    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const cellIndex = emptyCells[randomIndex];
    const cell = cells[cellIndex];
    board[cellIndex] = computerPlayer;
    
    const img = document.createElement("img");
    img.src = "image/O.png";
    img.classList.add("xo-img");
    cell.appendChild(img);
    
    checkWinner();
  }
}

function cellClicked() {
  const cellIndex = this.getAttribute('cellIndex');
  
  if (board[cellIndex] !== "" || !playing) return;
  
  updateCell(this, cellIndex);
  checkWinner(); // If no winner, changePlayer() will be called inside checkWinner()
}

function updateCell(cell, index) {
  board[index] = currentPlayer;
  const img = document.createElement("img");
  img.src = currentPlayer === "X" ? "image/X.png" : "image/O.png";
  img.classList.add("xo-img");
  cell.appendChild(img);
}

function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `${currentPlayer} 's turn`;
  
  if (currentPlayer === "O" && playing) {
    setTimeout(() => computerMove(), 500);
  }
}

function checkWinner() {
  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      statusText.textContent = `${currentPlayer} wins!`;
      scores[currentPlayer].wins++;
      scores[currentPlayer === "X" ? "O" : "X"].loses++;
      playing = false;
      updateScoreText();
      
      showWiningConditions(`${currentPlayer} wins!`);
      return;
    }
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a tie!";
    scores.X.ties++;
    scores.O.ties++;
    playing = false;
    updateScoreText();
    showWiningConditions(`It's a Tie`);
    return;
  }

  changePlayer();
}

function showWiningConditions(message){
    document.querySelector('.wining-condition').innerHTML = `
    
  <div class="condition-fade-background"></div>
    <div class="condition-container">
      <div class="message">${message}</div>
        <div class="restart-button-section">
          <button class="yes-playagain-btn">Play Again</button>
       </div>
    </div>
  `;
  }
  
  document.querySelector('.wining-condition').addEventListener('click', () => {
     if (event.target.classList.contains('yes-playagain-btn')) {
       restartGame();
       hideResetOption();
     }
  });
  
  
function restartGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  playing = true;
  statusText.textContent = `${currentPlayer} 's turn`;
  
  cells.forEach(cell => {
    cell.innerHTML = "";
  });
}

function updateScoreText() {
  scoreText.innerHTML = `
    <table border="1" cellpadding="20" cellspacing="1">
      <thead>
        <tr>
          <th>Player</th>
          <th>Wins</th>
          <th>Loses</th>
          <th>Ties</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="x-player-table">X</td>
          <td class="score-stats">${scores.X.wins}</td>
          <td class="score-stats">${scores.X.loses}</td>
          <td class="score-stats">${scores.X.ties}</td>
        </tr>
        <tr>
          <td class="y-player-table">O</td>
          <td class="score-stats">${scores.O.wins}</td>
          <td class="score-stats">${scores.O.loses}</td>
          <td class="score-stats">${scores.O.ties}</td>
        </tr>
      </tbody>
    </table>
  `;
  saveStorage();
}

 document.querySelector('.js-reset-scores').addEventListener('click', () => {
    showResetOption();
});

function showResetOption(){
  document.querySelector('.reset-option').innerHTML = `
  <div class="fade-background"></div>
    <div class="option-container">
      <div class="textContent">
        Are you sure you want to reset score?
      </div>
    <div class="button-section">
        <button class="yes-btn js-reset-option">Yes</button>
        <button class="no-btn js-reset-option">No</button>
    </div>
   </div>
  `;
}

function hideResetOption(){
  document.querySelector('.wining-condition').innerHTML = '';
  
  document.querySelector('.reset-option').innerHTML = '';
}

document.querySelector('.reset-option').addEventListener('click', (event) => {
  if (event.target.classList.contains('yes-btn')){
    resetScores();
    updateScoreText();
    hideResetOption();
  } else if (event.target.classList.contains('no-btn')){
    hideResetOption();
  }
});

function resetScores(){
  resetScoreBtn.addEventListener("click", () => {
    scores.X = {wins: 0, loses: 0, ties: 0};
    scores.O = {wins: 0, loses: 0, ties: 0};
    
    saveStorage();
  });
}

function saveStorage(){
  localStorage.setItem('scores', JSON.stringify(scores));
}