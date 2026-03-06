"use client";

import { Button } from "@/shared/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/shared/ui/dialog";
import type { GameStatus } from "../model/types";

/** Props for the ResultDialog component. */
interface ResultDialogProps {
	status: GameStatus;
	onNewRound: () => void;
}

/** Modal shown when the game ends (win or draw); offers "Play Again". */
export function ResultDialog({ status, onNewRound }: ResultDialogProps) {
	const isOpen = status.kind === "won" || status.kind === "draw";

	const title =
		status.kind === "won"
			? `Player ${status.winner} Wins!`
			: status.kind === "draw"
				? "It's a Draw!"
				: "";

	const description =
		status.kind === "won"
			? `Congratulations to Player ${status.winner}!`
			: status.kind === "draw"
				? "Great match! No one won this round."
				: "";

	return (
		<Dialog open={isOpen} onOpenChange={(open) => !open && onNewRound()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<Button onClick={onNewRound}>Play Again</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
