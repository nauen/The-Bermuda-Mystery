import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const plan = readFileSync(new URL('../TEST_PLAN.md', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'The game must have an inline script');
new Script(script, { filename: 'index.html' });
for (const id of ['scene', 'caption', 'dialogue', 'actions', 'inventory', 'hotspots', 'journal', 'journalPanel', 'journalEntries', 'history', 'historyPanel', 'historyEntries', 'chapterTitle', 'choices', 'motion', 'audio', 'save', 'reset', 'hint']) {
  assert.match(html, new RegExp('id="'+id+'"'), 'Missing UI element: '+id);
}
for (const room of ['office', 'dock', 'island', 'lab', 'sublevel', 'observatory']) {
  assert.match(script, new RegExp('\\b'+room+':\\{'), 'Missing scene: '+room);
}
for (const object of ['professor', 'drawer', 'radio', 'captain', 'boat', 'generator', 'station', 'locker', 'terminal', 'machine', 'scientist', 'recorder', 'cabinet', 'bulkhead', 'telescope', 'console']) {
  assert.ok(script.includes("case '"+object+"'"), 'Missing interaction: '+object);
}
assert.match(script, /function renderHotspots\(/, 'Keyboard scene controls required');
assert.match(script, /function toggleAudio\(/, 'Audio control required');
assert.match(script, /function toggleMotion\(/, 'Reduced-motion control required');
assert.match(script, /hoveredObject/, 'Hotspot highlight required');
assert.match(script, /function renderJournal\(/, 'Investigation journal required');
assert.match(script, /function renderHistory\(/, 'Dialogue transcript required');
assert.match(script, /function professorDialogue\(/, 'Professor dialogue tree required');
assert.match(script, /function captainDialogue\(/, 'Captain dialogue tree required');
assert.match(script, /function toggleJournal\(/, 'Accessible journal toggle required');
assert.match(script, /safeItems=previous\.items\.filter/, 'Save inventory validation required');
assert.match(script, /safeFlags=Object\.fromEntries/, 'Save flag validation required');
assert.match(script, /localStorage\.setItem/, 'Local saves required');
assert.match(script, /state\.flags\.finished=true/, 'Chapter ending required');
assert.match(readme, /Manual playtest path/, 'Walkthrough must be documented');
assert.match(plan, /Puzzle completion/, 'Regression plan must cover puzzles');
console.log('PASS: game script syntax, scenes, interactions, accessibility, saves, audio, and documentation');

 
// Dependency-free headless simulation of the complete Chapter One critical path.
const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, {
    id, textContent: '', children: [], hidden: true,
    setAttribute() {}, addEventListener(type, handler) { this['on'+type] = handler; },
    replaceChildren(...children) { this.children = children; },
    append(...children) { this.children.push(...children); },
    getContext() { return { fillRect() {}, fillText() {}, set fillStyle(value) {}, set font(value) {} }; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 640, height: 360 }; }
  });
  return elements.get(id);
}
const document = {
  body: { classList: { toggle() {} } },
  querySelector(selector) { return element(selector); },
  createElement(tag) { return { tag, textContent: '', children: [], setAttribute() {}, append(...children) { this.children.push(...children); } }; }
};
const stored = {};
const localStorage = {
  getItem(key) { return stored[key] ?? null; },
  setItem(key, value) { stored[key] = value; },
  removeItem(key) { delete stored[key]; }
};
const window = { addEventListener(type, handler) { this['on'+type] = handler; } };
new Function('document', 'window', 'localStorage', 'requestAnimationFrame', 'confirm', 'location', script)(
  document, window, localStorage, () => {}, () => true, { reload() {} }
);
function click(name) {
  const button = element('#hotspots').children.find(child => child.textContent === name);
  assert.ok(button, 'Missing scene hotspot: '+name);
  button.onclick();
}
function select(name) {
  const button = element('#inventory').children.find(child => child.textContent === name);
  assert.ok(button, 'Missing inventory item: '+name);
  button.onclick();
}
element('#motion').onclick();
assert.equal(element('#motion').textContent, 'Reduce motion: On');
assert.equal(stored['bermuda-motion-v1'], '1');
element('#motion').onclick();
assert.equal(element('#motion').textContent, 'Reduce motion: Off');
click('professor');
click('professor');
assert.equal(element('#choices').children.length, 4, 'Professor should offer four dialogue options');
element('#choices').children[1].onclick();
assert.match(element('#dialogue').textContent, /1963/, 'Professor must explain the missing year');
click('professor');
element('#choices').children[3].onclick();
select('Bent hairpin'); click('drawer');
select('Brass compass'); click('radio'); click('radio');
click('notice'); click('door');
click('boat');
assert.equal(JSON.parse(stored['bermuda-save-v1']).room, 'dock', 'Ferry must be gated');
click('captain');
assert.equal(element('#choices').children.length, 4, 'Captain should offer four dialogue options');
element('#choices').children[2].onclick();
assert.match(element('#dialogue').textContent, /notice/, 'Captain must explain the ferry requirement');
select('Expedition notice'); click('captain'); click('boat');
click('station');
assert.equal(JSON.parse(stored['bermuda-save-v1']).room, 'island', 'Station must be gated');
select('Brass compass'); click('generator'); click('station');
click('locker');
select('Radio transcript'); click('terminal');
select('Research log'); click('machine');
const completed = JSON.parse(stored['bermuda-save-v1']);
assert.equal(completed.flags.finished, true, 'Chapter One must be solvable');
assert.equal(completed.room, 'lab');
assert.match(element('#journal').textContent, /11\/18/, 'Chapter One journal entries must unlock');
assert.match(element('#dialogue').textContent, /END OF CHAPTER ONE/);
click('machine');
assert.equal(JSON.parse(stored['bermuda-save-v1']).room, 'sublevel', 'Chapter Two lift must open');
assert.match(element('#chapterTitle').textContent, /Chapter Two/, 'Chapter title must change after the lift');
click('scientist');
assert.equal(element('#choices').children.length, 4, 'Dr Vale should have dialogue choices');
element('#choices').children[0].onclick();
assert.match(element('#dialogue').textContent, /1963/);
click('recorder');
click('bulkhead');
assert.equal(JSON.parse(stored['bermuda-save-v1']).room, 'sublevel', 'Observatory must be locked');
select('Research log');click('cabinet');
select('Memory cylinder');click('bulkhead');click('bulkhead');
assert.equal(JSON.parse(stored['bermuda-save-v1']).room, 'observatory');
select('Memory cylinder');click('telescope');
select('Brass compass');click('console');
const chapterTwo = JSON.parse(stored['bermuda-save-v1']);
assert.equal(chapterTwo.flags.restored,true,'Chapter Two must be solvable');
assert.match(element('#journal').textContent,/18\/18/);
assert.match(element('#dialogue').textContent,/END OF CHAPTER TWO/);
element('#history').onclick();
assert.equal(element('#historyPanel').hidden,false,'Transcript should open');
assert.ok(element('#historyEntries').children.length>=20,'Transcript should include past interactions');
assert.ok(chapterTwo.history.length<=40,'Transcript history must be bounded');
assert.match(chapterTwo.history.at(-1).text,/END OF CHAPTER TWO/,'Ending should appear in transcript');
console.log('PASS: Chapter Two dialogue, gating, telescope and chronology restoration');
console.log('PASS: end-to-end puzzle simulation, gating, saves, and complete evidence journal');
