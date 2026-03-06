import { Suspense } from "react";
import { GameWidget } from "@/widgets/tic-tac-toe-game";

export function TicTacToePage() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-8">
			<h1 className="text-4xl font-bold mb-8">Tic-Tac-Toe</h1>
			<Suspense
				fallback={
					<div className="text-muted-foreground">Loading game...</div>
				}
			>
				<GameWidget />
			</Suspense>
		</main>
	);
}
