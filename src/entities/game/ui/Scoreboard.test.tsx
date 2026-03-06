import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Scoreboard } from "./Scoreboard";

describe("Scoreboard", () => {
	it("displays Player X wins", () => {
		render(
			<Scoreboard
				scoreboard={{ playerXWins: 3, playerOWins: 1, draws: 2 }}
				currentPlayer="X"
			/>,
		);
		expect(screen.getByText("3")).toBeInTheDocument();
	});

	it("displays Player O wins", () => {
		render(
			<Scoreboard
				scoreboard={{ playerXWins: 0, playerOWins: 5, draws: 0 }}
				currentPlayer="O"
			/>,
		);
		expect(screen.getByText("5")).toBeInTheDocument();
	});

	it("displays draws count", () => {
		render(
			<Scoreboard
				scoreboard={{ playerXWins: 0, playerOWins: 0, draws: 4 }}
				currentPlayer="X"
			/>,
		);
		expect(screen.getByText("4")).toBeInTheDocument();
	});

	it("highlights active player X", () => {
		render(
			<Scoreboard
				scoreboard={{ playerXWins: 0, playerOWins: 0, draws: 0 }}
				currentPlayer="X"
			/>,
		);
		const xSection = screen.getByTestId("score-x");
		expect(xSection.dataset.active).toBe("true");
	});

	it("highlights active player O", () => {
		render(
			<Scoreboard
				scoreboard={{ playerXWins: 0, playerOWins: 0, draws: 0 }}
				currentPlayer="O"
			/>,
		);
		const oSection = screen.getByTestId("score-o");
		expect(oSection.dataset.active).toBe("true");
	});
});
