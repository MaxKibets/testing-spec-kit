import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GameWidget } from "./GameWidget";

describe("GameWidget", () => {
	beforeEach(() => {
		sessionStorage.clear();
	});

	afterEach(() => {
		sessionStorage.clear();
	});

	it("renders all sub-components: board, scoreboard, turn indicator, reset button", () => {
		render(<GameWidget />);
		expect(screen.getByRole("group", { name: /game board/i })).toBeInTheDocument();
		expect(screen.getByText(/player x's turn/i)).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /reset/i })).toBeInTheDocument();
		expect(screen.getByTestId("score-x")).toBeInTheDocument();
		expect(screen.getByTestId("score-o")).toBeInTheDocument();
	});

	it("plays a full game to a win", async () => {
		const user = userEvent.setup();
		render(<GameWidget />);

		const cells = screen.getAllByRole("button").filter(
			(btn) => btn.getAttribute("aria-label")?.startsWith("Cell"),
		);

		// X wins top row: X(0), O(3), X(1), O(4), X(2)
		await user.click(cells[0]);
		await user.click(cells[3]);
		await user.click(cells[1]);
		await user.click(cells[4]);
		await user.click(cells[2]);

		expect(screen.getByText(/player x wins/i)).toBeInTheDocument();
	});

	it("resets the board after dismissing result dialog", async () => {
		const user = userEvent.setup();
		render(<GameWidget />);

		const cells = screen.getAllByRole("button").filter(
			(btn) => btn.getAttribute("aria-label")?.startsWith("Cell"),
		);

		await user.click(cells[0]);
		await user.click(cells[3]);
		await user.click(cells[1]);
		await user.click(cells[4]);
		await user.click(cells[2]);

		await user.click(screen.getByText(/play again/i));

		const newCells = screen.getAllByRole("button").filter(
			(btn) => btn.getAttribute("aria-label")?.startsWith("Cell"),
		);
		for (const cell of newCells) {
			expect(cell).toHaveTextContent("");
		}
	});
});
