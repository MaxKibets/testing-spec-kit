<!--
Sync Impact Report
==================================================
Version change: 1.1.0 → 1.2.0
Modified principles:
  - II. Test-First: narrowed testing scope to unit tests only
    (removed integration and E2E testing layers)
  - Technology Stack: replaced ESLint + Prettier with Biome
Added sections: none
Removed sections: none
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ compatible
  - .specify/templates/spec-template.md ✅ compatible
  - .specify/templates/tasks-template.md ✅ compatible
  - .specify/templates/checklist-template.md ✅ compatible
  - .specify/templates/agent-file-template.md ✅ compatible
Follow-up TODOs: none
==================================================
-->

# Web Games Platform Constitution

## Core Principles

### I. Feature-Sliced Design (FSD)

The project architecture MUST follow the Feature-Sliced Design
methodology. All code MUST be organized into the canonical FSD layers:

- **app** — application-wide setup: providers, routing, global styles
- **pages** — full-page compositions mapped to routes
- **widgets** — self-contained composite UI blocks (e.g., game lobby,
  leaderboard panel)
- **features** — user-facing interactions (e.g., start-game, submit-score)
- **entities** — domain models and their associated UI (e.g., Game, Player,
  Score)
- **shared** — reusable utilities, UI kit, configuration, types, and
  constants

Import rules are strictly enforced: a layer MAY only import from layers
below it (app → pages → widgets → features → entities → shared). Cross-
imports within the same layer are FORBIDDEN unless through a public API
re-export.

Each slice within a layer MUST expose a public API via an `index.ts`
barrel file. Internal implementation details MUST NOT be imported directly.

### II. Test-First (NON-NEGOTIABLE)

Test-Driven Development is mandatory for all production code. The Red-
Green-Refactor cycle MUST be followed without exception:

1. **Red** — Write a failing test that describes the desired behavior.
2. **Green** — Write the minimum code to make the test pass.
3. **Refactor** — Improve code quality while keeping tests green.

No implementation code MUST be written before a corresponding test exists
and has been observed to fail. Pull requests without test coverage for new
logic MUST be rejected.

Unit tests MUST cover every entity, feature, and shared utility.
Components MUST be tested with React Testing Library to verify
rendering and interaction behavior at the unit level.

Test files MUST be co-located with their source using the `__tests__`
directory convention or `*.test.ts(x)` naming within each FSD slice.

### III. Documentation-First

All code MUST be clearly documented. Documentation is not optional — it
is a first-class deliverable alongside the code it describes.

Requirements:
- Every exported function, component, hook, and type MUST have a JSDoc
  comment explaining its purpose, parameters, and return value.
- Every FSD slice MUST contain a `README.md` describing the slice's
  responsibility, public API, and usage examples.
- Complex game logic MUST include inline comments explaining the
  algorithm or state machine, not just what the code does but **why**.
- Architecture Decision Records (ADRs) MUST be created for any
  significant technical choice (new dependency, pattern change,
  performance trade-off).

### IV. Component-Driven UI

All user interface MUST be built with React components using the Shadcn
UI library as the foundational design system. Components MUST be:

- **Composable** — small, focused components assembled into larger ones.
  Prefer composition over prop-heavy monoliths.
- **Accessible** — WCAG 2.1 AA compliance MUST be maintained. Shadcn
  components provide accessibility primitives; custom components MUST
  follow the same standard.
- **Typed** — every component MUST have explicit TypeScript prop types.
  `any` is FORBIDDEN in component interfaces.
- **Storybook-ready** — shared and entity-level UI components SHOULD have
  Storybook stories for visual documentation and testing.

Shadcn components MUST be used as the base layer. Custom theming and
variants MUST extend (not replace) Shadcn primitives using the `cn()`
utility and Tailwind CSS classes.

### V. Game Modularity

Each web game MUST be implemented as a self-contained feature or entity
slice within the FSD structure. A game module MUST:

- Be independently loadable, testable, and deployable.
- Encapsulate its own state management (game state, scores, timers).
- Expose a unified interface: `GameConfig`, `GameState`, `GameActions`.
- NOT depend on other game modules. Shared game infrastructure (e.g.,
  score tracking, timer utilities) MUST reside in `shared/lib/`.
- Include its own test suite covering game rules, state transitions,
  edge cases, and win/lose conditions.

Adding or removing a game MUST NOT require changes to other game modules.
The game registry pattern MUST be used to dynamically discover and load
available games.

## Technology Stack

The following technology constraints are non-negotiable for this project:

| Layer | Technology | Version Constraint |
|-------|------------|--------------------|
| Framework | Next.js (App Router) | Latest stable |
| UI Library | React | Latest stable (as bundled with Next.js) |
| Design System | Shadcn UI | Latest |
| Styling | Tailwind CSS | v3.x or v4.x |
| Language | TypeScript | Strict mode enabled |
| Package Manager | pnpm | Latest stable |
| Testing | Vitest + React Testing Library | Latest stable |
| Linting & Formatting | Biome | Latest stable |

Additional dependencies MUST be justified with an ADR before adoption.
Prefer leveraging existing libraries over introducing new ones.

## Development Workflow

### Branch Strategy

- `main` — production-ready, protected branch
- `dev` — integration branch for feature merges
- `feat/<name>` — feature branches following FSD slice naming
- `fix/<name>` — bug fix branches
- `game/<name>` — game-specific feature branches

### Quality Gates

Every pull request MUST pass the following gates before merge:

1. **All tests pass** — all unit tests green.
2. **No linting errors** — Biome and TypeScript compiler report zero
   errors.
3. **Documentation updated** — JSDoc, slice READMEs, and ADRs reflect
   changes.
4. **FSD layer compliance** — no forbidden cross-layer or cross-slice
   imports.
5. **Code review** — at least one approval from a team member.

### Commit Convention

Commits MUST follow Conventional Commits format:

```
<type>(<scope>): <description>
```

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `style`,
`perf`.

Scope SHOULD reference the FSD slice or game name (e.g.,
`feat(entities/game): add score calculation`).

## Governance

This constitution is the supreme governance document for the Web Games
Platform project. All development practices, code reviews, and
architectural decisions MUST comply with the principles defined herein.

### Amendment Procedure

1. Propose amendment as a pull request modifying this file.
2. Provide rationale for the change and impact analysis.
3. Obtain approval from the project lead or team majority.
4. Update version number following semver rules:
   - **MAJOR** — principle removed or fundamentally redefined
   - **MINOR** — new principle or section added, material expansion
   - **PATCH** — clarifications, wording, typo fixes
5. Update `LAST_AMENDED_DATE` to the merge date.

### Compliance Review

Every sprint retrospective MUST include a constitution compliance check.
Repeated violations MUST trigger a team discussion and corrective action.

Use `.specify/memory/constitution.md` as the canonical reference during
all code reviews and architectural discussions.

**Version**: 1.2.0 | **Ratified**: 2026-03-06 | **Last Amended**: 2026-03-06
