const selectedSquare = {}

let currentMove = "white"
let oppositeMove = {
    ["black"]: "white",
    ["white"]: "black"
}

let legalMoves = {
    pawn: {
        range: 2,
        moves: [[0, +1], [0, +2]],
        longRange: false
    },
    knight: {
        range: 2,
        moves: [[-1, +2], [+1, +2], [+2, +1], [-2, +1], [-1, -2], [+1, -2],[+2, -1],[-2, -1]],
        longRange: false

    },
    rook: {
        range: 8,
        moves: [[0, +99], [0,-99], [-99, 0], [1,0]],
        longRange: true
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

function calculatePossibleMoves(currentPiece, currentSquare, targetSquare) {
    let pieceName = currentPiece.split(/ /g)[2]

    let squareLetter = currentSquare.id.split("")[0]
    let squareNumber = parseInt(currentSquare.id.split("")[1])

    let range = legalMoves[pieceName].range
    let moves = legalMoves[pieceName].moves

    let result = false
    let validSquares = []

    for (let value of moves) {
        let colourReverseMult = 1
        if (currentMove == "black") { colourReverseMult = -1 }

        let moveX = value[0]
        let moveY = value[1] * colourReverseMult

        let letterNumber = squareLetter.charCodeAt(0)

        if (legalMoves[pieceName].longRange) {
            for (let i = parseInt(1); i < 8; i++) {

                let validLetter = String.fromCharCode(letterNumber+moveX+i)
                let validNumber = squareNumber + moveY+i

                let validId = validLetter + validNumber
                let validSquare = document.getElementById(validId)

                console.log(validId)
                
                if (! validSquare.ariaLabel.includes("empty")) {
                    break
                }

                validSquares.push(validId)
            }
        }
        else {
            let validLetter = String.fromCharCode(letterNumber+moveX)
            let validNumber = squareNumber + moveY

            let validId = validLetter + validNumber

            validSquares.push(validId) 
        }

        console.log(validSquares)
    }

    return (validSquares.includes(targetSquare.id))
}

function squareClicked(square) {
    let values = square.ariaLabel.split(",")
    let squareNumber = values[0]
    let currentPiece = values[1]

    /* clicked emoty square whilst holding piece */
    
    if (currentPiece == " empty" || square.classList.contains(oppositeMove[currentMove])) {
        if (selectedSquare[0]) {
            if (calculatePossibleMoves(selectedSquare[1], selectedSquare[0], square)) {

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


