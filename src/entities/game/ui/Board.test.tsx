import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Board } from "./Board";
import type { Board as BoardType, GameStatus } from "../model/types";

const emptyBoard: BoardType = [null, null, null, null, null, null, null, null, null];
const playingStatus: GameStatus = { kind: "playing" };

describe("Board", () => {
	it("renders a 3x3 grid of 9 cells", () => {
		render(
			<Board
				board={emptyBoard}
				status={playingStatus}
				onCellClick={vi.fn()}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		expect(buttons).toHaveLength(9);
	});

	it("displays X and O marks in cells", () => {
		const board: BoardType = ["X", "O", null, null, null, null, null, null, null];
		render(
			<Board board={board} status={playingStatus} onCellClick={vi.fn()} />,
		);
		expect(screen.getByText("X")).toBeInTheDocument();
		expect(screen.getByText("O")).toBeInTheDocument();
	});

	it("calls onCellClick with the cell index", async () => {
		const handleClick = vi.fn();
		render(
			<Board
				board={emptyBoard}
				status={playingStatus}
				onCellClick={handleClick}
			/>,
		);
		const buttons = screen.getAllByRole("button");
		buttons[4].click();
		expect(handleClick).toHaveBeenCalledWith(4);
	});

	it("disables interaction when game is won", () => {
		const wonStatus: GameStatus = {
			kind: "won",
			winner: "X",
			line: [0, 1, 2],
		};
		const board: BoardType = ["X", "X", "X", "O", "O", null, null, null, null];
		const handleClick = vi.fn();
		render(
			<Board board={board} status={wonStatus} onCellClick={handleClick} />,
		);
		const buttons = screen.getAllByRole("button");
		for (const btn of buttons) {
			expect(btn).toBeDisabled();
		}
	});

	it("disables interaction when game is a draw", () => {
		const drawStatus: GameStatus = { kind: "draw" };
		const board: BoardType = ["X", "O", "X", "X", "X", "O", "O", "X", "O"];
		const handleClick = vi.fn();
		render(
			<Board board={board} status={drawStatus} onCellClick={handleClick} />,
		);
		const buttons = screen.getAllByRole("button");
		for (const btn of buttons) {
			expect(btn).toBeDisabled();
		}
	});

	it("highlights winning cells", () => {
		const wonStatus: GameStatus = {
			kind: "won",
			winner: "X",
			line: [0, 1, 2],
		};
		const board: BoardType = ["X", "X", "X", "O", "O", null, null, null, null];
		render(
			<Board board={board} status={wonStatus} onCellClick={vi.fn()} />,
		);
		const buttons = screen.getAllByRole("button");
		expect(buttons[0].dataset.winning).toBe("true");
		expect(buttons[1].dataset.winning).toBe("true");
		expect(buttons[2].dataset.winning).toBe("true");
		expect(buttons[3].dataset.winning).toBeUndefined();
	});
});
