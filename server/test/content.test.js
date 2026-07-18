// content.test.js — sanity + historical-balance checks on the Empresario content
// bank (spec §1–§6). One class-wide role (Stephen F. Austin), six chapters,
// choice-based, with NO early-fail: accurate play still ends in jail and war, and
// Standing takes unavoidable scripted hits in the late chapters.
import test from 'node:test';
import assert from 'node:assert/strict';
import game, { PHASES, colonyScore, endingFor, ENDINGS } from '../src/games/empresario.js';

const SIDE = 'colony';

const allText = () =>
  PHASES.flatMap((p) => [p.event, ...p.steps.flatMap((s) => [s.prompt, ...s.choices.map((c) => `${c.label} ${c.feedback}`)])]).join(' ');

test('one class-wide role is the single side, with no rival', () => {
  assert.deepEqual(game.sides, [SIDE]);
  assert.equal(game.hasOpponent, false, 'everyone plays Austin — a single class-wide accuracy group');
  assert.equal(game.totalActions, 12);
  assert.equal(game.chapterCount, 6);
  assert.ok(game.meta.variants[SIDE], "Austin's Colony ships as the one variant");
  assert.deepEqual(game.meta.variants[SIDE].waypoints, [], 'no map: the colony-status panel replaces it');
});

test('six chapters, each with an event and two graded decisions (right/partial/wrong)', () => {
  assert.equal(PHASES.length, 6, 'chapter count');
  for (const [i, ph] of PHASES.entries()) {
    assert.ok(ph.title && ph.date && ph.event && ph.image, `chapter ${i} metadata`);
    assert.equal(ph.steps.length, 2, `chapter ${i} has 2 steps`);
    for (const [j, step] of ph.steps.entries()) {
      assert.equal(step.kind, 'decision', `chapter ${i} step ${j} is a decision (no map)`);
      assert.ok(step.prompt?.length > 5, `chapter ${i} step ${j} prompt`);
      const verdicts = step.choices.map((c) => c.verdict).sort();
      assert.deepEqual(verdicts, ['partial', 'right', 'wrong'], `chapter ${i} step ${j} verdicts`);
      for (const c of step.choices) {
        assert.ok(c.label?.length > 5 && c.feedback?.length > 10, `chapter ${i} step ${j} choice text`);
      }
    }
  }
  const steps = PHASES.flatMap((p) => p.steps);
  assert.equal(steps.length, 12, '12 graded actions');
});

test('meters start at 50/50/50 — colony, standing, order', () => {
  const state = game.initMatch({ soloSide: SIDE });
  assert.deepEqual(state.sides[SIDE].meters, { colony: 50, standing: 50, order: 50 });
});

test('the content teaches the spec’s content bank (TEKS 7.2E, 7.2F, 7.3A)', () => {
  const text = allText();
  assert.match(text, /Moses Austin/i, 'Moses Austin wins the grant');
  assert.match(text, /Mexico City/i, 'the 1822 diplomatic trip to the capital');
  assert.match(text, /Old Three Hundred/i, 'the Old Three Hundred');
  assert.match(text, /Erasmo Seguín/i, 'the Tejano ally Erasmo Seguín is named');
  assert.match(text, /Fredonia/i, 'the Fredonian Rebellion');
  assert.match(text, /Edwards/i, 'Haden Edwards');
  assert.match(text, /Mier y Terán/i, 'the Mier y Terán report');
  assert.match(text, /April 6/i, 'the Law of April 6, 1830');
  assert.match(text, /Turtle Bayou/i, 'the Turtle Bayou Resolutions');
  assert.match(text, /Convention/i, 'the Conventions of 1832/1833');
  assert.match(text, /1824 Constitution/i, 'loyalty to the Constitution of 1824');
  assert.match(text, /arrest|jail|prison|cell/i, 'the 1834 arrest and jailing');
  assert.match(text, /War is our only resource/i, 'Austin’s 1835 turn');
  const debrief = game.report(game.initMatch({ soloSide: SIDE })).perSide[SIDE].debrief;
  assert.match(debrief, /Gonzales/i, 'debrief bridges to the first shot at Gonzales');
  assert.match(debrief, /Father of Texas/i, 'debrief names why Austin is the Father of Texas');
  assert.match(text, /Santa Anna/i, 'the era names Santa Anna, the dictator who threw out the 1824 Constitution');
});

test('sensitivity: slavery is named plainly and its moral cost stated (spec §6, Rules 2 & 3)', () => {
  const text = allText();
  assert.match(text, /enslaved/i, 'enslaved people are named, not hidden');
  assert.match(text, /slavery/i, 'slavery is named as slavery');
  // Chapter 3, decision 2 is the slavery decision; the accurate (right) choice is
  // Austin’s real workaround, and its feedback must name the wrong plainly.
  const slaveryStep = PHASES[2].steps[1];
  const right = slaveryStep.choices.find((c) => c.verdict === 'right');
  assert.match(right.feedback, /wrong|darkest|forced labor/i, 'the feedback names the moral cost, never celebrates it');
  const debrief = game.report(game.initMatch({ soloSide: SIDE })).perSide[SIDE].debrief;
  assert.match(debrief, /forced labor|enslaved/i, 'the debrief tells the slavery truth plainly');
  // No slurs or gore anywhere.
  assert.doesNotMatch(text, /savage|primitive|heathen|gore/i, 'no slurs, no spectacle');
});

test('the counterintuitive fact: siding WITH Mexico against Fredonia grades right', () => {
  const fredoniaStep = PHASES[2].steps[0];
  const sideWithMexico = fredoniaStep.choices.find((c) => /put down|side with mexico|militia/i.test(c.label));
  assert.ok(sideWithMexico, 'an option to side with Mexico exists');
  assert.equal(sideWithMexico.verdict, 'right', 'Austin sided with Mexico — the real, surprising choice');
  const joinRevolt = fredoniaStep.choices.find((c) => /join the fredonians/i.test(c.label));
  assert.equal(joinRevolt.verdict, 'wrong', 'joining the 1826 revolt would have doomed the colony');
});

test('the design is honest: NO early-fail, and Standing takes scripted hits late (spec §1, §3)', () => {
  // No failCheck / failEnding wired: even all-wrong completes all 12 actions.
  const state = game.initMatch({ soloSide: SIDE });
  const rep = game.report(state);
  assert.equal(rep.perSide[SIDE].failed, false, 'there is no early game-over');
  // The late chapters carry scripted Standing tolls that good play cannot stop.
  const scripted = PHASES.map((p) => p.eventEffects?.standing ?? 0);
  const totalScriptedStanding = scripted.reduce((a, b) => a + b, 0);
  assert.ok(totalScriptedStanding <= -30, `scripted Standing hits total ${totalScriptedStanding} (the middle ground vanishing)`);
  assert.ok((PHASES[3].eventEffects?.standing ?? 0) < 0, 'the Law of April 6 (ch4) drops Standing');
  assert.ok((PHASES[5].eventEffects?.standing ?? 0) < 0, 'the arrest (ch6) drops Standing');
});

// --- Playthrough helpers (drive the adapter directly, no GameManager) --------

function playRun(pick) {
  const state = game.initMatch({ soloSide: SIDE });
  for (let step = 0; step < game.totalActions; step++) {
    game.chapterEvent(state, SIDE);            // idempotent per chapter; safe each step
    const res = game.resolve(state, SIDE, pick(state));
    assert.ok(!res.error, `step ${step} failed: ${res.error}`);
  }
  return game.report(state);
}

const rightMove = (state) => game.aiMove(state, SIDE);

const moveWithVerdict = (verdict) => (state) => {
  const ss = state.sides[SIDE];
  const steps = PHASES.flatMap((p) => p.steps);
  const step = steps[ss.cursor];
  const realIdx = step.choices.findIndex((c) => c.verdict === verdict);
  return { kind: step.kind, choiceIndex: ss.shuffles[ss.cursor].indexOf(realIdx) };
};

const wrongMove = moveWithVerdict('wrong');
const partialMove = moveWithVerdict('partial');

test('all-right run: 100% accuracy and "Father of Texas"', () => {
  const you = playRun(rightMove).perSide[SIDE];
  assert.equal(you.accuracy, 100);
  assert.equal(you.failed, false);
  assert.equal(you.ending.key, 'top');
  assert.equal(you.ending.title, ENDINGS.top.title);
  // Even a perfect run watches Standing fall from its peak — the middle ground vanishing.
  assert.ok(you.meters.standing < 90, `Standing eroded to ${you.meters.standing}, never pinned at the top`);
});

test('all-wrong run: 0% accuracy, the colony frays, but the run still finishes (no early-fail)', () => {
  const you = playRun(wrongMove).perSide[SIDE];
  assert.equal(you.accuracy, 0, 'every wrong answer scores 0 across the full 12-action denominator');
  assert.equal(you.failed, false, 'the game never ends early — the meters just fall');
  assert.equal(you.ending.key, 'low');
  assert.equal(you.ending.title, ENDINGS.low.title);
});

test('all-partial run: 50% accuracy and the middle ground held awhile', () => {
  const you = playRun(partialMove).perSide[SIDE];
  assert.equal(you.accuracy, 50, '12 halves = 50%');
  assert.equal(you.ending.key, 'mid');
  assert.equal(you.ending.title, ENDINGS.mid.title);
});

test('currentPrompt never leaks the answer key', () => {
  const state = game.initMatch({ soloSide: SIDE });
  game.chapterEvent(state, SIDE);
  const prompt = game.currentPrompt(state, SIDE);
  assert.equal(prompt.choices.length, 3);
  for (const c of prompt.choices) {
    if (typeof c === 'object') {
      assert.ok(!('verdict' in c) && !('feedback' in c) && !('effects' in c), 'no answer key on a choice');
    }
  }
});

test('colony-score tiers: Father of Texas ≥ 200, middle ground 110–199, frays < 110', () => {
  assert.equal(endingFor(300).key, 'top');
  assert.equal(endingFor(200).key, 'top');
  assert.equal(endingFor(199).key, 'mid');
  assert.equal(endingFor(110).key, 'mid');
  assert.equal(endingFor(109).key, 'low');
  assert.equal(colonyScore({ colony: 50, standing: 50, order: 50 }), 150);
});
