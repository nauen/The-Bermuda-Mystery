# The Bermuda Mystery

An original point-and-click mystery adventure about a student, a missing research expedition, and a year that never happened.

## Play

Open `index.html` in a modern browser. No build process or external dependencies.

Click scene objects to interact, or use the keyboard-focusable **Scene objects** buttons below the inventory. Choose **Look** to inspect objects, **Use / Talk** to interact, or select an inventory item and click a target. Press **H** for contextual hints. Press **T** or click **Dialogue history** to review the last 40 interactions, including their locations. The transcript persists in the local save. Press **J** or click **Journal** to view the evidence you have uncovered; it updates automatically and does not reveal future clues. Press **M** or click **♫ Sound** to toggle the original synthesized soundtrack and effects. Sound starts only after user interaction, in accordance with browser autoplay restrictions. Animated character sprites blink and breathe, while hoverable scene hotspots show pixel-corner highlights. **Reduce motion** freezes ambient animation and is saved independently from game progress. Progress saves locally in the browser. Previously saved games remain readable; malformed inventory entries and flags are filtered when loading.

## Chapter One — The Missing Footnote

Explore a university archive, convince a skeptical ferry captain, travel to an uncharted island, and discover the truth behind Research Station K-13.

The prototype includes six interconnected locations, inventory combinations, optional four-choice conversations with Professor Quibble and Captain Marrow, hints, a chapter-ending puzzle, original procedural pixel graphics, and local saves. It does **not** yet include a complete game, bespoke hand-painted assets, character animation sets, voice acting, or recorded/produced audio assets. It now includes an original, adaptive six-location Web Audio score and synthesized interaction effects.

## Chapter Two — The Unwritten Floor

After completing Chapter One, interact with the chronological machine again to discover a hidden lift. Explore the unwritten floor, speak with Dr. Vale, recover a memory cylinder, and restore the missing day in the observatory. Two new rooms, a four-option dialogue, seven new journal clues, a gated puzzle chain, and two original synthesized location themes are included.

### Chapter Two walkthrough

1. After Chapter One ends, click the machine again to take the hidden lift.
2. Talk to Dr. Vale and take the **Memory cylinder** from the recorder.
3. Use the **Research log** on the specimen cabinet.
4. Use the **Memory cylinder** on the bulkhead, then enter the observatory.
5. Use the **Memory cylinder** on the telescope.
6. Use the **Brass compass** on the console to restore the missing day.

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

Each of the six rooms has a distinct minor/ambiguous motif, synthesized using oscillators, low-pass filters, and amplitude envelopes. The soundtrack changes with the current room and requires no audio downloads. Audio is off by default, can be toggled with **M**, and is not included in the saved game state. The browser's audio engine must support Web Audio.

## QA

See [TEST_PLAN.md](TEST_PLAN.md) for a manual regression checklist. The dependency-free Node.js CI harness simulates the complete critical path through both chapters, including puzzle gates, conversations, the journal, and save state. It is not a real browser: visual, audio, mobile, and cross-browser manual playtesting remain outstanding.

## License

No license has been selected yet. All code in this initial prototype was created for this repository.
