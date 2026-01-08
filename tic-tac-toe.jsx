import { useState } from "react";

export default function TicTacToe() {
  const emptyGrid = Array(3).fill(null).map(() => Array(3).fill(""));

  const [grid, setGrid] = useState(emptyGrid);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [status, setStatus] = useState("Player X's turn");
  const [isGameOver, setIsGameOver] = useState(false);

  function checkWinner(nextGrid) {
    const lines = [
      // rows
      [[0, 0], [0, 1], [0, 2]],
      [[1, 0], [1, 1], [1, 2]],
      [[2, 0], [2, 1], [2, 2]],
      // columns
      [[0, 0], [1, 0], [2, 0]],
      [[0, 1], [1, 1], [2, 1]],
      [[0, 2], [1, 2], [2, 2]],
      // diagonals
      [[0, 0], [1, 1], [2, 2]],
      [[0, 2], [1, 1], [2, 0]],
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      const v1 = nextGrid[a[0]][a[1]];
      const v2 = nextGrid[b[0]][b[1]];
      const v3 = nextGrid[c[0]][c[1]];
      if (v1 && v1 === v2 && v1 === v3) {
        return v1;
      }
    }

    const isTie = nextGrid.flat().every(cell => cell !== "");
    return isTie ? "TIE" : null;
  }

  function handleClick(row, col) {
    if (isGameOver || grid[row][col]) return;

    const nextGrid = grid.map(r => [...r]);
    nextGrid[row][col] = currentPlayer;

    const result = checkWinner(nextGrid);
    setGrid(nextGrid);

    if (result === "X" || result === "O") {
      setStatus(`Player ${result} wins!`);
      setIsGameOver(true);
    } else if (result === "TIE") {
      setStatus("It's a tie!");
      setIsGameOver(true);
    } else {
      const nextPlayer = currentPlayer === "X" ? "O" : "X";
      setCurrentPlayer(nextPlayer);
      setStatus(`Player ${nextPlayer}'s turn`);
    }
  }

  function resetGame() {
    setGrid(emptyGrid);
    setCurrentPlayer("X");
    setStatus("Player X's turn");
    setIsGameOver(false);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Tic-Tac-Toe</h1>
      <p className="mb-4 text-lg">{status}</p>

      <div className="grid grid-cols-3 gap-2">
        {grid.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => handleClick(r, c)}
              className="w-20 h-20 text-3xl font-bold bg-white border border-gray-400 rounded-lg hover:bg-gray-200"
            >
              {cell}
            </button>
          ))
        )}
      </div>

      <button
        onClick={resetGame}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Reset Game
      </button>
    </div>
  );
}
