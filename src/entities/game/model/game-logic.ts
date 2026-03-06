import type { Board, Player, WinningLine } from "./types";

/** All 8 possible winning lines (3 rows, 3 columns, 2 diagonals). */
export const WINNING_LINES: WinningLine[] = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];

/** Returns a fresh 3x3 board with all cells empty. */
export function createEmptyBoard(): Board {
	return [null, null, null, null, null, null, null, null, null];
}

/** Returns winner and winning line if one exists, otherwise null. */
export function checkWinner(
	board: Board,
): { winner: Player; line: WinningLine } | null {
	for (const line of WINNING_LINES) {
		const [a, b, c] = line;
		if (board[a] && board[a] === board[b] && board[a] === board[c]) {
			return { winner: board[a] as Player, line };
		}
	}
	return null;
}

/** Returns true if all cells are filled with no winner. */
export function isDraw(board: Board): boolean {
	return board.every((cell) => cell !== null);
}
