const twoPlayerBtn = document.getElementById("twoPlayerBtn");
const computerBtn = document.getElementById("computerBtn");

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");

// CREATE GAME VARIABLES
let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameActive = false;
let vsComputer = false;

// SET UP THE WINNING COMBINATIONS
// (THIS IS THE CORE LOGIC THAT TELLS JAVASCRIPT HOW PLAYER WINS
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
];
//

// SET UP GAME FUNCTIONS
twoPlayerBtn.addEventListener("click", () => {
    vsComputer = false;
    startGame();
});

computerBtn.addEventListener("click", () => {
    vsComputer = true;
    startGame();
});

function startGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    cells.forEach(cell => {
        cell.textContent = "";
    });
}
//

// FUNCTION TO HANDLE CELL CLICK LOGIC
cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function handleCellClick(event) {
    const clickedCell = event.target;

    const index = clickedCell.dataset.index;

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;

    clickedCell.textContent = currentPlayer;

    checkWinner();

    if(!gameActive) return;

    switchPlayer();

    if (vsComputer && currentPlayer === "O" && gameActive) {
        computerMove();
    }
}
//

// SWITCH PLAYER FUNCTION
function switchPlayer() {
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// DETECT WIN FUNCTION
function checkWinner() {
    let winner = false;

    winningCombinations.forEach((combination) => {
        const [a, b, c] = combination;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            winner = true;
        }
    });

    if (winner) {
        statusText.textContent = `Player ${currentPlayer} Wins`;

        gameActive = false;

        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";

        gameActive = false;
    }
}

// FUNCTION FOR COMPUTER AI
function computerMove() {
    let emptyCells = [];

    board.forEach((cell, index) => {
        if (cell === "") {
            emptyCells.push(index);
        }
    });

    const randomIndex =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    board[randomIndex] = "O";

    cells[randomIndex].textContent = "O";

    checkWinner();
    
    if (!gameActive) return;

    switchPlayer();
}

// FUNCTION TO SET RESTART BUTTON
restartBtn.addEventListener("click", startGame);
