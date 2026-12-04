const selectedSquare = {}

let currentMove = "white"
let oppositeMove = {
    ["black"]: "white",
    ["white"]: "black"
}

let legalMoves = {
    pawn: {
        range: 2,
        movesY: [+1, +2],
        movesX: [],
    }
};

function movePiece(squareNumber, selectedPiece, clickedSquare, lastSquare) {

    let lastValues = clickedSquare.ariaLabel.split(",")
    let lastPieceLabel = "piece"+(lastValues[1].replace(/ /g, "-"))
    let lastPieceColour = (selectedPiece.split(/ /g)[1])

    clickedSquare.classList.remove(lastPieceLabel, lastPieceColour)

    let pieceLabel = "piece"+(selectedPiece.replace(/ /g, "-"))
    let pieceColour = (selectedPiece.split(/ /g)[1])

    lastSquare[0].ariaLabel = lastSquare[0].id+", empty"
    lastSquare[0].classList.remove(pieceLabel, pieceColour)
    lastSquare[0].classList.remove("selected-piece")

    clickedSquare.classList.remove(oppositeMove[pieceColour])
    clickedSquare.classList.add(pieceColour)

    clickedSquare.classList.add(pieceLabel, pieceColour)
    clickedSquare.ariaLabel = clickedSquare.id+","+selectedPiece

    advanceMove()
}

function calculatePossibleMoves(currentPiece, currentSquare) {
    let pieceName = currentPiece.split(/ /g)[2]

    let range = legalMoves[pieceName].range
    let movesY = legalMoves[pieceName].movesY
    let movesX = legalMoves[pieceName].movesX

    let validSquares = {}

    for (let value of movesY) {
        
    }
    

    return true
}

function squareClicked(square) {
    let values = square.ariaLabel.split(",")
    let squareNumber = values[0]
    let currentPiece = values[1]

    /* clicked emoty square whilst holding piece */
    
    if (currentPiece == " empty" || square.classList.contains(oppositeMove[currentMove])) {
        if (selectedSquare[0]) {
            if (calculatePossibleMoves(selectedSquare[1])) {

                movePiece(squareNumber, selectedSquare[1], square, selectedSquare)

                selectedSquare[0] = undefined     
                selectedSquare[1] = undefined
            }
        }
        return
    }

    if (selectedSquare[0]) {
    
    }
    else {
        selectedSquare[0] = square
        selectedSquare[1] = currentPiece

        square.classList.add("selected-piece")
    }

}

function advanceMove() {
    let nextMove = document.getElementById("next-move")

    currentMove = oppositeMove[currentMove]
    nextMove.textContent = currentMove+" to move"
}

let blackTimer
let whiteTimer

document.addEventListener("DOMContentLoaded", () => {
    let board = document.getElementById("board")

    console.log(board)
    for (let row of board.querySelectorAll(".rank")) {
        for (let square of row.children) {

            square.addEventListener("click", (event) => {
                squareClicked(square)
            })
        }

    }
})


