/** Value of a single cell: X, O, or empty. */
export type CellValue = "X" | "O" | null;

/** Player identifier. */
export type Player = "X" | "O";

/** 3x3 board represented as a tuple of 9 cells. */
export type Board = [
	CellValue,
	CellValue,
	CellValue,
	CellValue,
	CellValue,
	CellValue,
	CellValue,
	CellValue,
	CellValue,
];

/** Indices of three cells forming a winning line (row, column, or diagonal). */
export type WinningLine = [number, number, number];

/** Discriminated union: playing, won (with winner and line), or draw. */
export type GameStatus =
	| { kind: "playing" }
	| { kind: "won"; winner: Player; line: WinningLine }
	| { kind: "draw" };

/** Full game state: board, current player, and status. */
export interface GameState {
	board: Board;
	currentPlayer: Player;
	status: GameStatus;
}

/** Win/draw counts for X, O, and draws. */
export interface Scoreboard {
	playerXWins: number;
	playerOWins: number;
	draws: number;
}
