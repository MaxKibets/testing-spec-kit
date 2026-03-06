import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useGame } from "./use-game";

describe("useGame", () => {
	it("initializes with an empty board", () => {
		const { result } = renderHook(() => useGame());
		expect(result.current.gameState.board.every((c) => c === null)).toBe(true);
	});

	it("starts with player X", () => {
		const { result } = renderHook(() => useGame());
		expect(result.current.gameState.currentPlayer).toBe("X");
	});

	it("starts in playing status", () => {
		const { result } = renderHook(() => useGame());
		expect(result.current.gameState.status.kind).toBe("playing");
	});

	it("places X on the first move and switches to O", () => {
		const { result } = renderHook(() => useGame());
		act(() => result.current.makeMove(0));
		expect(result.current.gameState.board[0]).toBe("X");
		expect(result.current.gameState.currentPlayer).toBe("O");
	});

	it("alternates turns correctly", () => {
		const { result } = renderHook(() => useGame());
		act(() => result.current.makeMove(0));
		act(() => result.current.makeMove(1));
		expect(result.current.gameState.board[0]).toBe("X");
		expect(result.current.gameState.board[1]).toBe("O");
		expect(result.current.gameState.currentPlayer).toBe("X");
	});

	it("rejects moves on occupied cells", () => {
		const { result } = renderHook(() => useGame());
		act(() => result.current.makeMove(0));
		act(() => result.current.makeMove(0));
		expect(result.current.gameState.board[0]).toBe("X");
		expect(result.current.gameState.currentPlayer).toBe("O");
	});

	it("detects a win and updates status", () => {
		const { result } = renderHook(() => useGame());
		// X: 0, 1, 2 (top row)  O: 3, 4
		act(() => result.current.makeMove(0));
		act(() => result.current.makeMove(3));
		act(() => result.current.makeMove(1));
		act(() => result.current.makeMove(4));
		act(() => result.current.makeMove(2));

		expect(result.current.gameState.status.kind).toBe("won");
		if (result.current.gameState.status.kind === "won") {
			expect(result.current.gameState.status.winner).toBe("X");
			expect(result.current.gameState.status.line).toEqual([0, 1, 2]);
		}
	});

	it("detects a draw", () => {
		const { result } = renderHook(() => useGame());
		// X O X
		// X X O
		// O X O
		const moves = [0, 1, 2, 5, 3, 6, 4, 8, 7];
		for (const move of moves) {
			act(() => result.current.makeMove(move));
		}
		// After: X=0,2,3,4,7 O=1,5,6,8
		// Board: X O X / X X O / O X O => no winner, draw
		expect(result.current.gameState.status.kind).toBe("draw");
	});

	it("ignores moves after game is won", () => {
		const { result } = renderHook(() => useGame());
		act(() => result.current.makeMove(0));
		act(() => result.current.makeMove(3));
		act(() => result.current.makeMove(1));
		act(() => result.current.makeMove(4));
		act(() => result.current.makeMove(2)); // X wins

		const boardSnapshot = [...result.current.gameState.board];
		act(() => result.current.makeMove(5));
		expect(result.current.gameState.board).toEqual(boardSnapshot);
	});

	it("resets the round to a fresh board", () => {
		const { result } = renderHook(() => useGame());
		act(() => result.current.makeMove(0));
		act(() => result.current.resetRound());

		expect(result.current.gameState.board.every((c) => c === null)).toBe(true);
		expect(result.current.gameState.currentPlayer).toBe("X");
		expect(result.current.gameState.status.kind).toBe("playing");
	});
});
