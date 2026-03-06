"use client";

import { useCallback, useState } from "react";
import { STORAGE_KEYS } from "@/shared/config";
import type { Scoreboard } from "./types";

const EMPTY_SCOREBOARD: Scoreboard = {
	playerXWins: 0,
	playerOWins: 0,
	draws: 0,
};

function loadFromSession(): Scoreboard {
	try {
		const raw = sessionStorage.getItem(STORAGE_KEYS.SCOREBOARD);
		if (!raw) return EMPTY_SCOREBOARD;
		return JSON.parse(raw) as Scoreboard;
	} catch {
		return EMPTY_SCOREBOARD;
	}
}

function saveToSession(scoreboard: Scoreboard): void {
	sessionStorage.setItem(STORAGE_KEYS.SCOREBOARD, JSON.stringify(scoreboard));
}

/** Hook managing scoreboard state with sessionStorage persistence. */
export function useScoreboard() {
	const [scoreboard, setScoreboard] = useState<Scoreboard>(loadFromSession);

	const update = useCallback((updater: (prev: Scoreboard) => Scoreboard) => {
		setScoreboard((prev) => {
			const next = updater(prev);
			saveToSession(next);
			return next;
		});
	}, []);

	const incrementXWin = useCallback(() => {
		update((prev) => ({ ...prev, playerXWins: prev.playerXWins + 1 }));
	}, [update]);

	const incrementOWin = useCallback(() => {
		update((prev) => ({ ...prev, playerOWins: prev.playerOWins + 1 }));
	}, [update]);

	const incrementDraw = useCallback(() => {
		update((prev) => ({ ...prev, draws: prev.draws + 1 }));
	}, [update]);

	const resetAll = useCallback(() => {
		update(() => EMPTY_SCOREBOARD);
	}, [update]);

	return { scoreboard, incrementXWin, incrementOWin, incrementDraw, resetAll };
}
