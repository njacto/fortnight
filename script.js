const selectedSquare = {}

function movePiece(squareNumber, selectedPiece, clickedSquare, lastSquare) {

    let pieceLabel = "piece"+(selectedPiece.replace(/ /g, "-"))
    let pieceColour = (selectedPiece.split(/ /g)[1])

    lastSquare[0].ariaLabel = lastSquare[0].id+", empty"
    lastSquare[0].classList.remove(pieceLabel, pieceColour)
    lastSquare[0].classList.remove("selected-piece")

    clickedSquare.classList.add(pieceLabel, pieceColour)
    clickedSquare.ariaLabel = clickedSquare.id+","+selectedPiece
}


function squareClicked(square) {
    let values = square.ariaLabel.split(",")
    let squareNumber = values[0]
    let currentPiece = values[1]

    /* clicked emoty square whilst holding piece */
    
    if (currentPiece == " empty") {

        if (selectedSquare[0]) {
            movePiece(squareNumber, selectedSquare[1], square, selectedSquare)

            selectedSquare[0] = undefined     
            selectedSquare[1] = undefined
        }
        return
    }

    if (selectedSquare[0]) {

    }
    else {
        selectedSquare[0] = square
        selectedSquare[1] = currentPiece

    }

    square.classList.add("selected-piece")

}

let currentMove = "W"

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


