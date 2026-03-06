/** Available games with id, name, description, route, and player counts. */
export const GAMES = {
	TIC_TAC_TOE: {
		id: "tic-tac-toe",
		name: "Tic-Tac-Toe",
		description: "Classic two-player game on a 3x3 grid",
		route: "/games/tic-tac-toe",
		minPlayers: 2,
		maxPlayers: 2,
	},
} as const;

/** Keys used for localStorage/sessionStorage. */
export const STORAGE_KEYS = {
	SCOREBOARD: "web-games:tic-tac-toe:scoreboard",
} as const;
