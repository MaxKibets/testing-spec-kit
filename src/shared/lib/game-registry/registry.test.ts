import { afterEach, describe, expect, it } from "vitest";
import type { GameConfig } from "./types";
import { getAllGames, getGame, registerGame, resetRegistry } from "./registry";

const mockConfig: GameConfig = {
	id: "test-game",
	name: "Test Game",
	description: "A test game",
	route: "/games/test-game",
	minPlayers: 2,
	maxPlayers: 4,
};

describe("game registry", () => {
	afterEach(() => {
		resetRegistry();
	});

	it("registers a game and retrieves it by id", () => {
		registerGame(mockConfig);
		expect(getGame("test-game")).toEqual(mockConfig);
	});

	it("returns undefined for an unregistered game", () => {
		expect(getGame("nonexistent")).toBeUndefined();
	});

	it("returns all registered games", () => {
		const second: GameConfig = {
			id: "another",
			name: "Another",
			description: "Another game",
			route: "/games/another",
			minPlayers: 1,
			maxPlayers: 2,
		};
		registerGame(mockConfig);
		registerGame(second);
		expect(getAllGames()).toHaveLength(2);
		expect(getAllGames()).toContainEqual(mockConfig);
		expect(getAllGames()).toContainEqual(second);
	});

	it("throws on duplicate registration", () => {
		registerGame(mockConfig);
		expect(() => registerGame(mockConfig)).toThrow(
			/already registered/i,
		);
	});
});
