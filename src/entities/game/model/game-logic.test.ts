import { describe, expect, it } from "vitest";
import {
	WINNING_LINES,
	checkWinner,
	createEmptyBoard,
	isDraw,
} from "./game-logic";
import type { Board, Player } from "./types";

describe("createEmptyBoard", () => {
	it("returns a 9-element array of nulls", () => {
		const board = createEmptyBoard();
		expect(board).toHaveLength(9);
		expect(board.every((cell) => cell === null)).toBe(true);
	});
});

describe("WINNING_LINES", () => {
	it("contains all 8 possible winning combinations", () => {
		expect(WINNING_LINES).toHaveLength(8);
	});

	it("includes 3 rows", () => {
		expect(WINNING_LINES).toContainEqual([0, 1, 2]);
		expect(WINNING_LINES).toContainEqual([3, 4, 5]);
		expect(WINNING_LINES).toContainEqual([6, 7, 8]);
	});

	it("includes 3 columns", () => {
		expect(WINNING_LINES).toContainEqual([0, 3, 6]);
		expect(WINNING_LINES).toContainEqual([1, 4, 7]);
		expect(WINNING_LINES).toContainEqual([2, 5, 8]);
	});

	it("includes 2 diagonals", () => {
		expect(WINNING_LINES).toContainEqual([0, 4, 8]);
		expect(WINNING_LINES).toContainEqual([2, 4, 6]);
	});
});

describe("checkWinner", () => {
	it("returns null for an empty board", () => {
		const board = createEmptyBoard();
		expect(checkWinner(board)).toBeNull();
	});

	it("detects X winning on top row", () => {
		const board: Board = ["X", "X", "X", null, null, null, null, null, null];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "X" as Player, line: [0, 1, 2] });
	});

	it("detects O winning on middle row", () => {
		const board: Board = [null, null, null, "O", "O", "O", null, null, null];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "O" as Player, line: [3, 4, 5] });
	});

	it("detects X winning on bottom row", () => {
		const board: Board = [null, null, null, null, null, null, "X", "X", "X"];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "X" as Player, line: [6, 7, 8] });
	});

	it("detects O winning on left column", () => {
		const board: Board = ["O", null, null, "O", null, null, "O", null, null];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "O" as Player, line: [0, 3, 6] });
	});

	it("detects X winning on center column", () => {
		const board: Board = [null, "X", null, null, "X", null, null, "X", null];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "X" as Player, line: [1, 4, 7] });
	});

	it("detects O winning on right column", () => {
		const board: Board = [null, null, "O", null, null, "O", null, null, "O"];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "O" as Player, line: [2, 5, 8] });
	});

	it("detects X winning on main diagonal", () => {
		const board: Board = ["X", null, null, null, "X", null, null, null, "X"];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "X" as Player, line: [0, 4, 8] });
	});

	it("detects O winning on anti-diagonal", () => {
		const board: Board = [null, null, "O", null, "O", null, "O", null, null];
		const result = checkWinner(board);
		expect(result).toEqual({ winner: "O" as Player, line: [2, 4, 6] });
	});

	it("returns null when no winner exists", () => {
		const board: Board = ["X", "O", "X", "X", "O", "O", "O", "X", null];
		expect(checkWinner(board)).toBeNull();
	});
});

describe("isDraw", () => {
	it("returns false for an empty board", () => {
		expect(isDraw(createEmptyBoard())).toBe(false);
	});

	it("returns false when there are still empty cells", () => {
		const board: Board = ["X", "O", "X", "X", "O", "O", "O", "X", null];
		expect(isDraw(board)).toBe(false);
	});

	it("returns true when all cells are filled", () => {
		const board: Board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
		expect(isDraw(board)).toBe(true);
	});

	it("returns true even when a winner exists (caller checks winner first)", () => {
		const board: Board = ["X", "X", "X", "O", "O", "X", "O", "X", "O"];
		expect(isDraw(board)).toBe(true);
	});
});

describe("win-on-last-cell priority", () => {
	it("checkWinner detects win even when board is full", () => {
		// X wins on diagonal with last cell placed at index 8
		const board: Board = ["X", "O", "O", "O", "X", "X", "X", "O", "X"];
		const result = checkWinner(board);
		expect(result).not.toBeNull();
		expect(result!.winner).toBe("X");
	});
});
