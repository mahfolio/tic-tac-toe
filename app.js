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
            
        }
    }

    function changeTurn(totalMoves) {
        currentPlayer = totalMoves % 2 === 0 ? player1 : player2;
    }

    return {
        player1,
        player2,
        currentPlayer,
    };
})();