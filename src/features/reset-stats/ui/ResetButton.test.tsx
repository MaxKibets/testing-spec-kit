import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ResetButton } from "./ResetButton";

describe("ResetButton", () => {
	it("renders a Reset button", () => {
		render(<ResetButton onConfirm={vi.fn()} />);
		expect(screen.getByRole("button", { name: /reset/i })).toBeInTheDocument();
	});

	it("shows confirmation dialog on click", async () => {
		const user = userEvent.setup();
		render(<ResetButton onConfirm={vi.fn()} />);
		await user.click(screen.getByRole("button", { name: /reset/i }));
		expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
	});

	it("calls onConfirm when confirmed", async () => {
		const user = userEvent.setup();
		const handleConfirm = vi.fn();
		render(<ResetButton onConfirm={handleConfirm} />);
		await user.click(screen.getByRole("button", { name: /reset/i }));
		await user.click(screen.getByRole("button", { name: /confirm/i }));
		expect(handleConfirm).toHaveBeenCalledOnce();
	});

	it("does not call onConfirm when cancelled", async () => {
		const user = userEvent.setup();
		const handleConfirm = vi.fn();
		render(<ResetButton onConfirm={handleConfirm} />);
		await user.click(screen.getByRole("button", { name: /reset/i }));
		await user.click(screen.getByRole("button", { name: /cancel/i }));
		expect(handleConfirm).not.toHaveBeenCalled();
	});
});
