// Node smoke harness for curriculum.js after speaking/logic/exam/review changes.
// Run: node tests/plan-check.js
global.window = {};
require('../curriculum.js');
const c = window.SPANISH_CURRICULUM;

let failures = 0;
function assert(cond, msg) {
  if (!cond) {
    failures += 1;
    console.error('FAIL: ' + msg);
  } else {
    console.log('PASS: ' + msg);
  }
}

assert(c !== undefined, 'curriculum.js exports SPANISH_CURRICULUM');
assert(Array.isArray(c.CARDS) && c.CARDS.length > 0, 'CARDS is a non-empty array');
assert(Array.isArray(c.SCENES) && c.SCENES.length > 0, 'SCENES is a non-empty array');
assert(Array.isArray(c.SHADOWING_ITEMS) && c.SHADOWING_ITEMS.length > 0, 'SHADOWING_ITEMS is a non-empty array');
assert(Array.isArray(c.ROLEPLAYS) && c.ROLEPLAYS.length > 0, 'ROLEPLAYS is a non-empty array');
assert(typeof c.EXAMS === 'object' && c.EXAMS !== null, 'EXAMS is an object');

// All ids unique across CARDS
const cardIds = c.CARDS.map(x => x.id);
assert(cardIds.length === new Set(cardIds).size, 'all CARDS ids unique');

// Every card's topic defined in TOPICS
const badTopic = c.CARDS.find(x => !(x.topic in c.TOPICS));
assert(!badTopic, 'every card topic defined in TOPICS (' + (badTopic ? badTopic.id : 'none') + ')');

// Scene ids unique
const sceneIds = c.SCENES.map((s, i) => String(s.id || `scene:${i}:${s.target}`));
assert(sceneIds.length === new Set(sceneIds).size, 'all SCENES ids unique');

// Roleplay ids unique
const rpIds = c.ROLEPLAYS.map(r => r.id);
assert(rpIds.length === new Set(rpIds).size, 'all ROLEPLAYS ids unique');

// Speaking topics exist
const speakTopics = Object.keys(c.TOPICS).filter(k => k.startsWith('speak_'));
assert(speakTopics.length >= 4, 'at least 4 speaking topics exist (' + speakTopics.join(', ') + ')');

// LEVELS includes C1
assert(c.LEVELS.includes('C1'), 'LEVELS includes C1');

// Exam mixed-pool simulation: pool draws from current + lower levels, bigger than current alone
const LEVELS = c.LEVELS;
function poolFor(lvl) {
  const upto = LEVELS.indexOf(lvl);
  const levels = upto >= 0 ? LEVELS.slice(0, upto + 1).filter(l => c.EXAMS[l]) : [];
  let w = 0, v = 0;
  levels.forEach(l => { w += (c.EXAMS[l].written || []).length; v += (c.EXAMS[l].voice || []).length; });
  return { w, v };
}
const b1 = poolFor('B1');
const b2 = poolFor('B2');
assert(b2.w > c.EXAMS.B2.written.length, 'B2 written pool bigger than current level alone');
assert(b2.v > c.EXAMS.B2.voice.length, 'B2 voice pool bigger than current level alone');
assert(b2.w > b1.w && b2.v > b1.v, 'pool grows as level advances');

if (failures > 0) {
  console.log('\n' + failures + ' assertion(s) FAILED');
  process.exit(1);
} else {
  console.log('\nAll assertions PASSED');
}
