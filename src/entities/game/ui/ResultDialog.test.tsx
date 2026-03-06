import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ResultDialog } from "./ResultDialog";

describe("ResultDialog", () => {
	it("displays win message with player name", () => {
		render(
			<ResultDialog
				status={{ kind: "won", winner: "X", line: [0, 1, 2] }}
				onNewRound={vi.fn()}
			/>,
		);
		expect(screen.getByText(/player x wins/i)).toBeInTheDocument();
	});

	it("displays draw message", () => {
		render(
			<ResultDialog status={{ kind: "draw" }} onNewRound={vi.fn()} />,
		);
		expect(screen.getByText(/draw/i)).toBeInTheDocument();
	});

	it("does not render when game is still playing", () => {
		const { container } = render(
			<ResultDialog status={{ kind: "playing" }} onNewRound={vi.fn()} />,
		);
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("calls onNewRound when Play Again is clicked", async () => {
		const user = userEvent.setup();
		const handleNewRound = vi.fn();
		render(
			<ResultDialog
				status={{ kind: "won", winner: "O", line: [0, 3, 6] }}
				onNewRound={handleNewRound}
			/>,
		);
		await user.click(screen.getByText(/play again/i));
		expect(handleNewRound).toHaveBeenCalledOnce();
	});
});
