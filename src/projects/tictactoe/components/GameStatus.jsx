function GameStatus({ currentPlayer, winner, gameOver }) {
  if (gameOver) {
    if (winner === "DRAW") {
      return (
        <div className="game-status">
          <h2>It's a draw!</h2>
        </div>
      );
    }
    return (
      <div className="game-status">
            <h2>{winner} is winner!</h2>
      </div>
    );
  }
  return (
    <div className="game-status">
          <h2>Player {currentPlayer}'s turn</h2>
    </div>
  );
}

export default GameStatus;
