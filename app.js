function createPlayer(marker) {
    function getMarker() {
        return marker;
    }

    let score = 0;

    return {
        getMarker,
        getScore: () => score,
        incrementScore: () => score++,
        resetScore: () => score = 0,
    };
}

let game = (function () {
    let board = Array(9).fill(null);
    let player1;
    let player2;
    let currentPlayer;
    let spot;
    let winner;

    let isGameOver = false;
    let isRoundOver = false;
    let roundCounter = 0;

    let mainElement = document.querySelector(".main");
    let gameBoard = document.querySelector(".game-board");
    let gameStateMessage = document.querySelector(".state-info");
    let gameScoreMessage = document.querySelector(".score-info");
    let roundWinnerMessage = document.querySelector(".winner-info");
    let resetButton = document.querySelector(".reset-button");

    function start() {
        player1 = createPlayer("X");
        player2 = createPlayer("O");
        currentPlayer = player1;
        gameStateMessage.textContent = `Round ${roundCounter + 1}: Player ${currentPlayer.getMarker()}'s turn.`;

        renderUI(board);
        listenToEvents();
    }

    function listenToEvents() {
        gameBoard.addEventListener("click", (e) => {
            if (isGameOver) return;
            if (isRoundOver) return;

            if (!e.target.classList.contains("spot")) return;

            const spot = parseInt(e.target.getAttribute("data-index"), 10);

            if (!isSpotEmpty(board, spot)) {
                gameStateMessage.textContent = `Round ${roundCounter + 1}: Player ${currentPlayer.getMarker()}'s turn. That spot is already taken. Please pick another one.`;
                return;
            }

            placeMarker(board, spot);
            renderUI(board);

            if (foundWinner(board)) {
                currentPlayer.incrementScore();
                roundWinnerMessage.textContent = `Player ${currentPlayer.getMarker()} wins!`;
                gameScoreMessage.textContent = `Score: Player ${currentPlayer.getMarker()} ${currentPlayer.getScore()} - Player ${currentPlayer === player1 ? player2.getMarker() : player1.getMarker()} ${currentPlayer === player1 ? player2.getScore() : player1.getScore()}`;
                handleRoundEnd(`Player ${currentPlayer.getMarker()} wins the game!`);
                return;
            } else if (isATie()) {
                roundWinnerMessage.textContent = `It's a tie!`;
                gameScoreMessage.textContent = `Score: Player X ${player1.getScore()} - Player O ${player2.getScore()}`;
                changeTurn();
                handleRoundEnd("It's a tie! No one wins the game!");
                return;
            }

            // // changeTurn(board.filter((square) => square !== null).length);
            changeTurn();
            roundWinnerMessage.textContent = "";
            gameStateMessage.textContent = `Round ${roundCounter + 1}: Player ${currentPlayer.getMarker()}'s turn.`;
        });

        resetButton.addEventListener("click", resetGame);
    }

    function renderUI(board) {
        gameBoard.replaceChildren();
        board.forEach((square, index) => {
            const spot = document.createElement("div");
            const marker = document.createElement("span");
            marker.textContent = square;
            spot.appendChild(marker);
            spot.classList.add("spot");
            spot.setAttribute("data-index", index);
            gameBoard.append(spot);
        });
    }

    function isSpotEmpty(board, index) {
        return index !== undefined && board[index] === null;
    }

    // function changeTurn(totalMoves) {
    //     currentPlayer = totalMoves % 2 === 0 ? player1 : player2;
    // }

    function changeTurn() {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }

    function placeMarker(board, spot) {
        board[spot] = currentPlayer.getMarker();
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

    function isATie() {
        return board.every((cell) => cell !== null);
    }

    function resetGame() {
        board = Array(9).fill(null);
        player1.resetScore();
        player2.resetScore();
        currentPlayer = player1;
        isGameOver = false;
        roundCounter = 0;
        gameStateMessage.textContent = `Round ${roundCounter + 1}: Player ${currentPlayer.getMarker()}'s turn.`;
        gameScoreMessage.textContent = "";
        roundWinnerMessage.textContent = "";
        renderUI(board);
    }

    function resetRound() {
        board = Array(9).fill(null);
        // currentPlayer = player1;
        isRoundOver = false;
        renderUI(board);
    }

    function handleRoundEnd(gameEndMessage) {
        roundCounter += 1;
        if (roundCounter === 3) {
            declareWinner();
            gameStateMessage.textContent = `Rounds are over!`;
            isGameOver = true;
            return;
        }
        isRoundOver = true;
        // roundWinnerMessage.textContent = "";
        gameStateMessage.textContent = `Round ${roundCounter + 1}: Player ${currentPlayer.getMarker()}'s turn.`;
        resetRound();
    }

    function declareWinner() {
        winner = player1.getScore() > player2.getScore() ? player1 : player2.getScore() > player1.getScore() ? player2 : null;
        if (winner) {
            gameScoreMessage.textContent = `Player ${winner.getMarker()} wins the game with a score of ${winner.getScore()}! Game over! Please reset the game to play again.`;
        } else {
            gameScoreMessage.textContent = `The game is a tie with both players scoring ${player1.getScore()}! Game over! Please reset the game to play again.`;
        }
    }

    return {
        board,
        player1,
        player2,
        currentPlayer,
        start,
    };
})();

game.start();