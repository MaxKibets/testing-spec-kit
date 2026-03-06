# Tasks: Tic-Tac-Toe Game

**Input**: Design documents from `/specs/001-tic-tac-toe/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md
**Tests**: Included — Constitution Principle II mandates Test-First (TDD Red-Green-Refactor)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Exact file paths included in descriptions

## Path Conventions

- **App Router routes**: `app/` at repository root
- **FSD layers**: `src/app/`, `src/pages/`, `src/widgets/`, `src/features/`, `src/entities/`, `src/shared/`
- **Tests**: Co-located as `*.test.ts(x)` per FSD slice

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, tooling, and FSD directory scaffolding

- [X] T001 Initialize Next.js project with TypeScript strict mode, Tailwind CSS, and pnpm in the repository root
- [X] T002 Create FSD directory structure: src/app/providers/, src/pages/, src/widgets/, src/features/, src/entities/, src/shared/ui/, src/shared/lib/, src/shared/config/
- [X] T003 [P] Configure Vitest and React Testing Library with jsdom environment in vitest.config.ts
- [X] T004 [P] Install and configure Shadcn UI components: Dialog, Button, Card, AlertDialog in src/shared/ui/
- [X] T005 [P] Configure Biome for linting and formatting with TypeScript strict rules

**Checkpoint**: Project scaffolding complete — `pnpm dev` starts, `pnpm test` runs with zero tests

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain types, pure game logic, and game registry that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 [P] Define game domain types (CellValue, Player, Board, WinningLine, GameStatus, GameState, Scoreboard) in src/entities/game/model/types.ts
- [X] T007 [P] Define game registry types (GameConfig, GameActions) in src/shared/lib/game-registry/types.ts
- [X] T008 [P] Create shared config constants (game metadata, sessionStorage keys) in src/shared/config/index.ts
- [X] T009 Write game-logic unit tests (TDD red) covering all 8 win lines, draw detection, move on occupied cell, empty board creation, and win-on-last-cell priority in src/entities/game/model/game-logic.test.ts
- [X] T010 Implement game logic pure functions (checkWinner, isDraw, createEmptyBoard, WINNING_LINES constant) in src/entities/game/model/game-logic.ts
- [X] T011 Write game registry unit tests (TDD red) for registerGame, getGame, getAllGames, and duplicate registration in src/shared/lib/game-registry/registry.test.ts
- [X] T012 Implement game registry (registerGame, getGame, getAllGames) in src/shared/lib/game-registry/registry.ts
- [X] T013 Create game registry barrel export in src/shared/lib/game-registry/index.ts
- [X] T014 Create initial entity barrel export (types + game-logic) in src/entities/game/index.ts

**Checkpoint**: Foundation ready — all types defined, game logic tested, registry operational. User story implementation can begin.

---

## Phase 3: User Story 1 — Core Gameplay (Priority: P1) 🎯 MVP

**Goal**: Two players alternate placing X and O on a 3x3 grid. Win detection highlights the winning line. Draw detection when all cells are filled.

**Independent Test**: Open the game page, two users alternate clicks on empty cells; the game correctly identifies a winner when a line of three is completed.

### Tests for User Story 1

> **Write these tests FIRST — ensure they FAIL before implementation**

- [X] T015 [P] [US1] Write use-game hook tests (TDD red) for initial empty board state, turn alternation (X first), move placement, occupied-cell rejection, win detection triggering status change, draw detection, and round reset in src/entities/game/model/use-game.test.ts
- [X] T016 [P] [US1] Write Board component tests (TDD red) for rendering 3x3 grid, displaying X/O marks, calling onCellClick, disabling interaction when game is over, and highlighting winning cells in src/entities/game/ui/Board.test.tsx
- [X] T017 [P] [US1] Write TurnIndicator component tests (TDD red) for displaying "Player X's turn" / "Player O's turn" text label in src/entities/game/ui/TurnIndicator.test.tsx

### Implementation for User Story 1

- [X] T018 [US1] Implement use-game hook managing board state, current player, move placement, status transitions (playing → won/draw), and round reset in src/entities/game/model/use-game.ts
- [X] T019 [US1] Implement Board component rendering 3x3 Tailwind CSS grid of Shadcn Button cells with conditional winning-line highlight styling in src/entities/game/ui/Board.tsx
- [X] T020 [P] [US1] Implement TurnIndicator component displaying current player text label in src/entities/game/ui/TurnIndicator.tsx
- [X] T021a [US1] Write GameCell feature tests (TDD red) for rendering cell mark (X/O/empty), dispatching click with cell index, and ignoring clicks on occupied cells or when game is over in src/features/make-move/ui/GameCell.test.tsx
- [X] T021 [US1] Implement GameCell feature handling cell click interaction and rendering mark (X/O/empty) in src/features/make-move/ui/GameCell.tsx
- [X] T022 [P] [US1] Create make-move feature barrel export in src/features/make-move/index.ts

**Checkpoint**: Core gameplay functional — players can place marks, turns alternate, wins and draws are detected with winning line highlight. Board is non-interactive after game ends.

---

## Phase 4: User Story 2 — Win and Draw Notifications (Priority: P2)

**Goal**: After a round ends, a popup dialog shows the result (winner or draw). Dismissing the popup resets the board for a new round.

**Independent Test**: Complete a game to a win or a draw; verify the popup displays the correct result and that closing it resets the board for a new round.

### Tests for User Story 2

> **Write these tests FIRST — ensure they FAIL before implementation**

- [X] T023 [P] [US2] Write ResultDialog component tests (TDD red) for displaying win message with player name, displaying draw message, "Play Again" button triggering new round, close (X) button triggering new round, and board non-interactivity while dialog is open in src/entities/game/ui/ResultDialog.test.tsx

### Implementation for User Story 2

- [X] T024 [US2] Implement ResultDialog component using Shadcn Dialog showing winner/draw message with "Play Again" and close buttons in src/entities/game/ui/ResultDialog.tsx
- [X] T025 [US2] Integrate ResultDialog with use-game hook — open on won/draw status, trigger resetRound on dismiss in src/entities/game/ui/ResultDialog.tsx
- [X] T026 [US2] Update entity barrel export to include ResultDialog in src/entities/game/index.ts

**Checkpoint**: Win/draw popups appear with correct messages. Dismissing the popup resets the board. Board is locked while popup is open.

---

## Phase 5: User Story 3 — Score Tracking and Reset (Priority: P3)

**Goal**: A scoreboard tracks wins and draws across rounds with sessionStorage persistence. A reset button clears all statistics with confirmation.

**Independent Test**: Play several rounds with varying outcomes; verify the scoreboard updates correctly. Click Reset and confirm all counters return to zero.

### Tests for User Story 3

> **Write these tests FIRST — ensure they FAIL before implementation**

- [X] T027 [P] [US3] Write use-scoreboard hook tests (TDD red) for initial zero state, incrementing X wins, incrementing O wins, incrementing draws, resetAll clearing to zero, sessionStorage persistence on mount, and session isolation in src/entities/game/model/use-scoreboard.test.ts
- [X] T028 [P] [US3] Write Scoreboard component tests (TDD red) for displaying Player X wins, Player O wins, draws count, and highlighting active player in src/entities/game/ui/Scoreboard.test.tsx

### Implementation for User Story 3

- [X] T029 [US3] Implement use-scoreboard hook with sessionStorage read/write for wins and draws tracking in src/entities/game/model/use-scoreboard.ts
- [X] T030 [US3] Implement Scoreboard component using Shadcn Card displaying win/draw counts and active player highlight in src/entities/game/ui/Scoreboard.tsx
- [X] T030a [US3] Write ResetButton feature tests (TDD red) for rendering reset button, showing confirmation AlertDialog on click, clearing all statistics on confirm, and leaving statistics unchanged on cancel in src/features/reset-stats/ui/ResetButton.test.tsx
- [X] T031 [US3] Implement ResetButton feature using Shadcn AlertDialog for confirmation before clearing statistics and restarting the round in src/features/reset-stats/ui/ResetButton.tsx
- [X] T032 [P] [US3] Create reset-stats feature barrel export in src/features/reset-stats/index.ts
- [X] T033 [US3] Integrate scoreboard increment with ResultDialog dismiss (update scores on popup close) in src/entities/game/ui/ResultDialog.tsx
- [X] T034 [US3] Update entity barrel export to include Scoreboard and use-scoreboard in src/entities/game/index.ts

**Checkpoint**: Scoreboard displays and updates correctly. Statistics persist across navigation within session. Reset button clears all stats with confirmation. Cancel leaves stats unchanged.

---

## Phase 6: User Story 4 — Dedicated Game Page (Priority: P4)

**Goal**: The Tic-Tac-Toe game is accessible on its own dedicated page at /games/tic-tac-toe, composing all game components into a self-contained experience.

**Independent Test**: Navigate to /games/tic-tac-toe directly; verify the complete game experience (board, scoreboard, reset button) is rendered and playable.

### Tests for User Story 4

> **Write these tests FIRST — ensure they FAIL before implementation**

- [X] T034a [P] [US4] Write GameWidget component tests (TDD red) for composing Board, TurnIndicator, ResultDialog, Scoreboard, and ResetButton together, verifying all sub-components render and the game is playable end-to-end in src/widgets/tic-tac-toe-game/ui/GameWidget.test.tsx

### Implementation for User Story 4

- [X] T035 [US4] Implement GameWidget composing Board, TurnIndicator, ResultDialog, Scoreboard, and ResetButton in src/widgets/tic-tac-toe-game/ui/GameWidget.tsx
- [X] T036 [P] [US4] Create game widget barrel export in src/widgets/tic-tac-toe-game/index.ts
- [X] T037 [US4] Implement TicTacToePage page composition wrapping GameWidget with Suspense boundary for PPR in src/pages/tic-tac-toe/ui/TicTacToePage.tsx
- [X] T038 [P] [US4] Create page barrel export in src/pages/tic-tac-toe/index.ts
- [X] T039 [US4] Create app providers (future-proofing for theme/context) in src/app/providers/index.tsx
- [X] T040 [US4] Create root layout with providers, fonts, and metadata in app/layout.tsx
- [X] T041 [P] [US4] Create homepage with game listing linking to /games/tic-tac-toe in app/page.tsx
- [X] T042 [US4] Create Tic-Tac-Toe route page re-exporting TicTacToePage from FSD pages layer in app/games/tic-tac-toe/page.tsx
- [X] T043 [US4] Register Tic-Tac-Toe game config in the game registry in src/shared/lib/game-registry/registry.ts
- [X] T043a [US4] Wire GameActions interface (makeMove, resetRound, resetStats) to use-game and use-scoreboard hooks in src/widgets/tic-tac-toe-game/ui/GameWidget.tsx, exposing the unified contract per Constitution Principle V

**Checkpoint**: Full game accessible at /games/tic-tac-toe. Homepage lists the game. PPR serves static shell with client-side game hydration. GameActions interface fulfilled.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Quality improvements that span all user stories

- [X] T044 [P] Add JSDoc documentation to all public exports across FSD slices
- [X] T045 Accessibility audit — verify WCAG 2.1 AA compliance: keyboard navigation, focus management in dialogs, screen reader labels on board cells
- [X] T046 [P] Performance validation — confirm <16ms per move interaction and <1s initial page load per quickstart.md
- [X] T047 Code cleanup — verify FSD import rules (no cross-slice imports, barrel exports only), remove unused code
- [X] T048 Run quickstart.md validation checklist (all 8 steps) to confirm end-to-end functionality

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 — core game loop
- **US2 (Phase 4)**: Depends on Phase 2 + US1 (needs game status to trigger dialogs)
- **US3 (Phase 5)**: Depends on Phase 2 + US2 (scoreboard increments on popup dismiss)
- **US4 (Phase 6)**: Depends on US1 + US2 + US3 (composes all components into a page)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: Core gameplay — no story dependencies, only foundational
- **US2 (P2)**: Notifications — depends on US1 (game status drives dialog display)
- **US3 (P3)**: Scoreboard — depends on US2 (score increment hooks into popup dismiss)
- **US4 (P4)**: Dedicated page — depends on US1 + US2 + US3 (composes all components)

### Within Each User Story

1. Tests MUST be written and FAIL before implementation (TDD red)
2. Hooks/models before UI components
3. Entity-layer components before feature-layer components
4. Core implementation before integration

### Parallel Opportunities

- **Phase 1**: T003, T004, T005 can all run in parallel after T001-T002
- **Phase 2**: T006, T007, T008 in parallel; then T009-T010 ∥ T011-T012 (two independent tracks)
- **Phase 3**: T015, T016, T017 tests in parallel; T019 ∥ T020 implementation in parallel; T021a before T021
- **Phase 4**: T023 test can start immediately within the phase
- **Phase 5**: T027, T028 tests in parallel; T030a before T031; T031 ∥ T032 in parallel
- **Phase 6**: T034a test before T035; T036 ∥ T038 ∥ T041 barrel exports and homepage in parallel
- **Phase 7**: T044 ∥ T046 documentation and performance in parallel

---

## Parallel Example: Phase 2 — Foundational

```text
# Track A (game logic) and Track B (game registry) run in parallel:

Track A:
  Task: "Define game domain types in src/entities/game/model/types.ts"
  Task: "Write game-logic tests (TDD red) in src/entities/game/model/game-logic.test.ts"
  Task: "Implement game logic in src/entities/game/model/game-logic.ts"

Track B (parallel with Track A):
  Task: "Define registry types in src/shared/lib/game-registry/types.ts"
  Task: "Write registry tests (TDD red) in src/shared/lib/game-registry/registry.test.ts"
  Task: "Implement registry in src/shared/lib/game-registry/registry.ts"
```

## Parallel Example: Phase 3 — User Story 1

```text
# All US1 tests run in parallel:
Task: "Write use-game hook tests in src/entities/game/model/use-game.test.ts"
Task: "Write Board component tests in src/entities/game/ui/Board.test.tsx"
Task: "Write TurnIndicator tests in src/entities/game/ui/TurnIndicator.test.tsx"

# After hook implementation, UI components in parallel:
Task: "Implement Board in src/entities/game/ui/Board.tsx"
Task: "Implement TurnIndicator in src/entities/game/ui/TurnIndicator.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 — Core Gameplay
4. **STOP and VALIDATE**: Two players can alternate turns, wins/draws detected
5. Deploy/demo the playable board (without popups or scoreboard)

### Incremental Delivery

1. Setup + Foundational → Project scaffolding and domain logic ready
2. Add US1 → Playable board with win/draw detection (MVP!)
3. Add US2 → Win/draw popups with board reset on dismiss
4. Add US3 → Scoreboard with session persistence + reset with confirmation
5. Add US4 → Dedicated page at /games/tic-tac-toe with PPR
6. Polish → Accessibility, performance, documentation

### Single Developer Strategy (Recommended)

Execute phases sequentially in priority order:
1. Phase 1 → Phase 2 → Phase 3 (MVP deliverable)
2. Phase 4 → Phase 5 → Phase 6 (feature complete)
3. Phase 7 (production ready)

---

## Summary

| Metric | Value |
|--------|-------|
| **Total tasks** | 52 |
| **Phase 1 — Setup** | 5 tasks |
| **Phase 2 — Foundational** | 9 tasks |
| **Phase 3 — US1 Core Gameplay** | 9 tasks |
| **Phase 4 — US2 Notifications** | 4 tasks |
| **Phase 5 — US3 Score Tracking** | 9 tasks |
| **Phase 6 — US4 Game Page** | 11 tasks |
| **Phase 7 — Polish** | 5 tasks |
| **Parallel opportunities** | 19 tasks marked [P] |
| **MVP scope** | Phases 1–3 (23 tasks) |
| **Test tasks** | 11 (TDD red phase for all hooks, components, features + widget) |

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps each task to its user story for traceability
- Each user story is independently testable at its checkpoint
- TDD enforced: write tests → verify they fail → implement → verify they pass
- Commit after each task or logical group
- Stop at any checkpoint to validate the story independently
- Avoid: vague tasks, same-file conflicts, cross-story dependencies that break independence
