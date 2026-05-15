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
