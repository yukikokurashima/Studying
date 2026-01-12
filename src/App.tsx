import { useState } from "react";
import "./App.css";

type Player = "🏋️‍♀️" | "🏋️" | null;

// 🔹 Winner calculation function
function calculateWinner(board: Player[]): Player {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}

export default function App() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("🏋️‍♀️");

  const winner = calculateWinner(board);

  function handleClick(index: number) {
    if (board[index] !== null || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    setCurrentPlayer(currentPlayer === "🏋️‍♀️" ? "🏋️" : "🏋️‍♀️");
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("🏋️‍♀️");
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>

      <p>
        {winner
          ? `Winner: ${winner}`
          : `Current Player: ${currentPlayer}`}
      </p>

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <button onClick={resetGame} style={{ marginTop: "20px" }}>
        Reset Game
      </button>
    </div>
  );
}
