# Data Model: Tic-Tac-Toe Game

**Branch**: `001-tic-tac-toe` | **Date**: 2026-03-06

All data is client-side. No database or API involved.

## Types

### CellValue

Represents the contents of a single board cell.

```typescript
type CellValue = 'X' | 'O' | null;
```

### Player

Identifies which player is active.

```typescript
type Player = 'X' | 'O';
```

### Board

A 3x3 grid represented as a flat 9-element tuple. Indices map to
positions left-to-right, top-to-bottom (0=top-left, 8=bottom-right).

```typescript
type Board = [
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue,
  CellValue, CellValue, CellValue,
];
```

### WinningLine

Indices of the three cells forming a winning combination.

```typescript
type WinningLine = [number, number, number];
```

### GameStatus

Discriminated union for the current round status.

```typescript
type GameStatus =
  | { kind: 'playing' }
  | { kind: 'won'; winner: Player; line: WinningLine }
  | { kind: 'draw' };
```

### GameState

Complete state of a single round.

```typescript
interface GameState {
  board: Board;
  currentPlayer: Player;
  status: GameStatus;
}
```

### Scoreboard

Aggregated statistics across rounds within a session.

```typescript
interface Scoreboard {
  playerXWins: number;
  playerOWins: number;
  draws: number;
}
```

### GameConfig

Configuration interface for game registry (Constitution Principle V).

```typescript
interface GameConfig {
  id: string;           // 'tic-tac-toe'
  name: string;         // 'Tic-Tac-Toe'
  description: string;
  route: string;        // '/games/tic-tac-toe'
  minPlayers: number;   // 2
  maxPlayers: number;   // 2
}
```

### GameActions

Actions interface for game registry (Constitution Principle V).

```typescript
interface GameActions {
  makeMove: (cellIndex: number) => void;
  resetRound: () => void;
  resetStats: () => void;
}
```

## State Transitions

```text
Round Lifecycle:
  ┌──────────────────────────────────────────────────┐
  │                                                  │
  ▼                                                  │
EMPTY_BOARD ──move──▶ PLAYING ──move──▶ PLAYING      │
                         │                  │        │
                         │ (win detected)   │        │
                         ▼                  │        │
                       WON ─popup dismiss──▶│        │
                         │                  │        │
                         │ (all 9 filled)   │        │
                         ▼                  │        │
                       DRAW ─popup dismiss─▶ NEW_ROUND
```

### Valid State Transitions

| From | Event | To | Side Effects |
|------|-------|----|-------------|
| `playing` | `makeMove(i)` on empty cell | `playing` | Place mark, switch player |
| `playing` | `makeMove(i)` on occupied cell | `playing` | No change (ignored) |
| `playing` | `makeMove(i)` completes a line | `won` | Highlight winning line |
| `playing` | `makeMove(i)` fills last cell, no line | `draw` | — |
| `won` | Popup dismissed | `playing` | Reset board, increment winner score |
| `draw` | Popup dismissed | `playing` | Reset board, increment draw count |
| any | Reset confirmed | `playing` | Reset board + scoreboard to zero |

## Winning Lines (Constants)

All 8 possible winning combinations by cell index:

```typescript
const WINNING_LINES: WinningLine[] = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // center column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6], // diagonal top-right to bottom-left
];
```

## Storage Strategy

| Data | Storage | Lifetime | Reset Behavior |
|------|---------|----------|---------------|
| Board (GameState) | React state | Current round | Clears on popup dismiss or page refresh |
| Scoreboard | sessionStorage | Browser session | Clears on Reset button (confirmed) or session end |
| Current player | React state | Current round | Resets to 'X' on new round |
