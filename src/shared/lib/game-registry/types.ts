/** Metadata for a registered game (id, name, route, player counts). */
export interface GameConfig {
	id: string;
	name: string;
	description: string;
	route: string;
	minPlayers: number;
	maxPlayers: number;
}

/** Callbacks for game actions: make move, reset round, reset stats. */
export interface GameActions {
	makeMove: (cellIndex: number) => void;
	resetRound: () => void;
	resetStats: () => void;
}
