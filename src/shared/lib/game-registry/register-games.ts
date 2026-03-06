import { GAMES } from "@/shared/config";
import { registerGame } from "./registry";

registerGame({
	id: GAMES.TIC_TAC_TOE.id,
	name: GAMES.TIC_TAC_TOE.name,
	description: GAMES.TIC_TAC_TOE.description,
	route: GAMES.TIC_TAC_TOE.route,
	minPlayers: GAMES.TIC_TAC_TOE.minPlayers,
	maxPlayers: GAMES.TIC_TAC_TOE.maxPlayers,
});
