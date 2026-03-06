# Implementation Plan: Tic-Tac-Toe Game

**Branch**: `001-tic-tac-toe` | **Date**: 2026-03-06 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-tic-tac-toe/spec.md`

## Summary

Implement a two-player Tic-Tac-Toe game as the first game module in
the Web Games Platform. The game features a 3x3 board with alternating
turns, win/draw detection with visual feedback (winning line highlight,
result popups), a session-persistent scoreboard, and a reset mechanism
with confirmation. Built as a self-contained FSD entity slice with a
game registry for future game modules. Uses Next.js App Router with PPR
for a static shell and client-side game logic.

## Technical Context

**Language/Version**: TypeScript (strict mode) on Node.js >= 18
**Primary Dependencies**: Next.js (App Router, PPR), React, Shadcn UI, Tailwind CSS
**Storage**: React state (game board) + sessionStorage (scoreboard stats)
**Testing**: Vitest + React Testing Library
**Target Platform**: Modern browsers (desktop + mobile)
**Project Type**: Web application (game platform)
**Performance Goals**: Instant interactions (<16ms per move), <1s page load
**Constraints**: Client-side only (no backend), session-scoped data, WCAG 2.1 AA
**Scale/Scope**: Single game module, 2 players per session, ~15 components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Gate | Status |
|---|-----------|------|--------|
| I | Feature-Sliced Design | Code organized in FSD layers (app/pages/widgets/features/entities/shared) with barrel exports and strict import rules | ✅ PASS |
| II | Test-First (NON-NEGOTIABLE) | Every entity, feature, and shared utility has co-located unit tests. TDD Red-Green-Refactor enforced. | ✅ PASS |
| III | Documentation-First | JSDoc on all exports, README per FSD slice, inline comments on game logic | ✅ PASS |
| IV | Component-Driven UI | Shadcn primitives for Dialog, Button, Card. Tailwind for styling. TypeScript strict props. WCAG 2.1 AA. | ✅ PASS |
| V | Game Modularity | Self-contained entity slice. Exposes GameConfig/GameState/GameActions. Registered via game registry. No cross-game deps. | ✅ PASS |

**Post-Phase 1 re-check**: All gates pass. The project structure, data
model, and component design comply with all five constitutional
principles. No violations to track.

## Project Structure

### Documentation (this feature)

```text
specs/001-tic-tac-toe/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/                                  # Next.js App Router routes
├── layout.tsx                        # Root layout (providers, fonts, metadata)
├── page.tsx                          # Homepage / game listing
└── games/
    └── tic-tac-toe/
        └── page.tsx                  # Re-exports from @/pages/tic-tac-toe

src/
├── app/                              # FSD: app-wide setup
│   └── providers/
│       └── index.tsx
│
├── pages/                            # FSD: page compositions
│   └── tic-tac-toe/
│       ├── ui/
│       │   └── TicTacToePage.tsx
│       └── index.ts
│
├── widgets/                          # FSD: composite UI blocks
│   └── tic-tac-toe-game/
│       ├── ui/
│       │   └── GameWidget.tsx
│       └── index.ts
│
├── features/                         # FSD: user interactions
│   ├── make-move/
│   │   ├── ui/
│   │   │   └── GameCell.tsx
│   │   └── index.ts
│   └── reset-stats/
│       ├── ui/
│       │   └── ResetButton.tsx
│       └── index.ts
│
├── entities/                         # FSD: domain models + UI
│   └── game/
│       ├── model/
│       │   ├── types.ts
│       │   ├── game-logic.ts
│       │   ├── use-game.ts
│       │   ├── use-scoreboard.ts
│       │   └── *.test.ts(x)
│       ├── ui/
│       │   ├── Board.tsx
│       │   ├── Scoreboard.tsx
│       │   ├── TurnIndicator.tsx
│       │   ├── ResultDialog.tsx
│       │   └── *.test.tsx
│       └── index.ts
│
└── shared/                           # FSD: shared utilities
    ├── ui/                           # Shadcn components (Dialog, Button, Card, AlertDialog)
    ├── lib/
    │   └── game-registry/
    │       ├── registry.ts
    │       ├── types.ts
    │       ├── registry.test.ts
    │       └── index.ts
    └── config/
        └── index.ts
```

**Structure Decision**: FSD-compliant web application with Next.js App
Router at root level for routing. All FSD layers under `src/`. Route
files in `app/` are thin re-exports from `src/pages/` as recommended
by FSD documentation for Next.js integration.

## Complexity Tracking

> No violations detected. All design choices align with constitutional
> principles. No entries needed.
