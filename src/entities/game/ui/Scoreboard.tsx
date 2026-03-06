import { Card, CardContent } from "@/shared/ui/card";
import type { Player, Scoreboard as ScoreboardType } from "../model/types";

/** Props for the Scoreboard component. */
interface ScoreboardProps {
	scoreboard: ScoreboardType;
	currentPlayer: Player;
}

/** Displays win counts for X and O, draws, and highlights the current player. */
export function Scoreboard({ scoreboard, currentPlayer }: ScoreboardProps) {
	return (
		<Card className="w-fit">
			<CardContent>
				<div className="flex items-center gap-6 text-center">
					<div
						data-testid="score-x"
						data-active={currentPlayer === "X" ? "true" : undefined}
						className={`flex flex-col items-center px-4 py-2 rounded-lg transition-colors ${
							currentPlayer === "X"
								? "bg-blue-100 dark:bg-blue-900/30"
								: ""
						}`}
					>
						<span className="text-sm font-medium text-muted-foreground">
							Player X
						</span>
						<span className="text-2xl font-bold text-blue-600">
							{scoreboard.playerXWins}
						</span>
					</div>

					<div className="flex flex-col items-center px-4 py-2">
						<span className="text-sm font-medium text-muted-foreground">
							Draws
						</span>
						<span className="text-2xl font-bold">{scoreboard.draws}</span>
					</div>

					<div
						data-testid="score-o"
						data-active={currentPlayer === "O" ? "true" : undefined}
						className={`flex flex-col items-center px-4 py-2 rounded-lg transition-colors ${
							currentPlayer === "O"
								? "bg-red-100 dark:bg-red-900/30"
								: ""
						}`}
					>
						<span className="text-sm font-medium text-muted-foreground">
							Player O
						</span>
						<span className="text-2xl font-bold text-red-600">
							{scoreboard.playerOWins}
						</span>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
