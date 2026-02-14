const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let mode = "player";

const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function createBoard() {
    boardElement.innerHTML = "";
    board.forEach((_, index) => {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = index;
        cell.addEventListener("click", handleClick);
        boardElement.appendChild(cell);
    });
}

function handleClick(e) {
    const index = e.target.dataset.index;

    if (!gameActive || board[index] !== "") return;

    makeMove(index, currentPlayer);

    if (mode === "ai" && gameActive && currentPlayer === "O") {
        setTimeout(aiMove, 300);
    }
}

function makeMove(index, player) {
    board[index] = player;
    document.querySelectorAll(".cell")[index].textContent = player;

    if (checkWinner(player)) {
        statusElement.textContent = `${player} Wins!`;
        gameActive = false;
    } else if (!board.includes("")) {
        statusElement.textContent = "It's a Draw!";
        gameActive = false;
    } else {
        currentPlayer = player === "X" ? "O" : "X";
        statusElement.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner(player) {
    return winningCombinations.some(combination => {
        return combination.every(index => board[index] === player);
    });
}

function aiMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < board.length; i++) {
        if (board[i] === "") {
            board[i] = "O";
            let score = minimax(board, 0, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    makeMove(move, "O");
}

function minimax(newBoard, depth, isMaximizing) {
    if (checkWinner("O")) return 10 - depth;
    if (checkWinner("X")) return depth - 10;
    if (!newBoard.includes("")) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < newBoard.length; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = "O";
                let score = minimax(newBoard, depth + 1, false);
                newBoard[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < newBoard.length; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = "X";
                let score = minimax(newBoard, depth + 1, true);
                newBoard[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;
    statusElement.textContent = "Player X's Turn";
    createBoard();
}

function setMode(selectedMode) {
    mode = selectedMode;
    resetGame();
}

resetGame();
