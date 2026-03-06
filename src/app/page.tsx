import Link from "next/link";
import { getAllGames } from "@/shared/lib/game-registry";
import "@/shared/lib/game-registry/register-games";

export default function HomePage() {
	const games = getAllGames();

	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-8">
			<h1 className="text-4xl font-bold mb-2">Web Games Platform</h1>
			<p className="text-muted-foreground mb-8">Choose a game to play</p>

			<div className="grid gap-4 w-full max-w-md">
				{games.map((game) => (
					<Link
						key={game.id}
						href={game.route}
						className="block rounded-lg border bg-card p-6 shadow-sm transition-colors hover:bg-accent"
					>
						<h2 className="text-xl font-semibold">{game.name}</h2>
						<p className="text-sm text-muted-foreground mt-1">
							{game.description}
						</p>
						<p className="text-xs text-muted-foreground mt-2">
							{game.minPlayers}–{game.maxPlayers} players
						</p>
					</Link>
				))}
			</div>
		</main>
	);
}
