function createPlayer(marker) {
    let playerMarker = marker;
    function isSpotEmpty(board, index) {
        return index !== undefined && board[index] === null;
    }

    return {
        playerMarker,
    };
}
