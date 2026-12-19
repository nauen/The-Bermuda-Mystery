# The Bermuda Mystery

An original point-and-click mystery adventure about a student, a missing research expedition, and a year that never happened.

## Play

Open `index.html` in a modern browser. No build process or external dependencies.

Click scene objects to interact, or use the keyboard-focusable **Scene objects** buttons below the inventory. Choose **Look** (L) to inspect inventory or scene objects, **Use / Talk** (U) to select an inventory item and click a scene target, or **Combine** (C) to select two inventory items. The order of ingredients does not matter; original items are retained even on success. A successful combination adds a new item. Switch back to Use / Talk before interacting with the scene. Press **H** for contextual hints. Press **T** or click **Dialogue history** to review the last 40 interactions, including their locations. The transcript persists in the local save. Press **J** or click **Journal** to view the evidence you have uncovered; it updates automatically and does not reveal future clues. Press **M** or click **♫ Sound** to toggle the original synthesized soundtrack and effects. Sound starts only after user interaction, in accordance with browser autoplay restrictions. Animated character sprites blink and breathe, while hoverable scene hotspots show pixel-corner highlights. **Reduce motion** freezes ambient animation and is saved independently from game progress. Progress saves locally in the browser. Previously saved games remain readable, including saves made before the new observatory puzzle. Existing completed telescope alignment is preserved. Unrecognized or duplicate inventory entries, malformed flags, and invalid room names are filtered when loading.

## Chapter One — The Missing Footnote

Explore a university archive, convince a skeptical ferry captain, travel to an uncharted island, and discover the truth behind Research Station K-13.

The prototype now includes eight interconnected locations, inventory combinations, optional four-choice conversations with Professor Quibble and Captain Marrow, hints, a chapter-ending puzzle, original procedural pixel graphics, and local saves. It does **not** yet include a complete game, bespoke hand-painted assets, character animation sets, voice acting, or recorded/produced audio assets. It now includes an original, adaptive eight-location Web Audio score and synthesized interaction effects.

## Chapter Two — The Unwritten Floor

After completing Chapter One, interact with the chronological machine again to discover a hidden lift. Explore the unwritten floor, speak with Dr. Vale, recover a memory cylinder, and restore the missing day in the observatory. Two new rooms, a four-option dialogue, seven new journal clues, a gated puzzle chain, and two original synthesized location themes are included.

### Chapter Two walkthrough

1. After Chapter One ends, click the machine again to take the hidden lift.
2. Talk to Dr. Vale and take the **Memory cylinder** from the recorder.
3. Use the **Research log** on the specimen cabinet.
4. Use the **Memory cylinder** on the bulkhead, then enter the observatory.
5. Enter **Combine** mode and combine the **Radio transcript** with the **Research log** to create **Chronology notes**.
6. Combine the **Chronology notes** with the **Memory cylinder** to create a **Tuned cylinder**.
7. Switch back to **Use / Talk** and use the Tuned cylinder on the telescope.
8. Use the **Brass compass** on the console to restore the missing day.

The original cylinder is retained for the bulkhead lock. Failed combinations never consume items, and already aligned telescopes from older saves do not require redoing the puzzle.

### Optional investigation (spoilers)

Combine the Expedition notice with the Radio transcript to reconstruct the Passenger manifest, then show it to Captain Marrow. This reveals two optional journal discoveries, independent of the 26 core evidence entries and not required for any chapter ending. The ferry remains accessible for backtracking.

## Chapter Three — The Ship That Never Left

After restoring the missing day, the observatory clock opens into a quay suspended between days. Meet engineer Mira Saye and board the research vessel *The Interval*. Restore the original launch record, translate a rescue signal, and broadcast it from the wheelhouse. Two original pixel-art rooms, two synthesized location themes, four new inventory items, eight journal entries, and a three-step signal puzzle are included. Everything can be completed without timed inputs or audio.

### Chapter Three walkthrough (spoilers)

1. Complete Chapter Two, then interact with the thirteen-hour clock to enter the Quay Between Days.
2. Take the **Launch ledger** and **Blank punch card** from the ledger table and signal locker.
3. In Combine mode, combine the Launch ledger with the **Research log** to create the **Corrected manifest**.
4. Switch to Use / Talk and show the corrected manifest to Mira. Board the ship via the gangway.
5. Read the signal manual and inspect the corrected manifest in Look mode. The former translates the lamp colors, the latter gives the required order.
6. In Use / Talk mode, use the blank punch card on the signal panel. Enter **Short pulse → Silence → Long pulse**. A correct sequence produces the **Rescue card**.
7. Use the Rescue card on the transmitter to complete Chapter Three.

An incorrect sequence resets the panel without losing the blank card. Reset and Cancel are available throughout; reloading during an unfinished attempt resets it, while the verified card and all completed progress persist. You can return through the quay’s clock gate to earlier locations at any time. Older Chapter Two saves can continue directly, even if they predate the tuned-cylinder and optional-manifest puzzles.

## Repository development rules

See [AGENTS.md](AGENTS.md) for coding conventions, accessibility, offline requirements, save compatibility, puzzle design, and the definition of done. GitHub Actions runs dependency-free static checks from [tests/check.mjs](tests/check.mjs) on pushes and pull requests.

## Development direction

The eventual production target is a full narrative adventure with authored pixel art, animated characters, original music and sound, branching dialogue, carefully tested puzzle dependencies, accessibility options, and multiple chapters. Evaluate Adventure Game Studio and ScummVM compatibility before committing to the production runtime. The current zero-dependency browser build is a gameplay prototype, not an AGS project.

## Manual playtest path

1. Talk to Professor Quibble for the bent hairpin.
2. Use hairpin on the drawer for the brass compass.
3. Use compass on the radio; then interact with radio to obtain the transcript.
4. Take expedition notice; leave archive.
5. Show notice to captain; board ferry.
6. Use compass on island generator; enter station.
7. Open locker for research log.
8. Use transcript on terminal.
9. Use log on machine to complete Chapter One.

## Audio implementation

Each of the eight rooms has a distinct minor/ambiguous motif, synthesized using oscillators, low-pass filters, and amplitude envelopes. The soundtrack changes with the current room and requires no audio downloads. Audio is off by default, can be toggled with **M**, and is not included in the saved game state. The browser's audio engine must support Web Audio.

## QA

See [TEST_PLAN.md](TEST_PLAN.md) for a manual regression checklist. The dependency-free Node.js CI harness simulates the complete critical path through all three chapters, including puzzle gates, conversations, inventory examination, valid and invalid combinations, optional discoveries, signal order, reset/cancel, keyboard focus, journal entries, render callbacks, backtracking, reloads, legacy saves and corrupted save data. It is not a real browser: visual, audio, mobile, and cross-browser manual playtesting remain outstanding.

## License

No license has been selected yet. All code in this initial prototype was created for this repository.


