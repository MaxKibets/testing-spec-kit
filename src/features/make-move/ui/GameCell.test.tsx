import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GameCell } from "./GameCell";

describe("GameCell", () => {
	it("renders an empty cell", () => {
		render(<GameCell value={null} index={0} disabled={false} onClick={vi.fn()} />);
		const button = screen.getByRole("button");
		expect(button).toBeInTheDocument();
		expect(button).toHaveTextContent("");
	});

	it("renders X mark", () => {
		render(<GameCell value="X" index={0} disabled={false} onClick={vi.fn()} />);
		expect(screen.getByText("X")).toBeInTheDocument();
	});

	it("renders O mark", () => {
		render(<GameCell value="O" index={0} disabled={false} onClick={vi.fn()} />);
		expect(screen.getByText("O")).toBeInTheDocument();
	});

	it("dispatches click with cell index", () => {
		const handleClick = vi.fn();
		render(<GameCell value={null} index={4} disabled={false} onClick={handleClick} />);
		screen.getByRole("button").click();
		expect(handleClick).toHaveBeenCalledWith(4);
	});

	it("ignores clicks on occupied cells", () => {
		const handleClick = vi.fn();
		render(<GameCell value="X" index={0} disabled={false} onClick={handleClick} />);
		screen.getByRole("button").click();
		expect(handleClick).not.toHaveBeenCalled();
	});

	it("ignores clicks when disabled (game over)", () => {
		const handleClick = vi.fn();
		render(<GameCell value={null} index={0} disabled={true} onClick={handleClick} />);
		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
	});
});
