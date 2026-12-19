# Manual regression test plan

This checklist is a **test plan**, not a claim that the tests have been executed.

## Startup and navigation
- [ ] Open `index.html` on desktop Chrome, Firefox, and Safari.
- [ ] Verify the archive renders at a 16:9 aspect ratio with no console errors.
- [ ] Resize the window and confirm hotspots still match visible objects.
- [ ] Select **Look**, click a professor or radio, and verify descriptive text.
- [ ] Select **Use / Talk** and confirm interactions work.
- [ ] Confirm **L**, **U**, and **H** shortcuts work.
- [ ] Verify pointer hover labels for each interactive object.
- [ ] Leave the archive, return from the dock, and confirm state is preserved.

## Pixel-art animation and motion accessibility
- [ ] Hover each scene object; verify the corner outline matches the interactive hitbox and disappears on mouse leave.
- [ ] Verify the professor and captain breathe and blink when animation is enabled.
- [ ] Enable Reduce motion; verify ambient motion stops while all scenes remain playable.
- [ ] Reload and verify the reduced-motion preference persists independently of the save.
- [ ] Disable Reduce motion and verify animation resumes without time jumps.
- [ ] Verify the game works with keyboard-only hotspot buttons without hovering the canvas.

## Dialogue trees
- [ ] Talk to Professor Quibble once to receive the hairpin, then again to open four dialogue choices.
- [ ] Select each professor topic; verify the reply and that choices close.
- [ ] Talk to Captain Marrow; verify four optional dialogue choices.
- [ ] Ask for passage before showing the notice; verify he explains the requirement.
- [ ] Click a different scene object while dialogue choices are visible; verify choices close.
- [ ] Confirm dialogue choices never remove essential inventory items or block the puzzle path.

## Puzzle completion
- [ ] Talk to Professor Quibble; acquire Bent hairpin.
- [ ] Use Bent hairpin on drawer; acquire Brass compass.
- [ ] Use Brass compass on radio; activate frequency.
- [ ] Click radio again; acquire Radio transcript.
- [ ] Click expedition notice; acquire Expedition notice.
- [ ] Go to dock; attempt ferry before permission (must refuse).
- [ ] Use Expedition notice on Captain Marrow; unlock ferry.
- [ ] Board ferry; arrive on island.
- [ ] Attempt station entry before powering generator (must refuse).
- [ ] Use Brass compass on generator; unlock station.
- [ ] Enter station; open locker; acquire Research log.
- [ ] Use Radio transcript on terminal; unlock machine.
- [ ] Use Research log on machine; display Chapter One ending.
- [ ] Attempt incorrect item/object combinations; no puzzle progress should occur.
- [ ] Verify hints point toward the next valid puzzle action.

## Inventory examination and combination
- [ ] Use Look (L), select each inventory item and verify its description and that no scene-use selection remains.
- [ ] Switch to Combine (C); verify the selected mode and first selected item are announced through pressed states.
- [ ] Attempt an invalid combination; verify no item is lost or added.
- [ ] Combine the expedition notice and radio transcript in either order; verify one Passenger manifest is produced, original items remain and repeating the recipe creates no duplicate.
- [ ] Show the Passenger manifest to Marrow in Use / Talk mode; verify the optional testimony and two optional journal notes.
- [ ] Check that the critical path can be completed without the manifest or testimony.
- [ ] Select an inventory item in Combine mode and click a scene object; verify the scene interaction is blocked with an explanation.
- [ ] Reload in Combine mode after selecting an item; verify the mode and selection persist.
- [ ] With keyboard-only controls, verify that inventory and scene object focus remains usable after button lists are rebuilt.
- [ ] Check that radio, generator, terminal and observatory visuals update with puzzle progress.

## Chapter Two — The Unwritten Floor
- [ ] Complete Chapter One and click the machine again; verify the lift opens to the unwritten floor.
- [ ] Talk to Dr. Vale and verify four dialogue choices with distinct responses.
- [ ] Take the memory cylinder from the recorder.
- [ ] Attempt the bulkhead before decoding the research log; verify access is denied.
- [ ] Use the research log on the specimen cabinet, then the cylinder on the bulkhead.
- [ ] Enter the observatory and try the console before aligning the telescope; verify access is denied.
- [ ] Try the unmodified cylinder on the telescope; verify it requires calibration and the console remains locked.
- [ ] Combine Radio transcript + Research log to create Chronology notes.
- [ ] Combine Chronology notes + Memory cylinder to create Tuned cylinder; verify the original cylinder remains available.
- [ ] In Use / Talk mode use the tuned cylinder on the telescope, then the compass on the console.
- [ ] Load a save from before the combination feature, both before and after telescope alignment; verify both can reach or retain the ending.
- [ ] Verify END OF CHAPTER TWO, the restored flag, and 18/26 evidence entries (assuming the Vale conversation was visited); optional notes are counted separately.
- [ ] Save and reload in each new room; verify access gates remain correct.
- [ ] Return to the lab and revisit the unwritten floor; verify no inventory soft locks.

## Chapter Three — The Ship That Never Left
- [ ] Attempt the observatory clock before restoring the missing day; verify Chapter Three remains locked.
- [ ] After restoration, interact with the clock and verify the Chapter Three title, quay artwork and music.
- [ ] Verify the gangway is locked until Mira accepts the corrected manifest.
- [ ] Speak with Mira and verify four dialogue choices with distinct responses.
- [ ] Collect the launch ledger and blank punch card; combine launch ledger and research log in either order; inspect the corrected manifest.
- [ ] Show the manifest to Mira and board the ship. Verify the wheelhouse artwork, music and accessible scene objects.
- [ ] Read the signal manual and use the blank card on the panel; check that keyboard focus moves to the signal options.
- [ ] Enter an incorrect sequence, reset midway, and cancel; verify the blank card remains and the transmitter stays locked.
- [ ] Reload in the middle of a signal attempt; verify the unfinished sequence resets safely.
- [ ] Enter short pulse, silence, long pulse; verify the rescue card appears, the panel reads VERIFIED, and the card persists after reload.
- [ ] Use the rescue card on the transmitter; verify END OF CHAPTER THREE, the beacon indicator, Mira’s shadow, and 26/26 core journal clues (with Vale conversation and signal manual visited).
- [ ] Revisit the quay, observatory, and wheelhouse after completion; verify all access gates remain open and completion persists.
- [ ] Load a completed older Chapter Two save without chronology notes, tuned cylinder, or optional passenger manifest; verify it can finish Chapter Three.

## Dialogue transcript
- [ ] Open Dialogue history with T and its button; verify the expanded state changes.
- [ ] Speak with each character and verify responses appear with their scene names.
- [ ] Reload and verify the last 40 transcript entries are restored.
- [ ] Verify older entries are discarded after more than 40 interactions.
- [ ] Verify invalid transcript entries in saved JSON are ignored safely.

## Investigation journal and save validation
- [ ] Open the journal with **J** and its button; verify the button's expanded state.
- [ ] Verify opening clue appears immediately, with no future discoveries leaked.
- [ ] Collect the compass and radio transcript; verify the matching entries appear once.
- [ ] Change scenes and reload; verify evidence is reconstructed from saved inventory and flags.
- [ ] Corrupt saved inventory and flag types manually; verify invalid entries are discarded without crashing.
- [ ] Navigate the journal using keyboard only and verify it is hidden when collapsed.

## Audio
- [ ] Confirm no audio plays on page load.
- [ ] Click **♫ Sound: Off**; confirm audible score and pressed state.
- [ ] Move between archive, dock, island, and lab; verify music changes.
- [ ] Acquire an item and activate the radio; verify distinct interaction sounds.
- [ ] Press **M**; confirm soundtrack stops and button reads **♫ Sound: Off**.
- [ ] Press **M** again; confirm soundtrack resumes without duplicate overlapping loops.
- [ ] Test browsers that block or lack Web Audio; gameplay should remain functional.
- [ ] Confirm audio state is not restored automatically after reload.

## Save and recovery
- [ ] Save mid-puzzle, reload, and confirm room, inventory, and flags persist.
- [ ] Reload after Chapter One ending; verify completion flag persists.
- [ ] Restart, accept confirmation, and verify the opening state is restored.
- [ ] Restart, cancel confirmation, and verify progress is untouched.
- [ ] Disable localStorage; verify the game remains playable without persistent saves.

## Accessibility and usability
- [ ] Verify all action and inventory buttons are keyboard-focusable.
- [ ] Verify dialogue announcements through the `aria-live` region.
- [ ] Verify audio toggle exposes `aria-pressed`.
- [ ] Check contrast and focus visibility at 200% zoom.
- [ ] Scene hotspots have equivalent keyboard-focusable scene-object buttons; verify each one is operable using Tab and Enter.

## Known scope limits
The current browser prototype is not an Adventure Game Studio project, does not yet have authored sprite sheets, full animations, recorded soundtrack files, chapters beyond Chapter Three, or automated real-browser regression tests. The Node.js interaction simulation is available.


