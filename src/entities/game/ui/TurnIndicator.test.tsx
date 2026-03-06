import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TurnIndicator } from "./TurnIndicator";

describe("TurnIndicator", () => {
	it("displays Player X's turn", () => {
		render(<TurnIndicator currentPlayer="X" />);
		expect(screen.getByText(/player x's turn/i)).toBeInTheDocument();
	});

	it("displays Player O's turn", () => {
		render(<TurnIndicator currentPlayer="O" />);
		expect(screen.getByText(/player o's turn/i)).toBeInTheDocument();
	});
});
