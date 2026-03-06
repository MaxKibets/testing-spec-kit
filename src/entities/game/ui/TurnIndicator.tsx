import type { Player } from "../model/types";

/** Props for the TurnIndicator component. */
interface TurnIndicatorProps {
	currentPlayer: Player;
}

/** Displays whose turn it is. */
export function TurnIndicator({ currentPlayer }: TurnIndicatorProps) {
	return (
		<p className="text-lg font-medium text-center" aria-live="polite">
			Player {currentPlayer}&apos;s turn
		</p>
	);
}
