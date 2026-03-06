"use client";

import {
	Board,
	ResultDialog,
	ScoreboardDisplay,
	TurnIndicator,
	useGame,
	useScoreboard,
} from "@/entities/game";
import { ResetButton } from "@/features/reset-stats";

/** Full Tic-Tac-Toe game: scoreboard, board, turn indicator, result dialog, reset. */
export function GameWidget() {
	const { gameState, makeMove, resetRound } = useGame();
	const { scoreboard, incrementXWin, incrementOWin, incrementDraw, resetAll } =
		useScoreboard();

	const handleNewRound = () => {
		if (gameState.status.kind === "won") {
			if (gameState.status.winner === "X") incrementXWin();
			else incrementOWin();
		} else if (gameState.status.kind === "draw") {
			incrementDraw();
		}
		resetRound();
	};

	const handleReset = () => {
		resetAll();
		resetRound();
	};

	return (
		<div className="flex flex-col items-center gap-6">
			<ScoreboardDisplay
				scoreboard={scoreboard}
				currentPlayer={gameState.currentPlayer}
			/>
			<TurnIndicator currentPlayer={gameState.currentPlayer} />
			<Board
				board={gameState.board}
				status={gameState.status}
				onCellClick={makeMove}
			/>
			<ResultDialog status={gameState.status} onNewRound={handleNewRound} />
			<ResetButton onConfirm={handleReset} />
		</div>
	);
}
