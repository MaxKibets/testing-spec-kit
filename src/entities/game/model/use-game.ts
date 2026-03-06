"use client";

import { useCallback, useState } from "react";
import { checkWinner, createEmptyBoard, isDraw } from "./game-logic";
import type { GameState } from "./types";

/** Hook managing game state: board, moves, and round reset. */
export function useGame() {
	const [gameState, setGameState] = useState<GameState>(() => ({
		board: createEmptyBoard(),
		currentPlayer: "X",
		status: { kind: "playing" },
	}));

	const makeMove = useCallback((cellIndex: number) => {
		setGameState((prev) => {
			if (prev.status.kind !== "playing") return prev;
			if (prev.board[cellIndex] !== null) return prev;

			const newBoard = [...prev.board] as GameState["board"];
			newBoard[cellIndex] = prev.currentPlayer;

			const winResult = checkWinner(newBoard);
			if (winResult) {
				return {
					board: newBoard,
					currentPlayer: prev.currentPlayer,
					status: { kind: "won", winner: winResult.winner, line: winResult.line },
				};
			}

			if (isDraw(newBoard)) {
				return {
					board: newBoard,
					currentPlayer: prev.currentPlayer,
					status: { kind: "draw" },
				};
			}

			return {
				board: newBoard,
				currentPlayer: prev.currentPlayer === "X" ? "O" : "X",
				status: { kind: "playing" },
			};
		});
	}, []);

	const resetRound = useCallback(() => {
		setGameState({
			board: createEmptyBoard(),
			currentPlayer: "X",
			status: { kind: "playing" },
		});
	}, []);

	return { gameState, makeMove, resetRound };
}
