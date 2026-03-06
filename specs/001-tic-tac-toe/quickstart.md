# Quickstart: Tic-Tac-Toe Game

**Branch**: `001-tic-tac-toe` | **Date**: 2026-03-06

## Prerequisites

- Node.js >= 18
- pnpm >= 9

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

Open http://localhost:3000/games/tic-tac-toe to play.

## Testing

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests for a specific slice
pnpm test src/entities/game/
```

## Linting & Formatting

```bash
pnpm lint
pnpm format
```

## Project Structure

```text
app/                                  # Next.js App Router routes
├── layout.tsx                        # Root layout (providers, fonts)
├── page.tsx                          # Homepage
└── games/
    └── tic-tac-toe/
        └── page.tsx                  # Route → re-exports from FSD pages

src/
├── app/                              # FSD: app layer
│   └── providers/
│       └── index.tsx                 # App-wide providers
│
├── pages/                            # FSD: page compositions
│   └── tic-tac-toe/
│       ├── ui/
│       │   └── TicTacToePage.tsx     # Page composition
│       └── index.ts                  # Public API
│
├── widgets/                          # FSD: composite UI blocks
│   └── tic-tac-toe-game/
│       ├── ui/
│       │   └── GameWidget.tsx        # Board + Scoreboard + Reset
│       └── index.ts                  # Public API
│
├── features/                         # FSD: user interactions
│   ├── make-move/
│   │   ├── ui/
│   │   │   └── GameCell.tsx          # Clickable cell
│   │   └── index.ts
│   └── reset-stats/
│       ├── ui/
│       │   └── ResetButton.tsx       # Reset with confirmation
│       └── index.ts
│
├── entities/                         # FSD: domain models + UI
│   └── game/
│       ├── model/
│       │   ├── types.ts              # GameState, Board, Player, etc.
│       │   ├── game-logic.ts         # Win detection, move validation
│       │   ├── use-game.ts           # Game state hook
│       │   ├── use-scoreboard.ts     # Scoreboard hook (sessionStorage)
│       │   ├── game-logic.test.ts    # Game logic unit tests
│       │   ├── use-game.test.ts      # Hook tests
│       │   └── use-scoreboard.test.ts
│       ├── ui/
│       │   ├── Board.tsx             # 3x3 grid component
│       │   ├── Scoreboard.tsx        # Score display
│       │   ├── TurnIndicator.tsx     # Current turn label + highlight
│       │   ├── ResultDialog.tsx      # Win/draw popup
│       │   ├── Board.test.tsx        # Component tests
│       │   ├── Scoreboard.test.tsx
│       │   ├── TurnIndicator.test.tsx
│       │   └── ResultDialog.test.tsx
│       └── index.ts                  # Public API
│
└── shared/                           # FSD: shared utilities
    ├── ui/                           # Shadcn components
    ├── lib/
    │   └── game-registry/
    │       ├── registry.ts           # Game discovery/registration
    │       ├── types.ts              # GameConfig, GameActions interfaces
    │       ├── registry.test.ts
    │       └── index.ts
    └── config/
        └── index.ts

## Key Files

| File | Purpose |
|------|---------|
| `src/entities/game/model/game-logic.ts` | Pure functions: win detection, move validation, draw check |
| `src/entities/game/model/use-game.ts` | React hook managing board state and turn alternation |
| `src/entities/game/model/use-scoreboard.ts` | React hook for score tracking with sessionStorage |
| `src/entities/game/ui/Board.tsx` | 3x3 grid rendering cells as Shadcn Buttons |
| `src/entities/game/ui/ResultDialog.tsx` | Shadcn Dialog for win/draw results |
| `src/features/reset-stats/ui/ResetButton.tsx` | Shadcn AlertDialog for reset confirmation |
| `src/shared/lib/game-registry/registry.ts` | Game registry for dynamic game discovery |

## Validation

After implementation, verify:

1. Open http://localhost:3000/games/tic-tac-toe
2. Click cells to place marks — turns alternate (X first)
3. Complete a line of 3 — winning cells highlight, popup shows winner
4. Dismiss popup — board resets, scoreboard increments
5. Fill all 9 cells without a line — draw popup appears
6. Click Reset — confirmation appears, confirming clears all stats
7. Navigate away and back — scoreboard stats preserved
8. All tests pass: `pnpm test`
```
