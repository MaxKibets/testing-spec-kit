import type { GameConfig } from "./types";

const registry = new Map<string, GameConfig>();

/** Registers a game config by id; throws if id already exists. */
export function registerGame(config: GameConfig): void {
	if (registry.has(config.id)) {
		throw new Error(`Game "${config.id}" is already registered`);
	}
	registry.set(config.id, config);
}

/** Returns the game config for the given id, or undefined. */
export function getGame(id: string): GameConfig | undefined {
	return registry.get(id);
}

/** Returns all registered game configs. */
export function getAllGames(): GameConfig[] {
	return Array.from(registry.values());
}

/** Only for testing - resets the registry to empty state */
export function resetRegistry(): void {
	registry.clear();
}
