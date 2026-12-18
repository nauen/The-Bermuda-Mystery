# Development guidelines — The Bermuda Mystery

## Product direction
Build an original narrative point-and-click adventure with unsettling Bermuda Triangle mysteries, empathetic characters, playful dialogue, fair inventory puzzles, and legible 1990s-inspired pixel art. Do not copy copyrighted stories, art, dialogue, music, or game assets.

## Engineering
- Keep the playable web build dependency-free until a runtime migration has been explicitly justified.
- Preserve offline play: no remote asset requests, trackers, or network requirements.
- Never introduce placeholders or nonfunctional UI controls.
- Preserve existing save compatibility; version or migrate the save format when necessary.
- Keep audio opt-in, muteable, and synthesized or licensed for this project.
- Maintain keyboard access and readable labels for every scene hotspot.
- Keep all puzzle branches solvable; document the critical path and soft-lock risks.
- Escape untrusted text; avoid dynamic HTML injection.
- Run automated checks before merging when an executable test environment is available.
- Update README, TEST_PLAN, and tests for each player-visible feature.
- Prefer small focused commits with descriptive messages.

## Definition of done
A feature is done when it works through the full critical path, has documented verification steps, has no known soft locks, and remains accessible with keyboard-only interaction. Do not mark manual playtests complete unless they were actually performed.

## Roadmap
1. Establish automated checks, accessibility, and stable saves.
2. Refine animation, camera compositions, and environmental storytelling.
3. Build dialogue trees, journal, chapter structure, and stronger puzzles.
4. Create consistent authored pixel sprites, original score, and effects.
5. Playtest across browsers, devices, and input methods.
6. Assess AGS/ScummVM against the finished game's requirements before choosing a migration path.

This document is maintained in the repository so subsequent contributions can follow consistent rules.
