export type {
	Board as BoardType,
	CellValue,
	GameState,
	GameStatus,
	Player,
	Scoreboard,
	WinningLine,
} from "./model/types";
export {
	WINNING_LINES,
	checkWinner,
	createEmptyBoard,
	isDraw,
} from "./model/game-logic";
export { useGame } from "./model/use-game";
export { useScoreboard } from "./model/use-scoreboard";
export { Board } from "./ui/Board";
export { TurnIndicator } from "./ui/TurnIndicator";
export { ResultDialog } from "./ui/ResultDialog";
export { Scoreboard as ScoreboardDisplay } from "./ui/Scoreboard";
