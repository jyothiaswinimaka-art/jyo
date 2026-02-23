const boardElement = document.getElementById("board");
const turnDisplay = document.getElementById("turn");

let selected = null;
let turn = "white";

const initialBoard = [
["♜","♞","♝","♛","♚","♝","♞","♜"],
["♟","♟","♟","♟","♟","♟","♟","♟"],
["","","","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["♙","♙","♙","♙","♙","♙","♙","♙"],
["♖","♘","♗","♕","♔","♗","♘","♖"]
];

let board = JSON.parse(JSON.stringify(initialBoard));

function createBoard() {
    boardElement.innerHTML = "";
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement("div");
            square.classList.add("square");
            square.classList.add((row + col) % 2 === 0 ? "white" : "black");
            square.dataset.row = row;
            square.dataset.col = col;
            square.textContent = board[row][col];
            square.addEventListener("click", handleClick);
            boardElement.appendChild(square);
        }
    }
}

function handleClick(e) {
    const row = e.target.dataset.row;
    const col = e.target.dataset.col;

    if (!selected) {
        if (board[row][col] !== "") {
            selected = {row, col};
            e.target.classList.add("selected");
        }
    } else {
        movePiece(selected.row, selected.col, row, col);
        selected = null;
        createBoard();
    }
}

function movePiece(r1, c1, r2, c2) {
    const piece = board[r1][c1];
    if (!piece) return;

    // Basic turn check
    if (turn === "white" && piece.charCodeAt(0) < 9818) return;
    if (turn === "black" && piece.charCodeAt(0) >= 9818) return;

    board[r2][c2] = piece;
    board[r1][c1] = "";

    turn = turn === "white" ? "black" : "white";
    turnDisplay.textContent = "Turn: " + turn.charAt(0).toUpperCase() + turn.slice(1);
}

createBoard();