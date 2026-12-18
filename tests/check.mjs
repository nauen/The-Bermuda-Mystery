import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const plan = readFileSync(new URL('../TEST_PLAN.md', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'The game must have an inline script');
new Script(script, { filename: 'index.html' });
for (const id of ['scene', 'caption', 'dialogue', 'actions', 'inventory', 'hotspots', 'journal', 'journalPanel', 'journalEntries', 'audio', 'save', 'reset', 'hint']) {
  assert.match(html, new RegExp('id="'+id+'"'), 'Missing UI element: '+id);
}
for (const room of ['office', 'dock', 'island', 'lab']) {
  assert.match(script, new RegExp('\\b'+room+':\\{'), 'Missing scene: '+room);
}
for (const object of ['professor', 'drawer', 'radio', 'captain', 'boat', 'generator', 'station', 'locker', 'terminal', 'machine']) {
  assert.ok(script.includes("case '"+object+"'"), 'Missing interaction: '+object);
}
assert.match(script, /function renderHotspots\(/, 'Keyboard scene controls required');
assert.match(script, /function toggleAudio\(/, 'Audio control required');
assert.match(script, /function renderJournal\(/, 'Investigation journal required');
assert.match(script, /function toggleJournal\(/, 'Accessible journal toggle required');
assert.match(script, /safeItems=previous\.items\.filter/, 'Save inventory validation required');
assert.match(script, /safeFlags=Object\.fromEntries/, 'Save flag validation required');
assert.match(script, /localStorage\.setItem/, 'Local saves required');
assert.match(script, /state\.flags\.finished=true/, 'Chapter ending required');
assert.match(readme, /Manual playtest path/, 'Walkthrough must be documented');
assert.match(plan, /Puzzle completion/, 'Regression plan must cover puzzles');
console.log('PASS: game script syntax, scenes, interactions, accessibility, saves, audio, and documentation');
