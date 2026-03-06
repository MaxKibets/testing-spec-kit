"use client";

import { Button } from "@/shared/ui/button";
import type { Board as BoardType, GameStatus } from "../model/types";

/** Props for the Board component. */
interface BoardProps {
	board: BoardType;
	status: GameStatus;
	onCellClick: (index: number) => void;
}

/** Renders the 3x3 grid with cells; highlights winning line when game is won. */
export function Board({ board, status, onCellClick }: BoardProps) {
	const isGameOver = status.kind !== "playing";
	const winningCells =
		status.kind === "won" ? new Set(status.line) : new Set<number>();

	return (
		<div
			className="grid grid-cols-3 gap-2 w-fit"
			role="group"
			aria-label="Game board"
		>
			{board.map((cell, index) => {
				const isWinning = winningCells.has(index);
				return (
					<Button
						key={`cell-${index}`}
						variant={isWinning ? "default" : "outline"}
						className={`h-20 w-20 text-3xl font-bold ${
							isWinning
								? "bg-green-600 hover:bg-green-600 text-white border-green-600"
								: cell === "X"
									? "text-blue-600"
									: cell === "O"
										? "text-red-600"
										: ""
						}`}
						disabled={isGameOver}
						onClick={() => onCellClick(index)}
						aria-label={
							cell ? `Cell ${index + 1}: ${cell}` : `Cell ${index + 1}: empty`
						}
						data-winning={isWinning ? "true" : undefined}
					>
						{cell}
					</Button>
				);
			})}
		</div>
	);
}
