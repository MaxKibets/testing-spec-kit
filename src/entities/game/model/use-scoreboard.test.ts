import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useScoreboard } from "./use-scoreboard";

describe("useScoreboard", () => {
	beforeEach(() => {
		sessionStorage.clear();
	});

	afterEach(() => {
		sessionStorage.clear();
	});

	it("starts with all zeros", () => {
		const { result } = renderHook(() => useScoreboard());
		expect(result.current.scoreboard).toEqual({
			playerXWins: 0,
			playerOWins: 0,
			draws: 0,
		});
	});

	it("increments Player X wins", () => {
		const { result } = renderHook(() => useScoreboard());
		act(() => result.current.incrementXWin());
		expect(result.current.scoreboard.playerXWins).toBe(1);
	});

	it("increments Player O wins", () => {
		const { result } = renderHook(() => useScoreboard());
		act(() => result.current.incrementOWin());
		expect(result.current.scoreboard.playerOWins).toBe(1);
	});

	it("increments draws", () => {
		const { result } = renderHook(() => useScoreboard());
		act(() => result.current.incrementDraw());
		expect(result.current.scoreboard.draws).toBe(1);
	});

	it("resets all stats to zero", () => {
		const { result } = renderHook(() => useScoreboard());
		act(() => {
			result.current.incrementXWin();
			result.current.incrementOWin();
			result.current.incrementDraw();
		});
		act(() => result.current.resetAll());
		expect(result.current.scoreboard).toEqual({
			playerXWins: 0,
			playerOWins: 0,
			draws: 0,
		});
	});

	it("persists to sessionStorage", () => {
		const { result } = renderHook(() => useScoreboard());
		act(() => result.current.incrementXWin());

		const stored = sessionStorage.getItem("web-games:tic-tac-toe:scoreboard");
		expect(stored).not.toBeNull();
		const parsed = JSON.parse(stored!);
		expect(parsed.playerXWins).toBe(1);
	});

	it("restores from sessionStorage on mount", () => {
		sessionStorage.setItem(
			"web-games:tic-tac-toe:scoreboard",
			JSON.stringify({ playerXWins: 3, playerOWins: 2, draws: 1 }),
		);
		const { result } = renderHook(() => useScoreboard());
		expect(result.current.scoreboard).toEqual({
			playerXWins: 3,
			playerOWins: 2,
			draws: 1,
		});
	});
});
