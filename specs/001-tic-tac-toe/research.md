# Research: Tic-Tac-Toe Game

**Branch**: `001-tic-tac-toe` | **Date**: 2026-03-06

## R1: FSD + Next.js App Router Integration

**Decision**: Place Next.js `app/` directory at project root for routing;
FSD layers reside inside `src/`. Next.js route files re-export page
compositions from `src/pages/`.

**Rationale**: Official FSD documentation recommends this separation to
avoid conflict between Next.js App Router's file-based routing and FSD's
slice-based structure. The `app/` folder stays thin — only route
definitions and layout — while all business logic, UI, and state live in
FSD layers under `src/`.

**Alternatives considered**:
- Placing `app/` inside `src/` — rejected because Next.js expects `app/`
  at the project root (or configured via `next.config.js`), adding
  unnecessary configuration complexity.
- Flat FSD inside `app/` — rejected because it violates FSD layer
  isolation and makes the routing folder responsible for business logic.

## R2: PPR (Partial Prerendering) Strategy

**Decision**: Enable PPR at the project level. The Tic-Tac-Toe page will
have a static shell (layout, page header, navigation) prerendered at
build time. The game widget (board, scoreboard, turn indicator) will be a
client component wrapped in `<Suspense>` that hydrates on the client.

**Rationale**: PPR allows the static page shell to be served instantly
from the CDN while the interactive game component streams in. Since the
game is entirely client-side (React state), the dynamic boundary is the
`'use client'` component tree. This provides the fastest possible initial
page load with no server-side data requirements.

**Alternatives considered**:
- Fully static page (no PPR) — rejected because there is no benefit
  when the entire page is a single client component; PPR lets us at least
  prerender the surrounding layout.
- Server Component game logic — rejected because game state is
  session-local (no database), making server components unnecessary for
  the game itself.

## R3: Client-Side State Management

**Decision**: Use React `useState` for game state (board, current player,
game status) and scoreboard statistics. No external state library.

**Rationale**: The spec explicitly requires session-only state stored in
React state. The game's state complexity is minimal (a 9-cell array,
current player flag, score counters). Adding a state library (Zustand,
Redux) would violate the constitution's simplicity principle for zero
measurable benefit.

**Alternatives considered**:
- Zustand — rejected as overengineering for local component state with
  no cross-module sharing needed.
- `useReducer` — viable for the game state machine but `useState` with
  a custom hook is simpler and sufficient. May refactor to `useReducer`
  if state transitions become complex during implementation.
- `sessionStorage` — the spec says "session" but clarified it means
  React component lifecycle, not browser sessionStorage. Page refresh
  resets the round but NOT statistics (per edge case spec). However,
  spec §US3-S7 says statistics persist when navigating away and back.
  This requires `sessionStorage` for the scoreboard only, while game
  board state resets on refresh.

## R4: Shadcn UI Components for Game UI

**Decision**: Use Shadcn `Dialog` for win/draw and reset confirmation
popups. Use Shadcn `Button` for cell interactions, "Reset", and "Play
Again". Use Shadcn `Card` for the scoreboard. Custom game board built
with Tailwind CSS grid on top of Shadcn primitives.

**Rationale**: Shadcn provides accessible, composable dialog and button
primitives that satisfy the constitution's WCAG 2.1 AA requirement.
The 3x3 grid is a custom layout but each cell can be a styled Button
for keyboard accessibility and focus management.

**Alternatives considered**:
- Fully custom components — rejected because it would duplicate
  accessibility work Shadcn already handles (focus trapping in dialogs,
  keyboard navigation for buttons).
- HTML `<table>` for the grid — rejected for accessibility; a grid of
  buttons provides better keyboard interaction and screen reader
  semantics.

## R5: Testing Strategy with Vitest + RTL

**Decision**: Use Vitest as the test runner and React Testing Library for
component tests. Co-locate test files using `*.test.ts(x)` naming within
each FSD slice.

**Rationale**: Aligns with the constitution (Principle II: Test-First,
Technology Stack: Vitest + RTL). Tests are organized by FSD slice:
- `src/entities/game/model/*.test.ts` — game logic unit tests (win
  detection, turn alternation, draw detection)
- `src/entities/game/ui/*.test.tsx` — component rendering tests
- `src/features/*/` — feature interaction tests
- `src/widgets/*/` — composed widget tests

**Alternatives considered**:
- Jest — rejected; constitution specifies Vitest.
- Playwright for E2E — rejected; constitution scoped testing to unit
  tests only.

## R6: Game Modularity & Registry Pattern

**Decision**: Implement the Tic-Tac-Toe game as an entity slice
(`src/entities/game/`) exposing `GameConfig`, `GameState`, and
`GameActions` interfaces. Register it via a game registry in
`src/shared/lib/game-registry/`.

**Rationale**: The constitution (Principle V) requires each game to be
self-contained with a unified interface and discoverable via a registry.
Even though Tic-Tac-Toe is the first game, establishing the registry
pattern now prevents costly refactoring when the second game is added.

**Alternatives considered**:
- Skip the registry for the first game — rejected because the
  constitution mandates it, and retrofitting is harder than building it
  from the start.
- Dynamic `import()` based registry — viable and preferred for code
  splitting; will use this approach for lazy loading game modules.
