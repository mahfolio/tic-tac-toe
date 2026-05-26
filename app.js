function createPlayer(marker) {
    let playerMarker = marker;

    function isSpotEmpty(board, index) {
        return index !== undefined && board[index] === null;
    }
    function putMarker(board, spot) {
        let index = spot - 1;

        while (!isSpotEmpty(board, index)) {
            const newSpot = +prompt(
                "Spot is already marked, pick a different spot (1-9):",
            );
            if (isNaN(newSpot) || newSpot < 1 || newSpot > 9) continue;
            index = newSpot - 1;
        }
        board[index] = playerMarker;
    }
    return {
        playerMarker,
        putMarker,
    };
}

let game = (function () {
    let board = Array(9).fill(null);
    let player1;
    let player2;
    let currentPlayer;
    let spot;

    function start() {
        player1 = createPlayer("X");
        player2 = createPlayer("O");

        let count = 0;
        while (count < 9) {
            changeTurn(count);
            spot = +prompt(
                `${currentPlayer.playerMarker}'s turn. Pick a spot (1-9):`,
            );
            currentPlayer.putMarker(board, spot);
            count++;
            if (foundWinner(board)) {
                console.log(`${currentPlayer.playerMarker} wins!`);
                return;
            }
        }
        console.log("It's a tie!");
    }

    function renderUI(board) {
        const mainElement = document.querySelector(".main");
        const gameBoard = document.querySelector(".game-board");
        // mainElement.innerHTML = "";
        board.forEach((square) => {
            const spot = document.createElement("div");
            spot.textContent = square;
            spot.classList.add("spot");
            gameBoard.append(spot);
        });
    }

    function changeTurn(totalMoves) {
        currentPlayer = totalMoves % 2 === 0 ? player1 : player2;
    }

    function foundWinner(board) {
        if (board[0] !== null && board[0] === board[3] && board[3] === board[6]) {
            return true;
        } else if (
            board[1] !== null &&
            board[1] === board[4] &&
            board[4] === board[7]
        ) {
            return true;
        } else if (
            board[2] !== null &&
            board[2] === board[5] &&
            board[5] === board[8]
        ) {
            return true;
        } else if (
            board[0] !== null &&
            board[0] === board[1] &&
            board[1] === board[2]
        ) {
            return true;
        } else if (
            board[3] !== null &&
            board[3] === board[4] &&
            board[4] === board[5]
        ) {
            return true;
        } else if (
            board[6] !== null &&
            board[6] === board[7] &&
            board[7] === board[8]
        ) {
            return true;
        } else if (
            board[0] !== null &&
            board[0] === board[4] &&
            board[4] === board[8]
        ) {
            return true;
        } else if (
            board[2] !== null &&
            board[2] === board[4] &&
            board[4] === board[6]
        ) {
            return true;
        }

        return false;
    }

    return {
        board,
        player1,
        player2,
        currentPlayer,
        start,
        renderUI,
    };
})();

game.renderUI(game.board);
