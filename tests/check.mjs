import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const plan = readFileSync(new URL('../TEST_PLAN.md', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'The game must have an inline script');
new Script(script, { filename: 'index.html' });
for (const id of ['scene', 'caption', 'dialogue', 'actions', 'inventory', 'hotspots', 'journal', 'journalPanel', 'journalEntries', 'history', 'historyPanel', 'historyEntries', 'chapterTitle', 'choices', 'combine', 'motion', 'audio', 'save', 'reset', 'hint']) {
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
    attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }, addEventListener(type, handler) { this['on'+type] = handler; },
    replaceChildren(...children) { this.children = children; },
    append(...children) { this.children.push(...children); },
    getContext() { return { fillRect() {}, fillText() {}, set fillStyle(value) {}, set font(value) {} }; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 640, height: 360 }; }
  });
  return elements.get(id);
}
const document = {
  activeElement: null,
  body: { classList: { toggle() {} } },
  querySelector(selector) { return element(selector); },
  createElement(tag) { return { tag, textContent: '', children: [], attributes: {}, focus() { document.activeElement = this; }, setAttribute(name, value) { this.attributes[name] = value; }, append(...children) { this.children.push(...children); } }; }
};
const stored = {};
const localStorage = {
  getItem(key) { return stored[key] ?? null; },
  setItem(key, value) { stored[key] = value; },
  removeItem(key) { delete stored[key]; }
};
const window = { addEventListener(type, handler) { this['on'+type] = handler; } };
function boot() {
  elements.clear();
  document.activeElement=null;
  new Function('document', 'window', 'localStorage', 'requestAnimationFrame', 'confirm', 'location', script)(
    document, window, localStorage, () => {}, () => true, { reload() {} }
  );
}
const save = () => JSON.parse(stored['bermuda-save-v1']);
const press = key => window.onkeydown({ key });
boot();
function click(name) {
  const button = element('#hotspots').children.find(child => child.textContent === name);
  assert.ok(button, 'Missing scene hotspot: '+name);
  button.focus();
  button.onclick();
}
function select(name) {
  const button = element('#inventory').children.find(child => child.textContent === name);
  assert.ok(button, 'Missing inventory item: '+name);
  button.focus();
  button.onclick();
}
element('#motion').onclick();
assert.equal(element('#motion').textContent, 'Reduce motion: On');
assert.equal(stored['bermuda-motion-v1'], '1');
element('#motion').onclick();
assert.equal(element('#motion').textContent, 'Reduce motion: Off');
click('door');
assert.ok(element('#hotspots').children.includes(document.activeElement),'Navigation should move focus to a current scene button');
element('#hint').onclick();
assert.match(element('#dialogue').textContent, /Return to the archive/);
click('office Door');
click('professor');
press('l');
select('Bent hairpin');
assert.match(element('#dialogue').textContent, /keyhole/);
assert.equal(save().selected, null);
press('u');
click('professor');
assert.equal(element('#choices').children.length, 4, 'Professor should offer four dialogue options');
element('#choices').children[1].onclick();
assert.match(element('#dialogue').textContent, /1963/, 'Professor must explain the missing year');
click('professor');
element('#choices').children[3].onclick();
select('Bent hairpin'); click('drawer');
select('Brass compass'); click('radio'); click('radio');
click('notice');
press('c');
assert.equal(element('#combine').attributes['aria-pressed'], 'true');
select('Bent hairpin');
assert.ok(element('#inventory').children.includes(document.activeElement),'Inventory selection must restore focus');
assert.equal(document.activeElement.attributes['aria-pressed'],'true');
select('Radio transcript');
assert.match(element('#dialogue').textContent, /do not reveal/);
assert.equal(save().items.length,4,'Invalid combinations must not consume or create items');
select('Radio transcript'); select('Expedition notice');
assert.ok(save().items.includes('Passenger manifest'),'Optional combination works in either order');
select('Expedition notice'); select('Radio transcript');
assert.equal(save().items.filter(item=>item==='Passenger manifest').length,1);
select('Bent hairpin'); click('drawer');
assert.match(element('#dialogue').textContent,/Combine works/);
assert.equal(save().selected,'Bent hairpin','Clicking a scene in combine mode must not consume the selection');
press('u'); click('door');
click('boat');
assert.equal(JSON.parse(stored['bermuda-save-v1']).room, 'dock', 'Ferry must be gated');
click('captain');
assert.equal(element('#choices').children.length, 4, 'Captain should offer four dialogue options');
element('#choices').children[2].onclick();
assert.match(element('#dialogue').textContent, /notice/, 'Captain must explain the ferry requirement');
select('Passenger manifest'); click('captain');
assert.equal(save().flags.witness,true);
assert.match(element('#journal').textContent,/\+2 optional/);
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
assert.equal(save().flags.aligned,undefined,'Uncalibrated recording must not align telescope');
select('Brass compass');click('console');
assert.equal(save().flags.restored,undefined,'Console must require alignment');
element('#hint').onclick();
assert.match(element('#dialogue').textContent,/radio transcript and research log/);
press('c');
select('Research log'); select('Radio transcript');
assert.ok(save().items.includes('Chronology notes'));
select('Memory cylinder'); select('Chronology notes');
assert.ok(save().items.includes('Tuned cylinder'));
assert.ok(save().items.includes('Memory cylinder'),'Original cylinder remains available for bulkhead');
select('Tuned cylinder');
boot();
assert.equal(save().mode,'combine','Mode persists after reload');
assert.equal(save().selected,'Tuned cylinder','Selected item persists after reload');
press('u');
select('Tuned cylinder');click('telescope');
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


// Reload a completed pre-combination save without modifying its ending.
const legacy={...chapterTwo,mode:'use',selected:null,items:chapterTwo.items.filter(i=>!['Chronology notes','Tuned cylinder','Passenger manifest'].includes(i)),history:chapterTwo.history.slice(-10)};
delete legacy.flags.witness;
stored['bermuda-save-v1']=JSON.stringify(legacy);
boot();
assert.equal(save().flags.restored,true);
assert.equal(save().room,'observatory');
click('console');
assert.match(element('#dialogue').textContent,/THE FIRST DAY IS HOME/);
// A legacy save immediately before telescope alignment must also remain playable.
const unaligned={...legacy,flags:{...legacy.flags}};
delete unaligned.flags.aligned;
delete unaligned.flags.restored;
stored['bermuda-save-v1']=JSON.stringify(unaligned);
boot();
press('c');select('Radio transcript');select('Research log');
select('Chronology notes');select('Memory cylinder');
press('u');select('Tuned cylinder');click('telescope');
select('Brass compass');click('console');
assert.equal(save().flags.restored,true);
// A corrupted inherited room key cannot index the room definition or history.
stored['bermuda-save-v1']=JSON.stringify({...legacy,room:'constructor'});
boot();
assert.equal(save().room,'office');
stored['bermuda-save-v1']=JSON.stringify({...legacy,items:[...legacy.items,'Brass compass','constructor',7],history:[{room:'constructor',text:'bad'},{room:'lab',text:'valid entry'}]});
boot();
assert.equal(save().items.filter(i=>i==='Brass compass').length,1);
assert.ok(!save().items.includes('constructor'));
assert.ok(save().history.every(entry=>entry.room!=='constructor'));
assert.ok(save().history.some(entry=>entry.text==='valid entry'));
console.log('PASS: inventory examination, commutative combinations, optional clue, reload, legacy save compatibility and corrupt save rejection');

// Complete both chapters without optional discoveries, using the canvas for the
// office drawer to also exercise coordinate hit testing.
delete stored['bermuda-save-v1'];
boot();
click('professor');
select('Bent hairpin');
element('canvas').onclick({clientX:310,clientY:270});
assert.ok(save().items.includes('Brass compass'));
select('Brass compass');click('radio');click('radio');click('notice');
click('door');select('Expedition notice');click('captain');click('boat');
select('Brass compass');click('generator');click('station');click('locker');
select('Radio transcript');click('terminal');select('Research log');click('machine');click('machine');
click('scientist');element('#choices').children[0].onclick();click('recorder');
select('Research log');click('cabinet');select('Memory cylinder');click('bulkhead');click('bulkhead');
press('c');select('Radio transcript');select('Research log');select('Chronology notes');select('Memory cylinder');
press('u');select('Tuned cylinder');click('telescope');select('Brass compass');click('console');
assert.equal(save().flags.restored,true);
assert.equal(save().flags.witness,undefined);
assert.equal(element('#journal').textContent,'Journal (J) · 18/18');
console.log('PASS: independent critical path without optional discoveries; canvas hit testing and focus restoration');
