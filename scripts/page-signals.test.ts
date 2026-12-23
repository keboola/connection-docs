// Tests for src/lib/page-signals.ts. Run: npm test
//
// Synthetic event logs: a hand-like cursor path (curved, speeding up and
// slowing down, one event per frame) against what scripts produce (ruler
// lines at constant speed, back-to-back events, jumps onto the target).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  summarize, verdict, splitStrokes, strokeShape, isTeleport, addPosition, scrollJumps, wheelMomentum, cv, median,
  type EventLog, type Move, type Position,
} from '../src/lib/page-signals.ts';

const empty = (over: Partial<EventLog> = {}): EventLog => ({
  moves: [], clicks: [], wheels: [], scrolls: [], keys: [], touches: [],
  visibleMs: 10000, webdriver: false, viewportH: 800, ...over,
});

/** A hand-like stroke: an arc with an ease-in-out speed profile, one sample per ~16 ms with jitter. */
function handStroke(t0: number, from: [number, number], to: [number, number], ms = 600): Move[] {
  const out: Move[] = [];
  const n = Math.round(ms / 16);
  for (let i = 0; i <= n; i++) {
    const p = i / n;
    const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2; // ease in-out
    const bow = Math.sin(Math.PI * e) * 120; // arc sideways
    out.push({
      t: t0 + i * 16 + ((i * 7) % 5) - 2,
      x: from[0] + (to[0] - from[0]) * e + bow + ((i * 13) % 3) - 1,
      y: from[1] + (to[1] - from[1]) * e + ((i * 11) % 3) - 1,
    });
  }
  return out;
}

/** A scripted stroke: a straight line at constant speed. */
function lineStroke(t0: number, from: [number, number], to: [number, number], steps = 30, dt = 16): Move[] {
  return Array.from({ length: steps + 1 }, (_, i) => ({
    t: t0 + i * dt,
    x: from[0] + ((to[0] - from[0]) * i) / steps,
    y: from[1] + ((to[1] - from[1]) * i) / steps,
  }));
}

test('median and cv', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 2, 3]), 2.5);
  assert.equal(median([]), null);
  assert.equal(cv([5, 5, 5]), 0);
  assert.ok((cv([1, 9]) ?? 0) > 0.7);
  assert.equal(cv([1]), null);
});

test('strokes split at pauses; a hand stroke is curved and uneven, a scripted one straight and even', () => {
  const moves = [...handStroke(0, [100, 100], [700, 400]), ...lineStroke(2000, [700, 400], [100, 100])];
  const strokes = splitStrokes(moves);
  assert.equal(strokes.length, 2);
  const hand = strokeShape(strokes[0])!;
  const line = strokeShape(strokes[1])!;
  assert.ok(hand.straightness < 0.98, `hand straightness ${hand.straightness}`);
  assert.ok(hand.stepCv > 0.3, `hand step cv ${hand.stepCv}`);
  assert.ok(line.straightness > 0.999);
  assert.ok(line.stepCv < 0.01);
  assert.equal(strokeShape(lineStroke(0, [0, 0], [10, 0], 6)), null, 'too short to judge');
});

const trailOf = (moves: Move[]): Position[] => {
  const trail: Position[] = [];
  for (const m of moves) addPosition(trail, { ...m, move: true });
  return trail;
};

test('a click after travelling is not a teleport; a click with no travel to it is', () => {
  const moves = handStroke(0, [100, 100], [500, 300]);
  const arrived = moves[moves.length - 1];
  const trail = trailOf(moves);
  assert.equal(isTeleport({ ...arrived, t: arrived.t + 50 }, trail), false);
  // Paused over the link for 2 s, then clicked: still not a teleport.
  assert.equal(isTeleport({ t: arrived.t + 2000, x: arrived.x + 3, y: arrived.y }, trail), false);
  // Playwright: one move straight onto the target, then the click.
  assert.equal(isTeleport({ t: 5001, x: 900, y: 50 }, trailOf([...moves, { t: 5000, x: 900, y: 50 }])), true);
  // CDP click with no move at all.
  assert.equal(isTeleport({ t: 100, x: 300, y: 300 }, []), true);
});

test('a resting cursor is not a teleport: after a wheel turn, and for a second click in the same place', () => {
  const trail: Position[] = [];
  addPosition(trail, { t: 1000, x: 500, y: 300, move: false }); // wheel
  assert.equal(isTeleport({ t: 3000, x: 500, y: 300 }, trail), false);
  addPosition(trail, { t: 3000, x: 500, y: 300, move: false }); // the click; the page may change here
  assert.equal(isTeleport({ t: 9000, x: 502, y: 301 }, trail), false);
  assert.equal(isTeleport({ t: 9000, x: 900, y: 700 }, trail), true, 'a jump elsewhere still is');
});

test('the trail stays short and still knows where the cursor rested', () => {
  const moves = Array.from({ length: 10000 }, (_, i) => ({ t: i * 16, x: i % 900, y: 10 }));
  const trail = trailOf(moves);
  assert.ok(trail.length < 40, `trail ${trail.length}`);
  const last = moves[moves.length - 1];
  assert.equal(isTeleport({ ...last, t: last.t + 5 }, trail), false);
  assert.equal(isTeleport({ ...last, t: last.t + 60000 }, trail), false);
});

test('moves once per frame on a 360 Hz or 540 Hz screen are not back to back', () => {
  for (const dt of [1000 / 360, 1000 / 540]) {
    const moves = handStroke(0, [100, 100], [700, 400]).map((m, i) => ({ ...m, t: 500 + i * dt }));
    assert.equal(summarize(empty({ moves })).verdict, 'human_like', `${dt} ms`);
  }
});

test('scroll jumps need no input before them and skip in-page link clicks and the first second', () => {
  const scrolls = [{ t: 1500, y: 0 }, { t: 1600, y: 2000 }, { t: 3000, y: 4000 }, { t: 5000, y: 6000 }, { t: 500, y: 0 }];
  const base = { scrolls: scrolls.slice(0, 4), wheels: [], keys: [], touches: [], clicks: [], viewportH: 800 };
  assert.equal(scrollJumps(base), 3);
  assert.equal(scrollJumps({ ...base, keys: [2900] }), 2, 'PageDown before the jump');
  assert.equal(scrollJumps({ ...base, clicks: [{ t: 4500, teleport: false }] }), 2, 'TOC click before the jump');
  assert.equal(scrollJumps({ ...base, scrolls: [{ t: 0, y: 0 }, { t: 400, y: 3000 }] }), 0, 'restored position');
});

test('wheel momentum: a decaying touchpad burst vs a notched wheel', () => {
  const pad = [40, 38, 35, 30, 22, 15, 9, 5, 3].map((dy, i) => ({ t: i * 16, dy }));
  const notch = Array.from({ length: 8 }, (_, i) => ({ t: 1000 + i * 60, dy: 100 }));
  assert.equal(wheelMomentum(pad), 1);
  assert.equal(wheelMomentum(notch), 0);
  assert.equal(wheelMomentum([{ t: 0, dy: 100 }]), null);
});

test('a reader: curved strokes, wheel scrolling, a click after travel', () => {
  const moves = [
    ...handStroke(800, [200, 200], [600, 500]),
    ...handStroke(3000, [600, 500], [300, 150]),
    ...handStroke(6000, [300, 150], [800, 600]),
  ];
  const last = moves[moves.length - 1];
  const s = summarize(empty({
    moves,
    clicks: [{ t: last.t + 80, teleport: false }],
    wheels: [40, 35, 28, 20, 12, 6, 3].map((dy, i) => ({ t: 4000 + i * 16, dy })),
    scrolls: [{ t: 4000, y: 0 }, { t: 4100, y: 300 }],
  }));
  assert.equal(s.verdict, 'human_like');
  assert.equal(s.first_input_ms, moves[0].t);
  assert.equal(s.teleport_clicks, 0);
  assert.equal(s.strokes, 3);
  assert.ok(s.interval_med_ms! >= 10 && s.interval_med_ms! <= 20);
});

test('scripted browsers', () => {
  assert.equal(summarize(empty({ webdriver: true, moves: handStroke(0, [0, 0], [500, 500]) })).verdict, 'automation');
  assert.equal(summarize(empty()).verdict, 'no_input');
  // Playwright mouse.move(x, y, { steps: 20 }): events back to back.
  assert.equal(summarize(empty({ moves: lineStroke(100, [0, 0], [600, 400], 20, 0.5) })).verdict, 'bot_like');
  // Clicks that teleport, with barely any movement.
  assert.equal(summarize(empty({ moves: [{ t: 999, x: 400, y: 300 }], clicks: [{ t: 1000, teleport: true }] })).verdict, 'bot_like');
  // Ruler lines at frame rate.
  const lines = [...lineStroke(0, [0, 0], [500, 0]), ...lineStroke(2000, [500, 0], [500, 500]), ...lineStroke(4000, [500, 500], [0, 0])];
  assert.equal(summarize(empty({ moves: lines })).verdict, 'bot_like');
  // window.scrollTo by whole screens, nothing else.
  const scrolls = [{ t: 1200, y: 0 }, { t: 2200, y: 1600 }, { t: 3200, y: 3200 }];
  assert.equal(summarize(empty({ scrolls })).verdict, 'bot_like', 'scrollTo by whole screens with no input at all');
  assert.equal(summarize(empty({ scrolls: scrolls.slice(0, 2) })).verdict, 'no_input', 'one jump is not enough');
});

test('there and back without a pause is two strokes; a hand arc with slow jittery ends stays one', () => {
  // What Playwright's mouse.move(x, y, { steps }) produced in the browser test:
  // equal steps at frame rate, out and straight back.
  const there = lineStroke(0, [100, 100], [700, 400], 25, 16);
  const back = lineStroke(416, [700, 400], [300, 500], 25, 16).slice(1);
  const strokes = splitStrokes([...there, ...back]);
  assert.equal(strokes.length, 2);
  assert.equal(summarize(empty({ moves: [...there, ...back] })).verdict, 'bot_like');
  assert.equal(splitStrokes(handStroke(0, [100, 100], [700, 400])).length, 1);
});

test('low_input: a twitch is not enough to call it human', () => {
  assert.equal(summarize(empty({ moves: [{ t: 900, x: 10, y: 10 }, { t: 916, x: 12, y: 11 }] })).verdict, 'low_input');
  assert.equal(summarize(empty({ wheels: [{ t: 900, dy: 100 }] })).verdict, 'low_input');
  assert.equal(summarize(empty({ keys: [900] })).verdict, 'human_like');
  assert.equal(summarize(empty({ touches: [900] })).verdict, 'human_like');
});

test('verdict: screen-sized jumps with only a key press elsewhere stay human_like (keyboard reader)', () => {
  const base = summarize(empty({ keys: [500] }));
  assert.equal(verdict({ ...base, scroll_jumps: 3 }), 'human_like');
});
