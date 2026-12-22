/**
 * Page signals: how a page view was driven, summed up in a handful of numbers,
 * so the request log (api/log-ingest.ts) can tell people from AI agents and
 * scripts that run a real browser.
 *
 * The request log already separates most agents: Claude Code, ChatGPT and curl
 * fetch the HTML or the Markdown twin and never run JavaScript, so they never
 * send these signals at all. What the log cannot see is a browser driven by a
 * script (Playwright, Puppeteer, an agent clicking through Chrome). Those run
 * JavaScript, so they need a behavioural test, the way bot managers do it:
 *
 *   - automation flag: `navigator.webdriver` is set by WebDriver, Playwright
 *     and Puppeteer unless they hide it;
 *   - input at all: a reader moves the mouse, scrolls, types or touches; a
 *     page that is loaded, read through the DOM and closed has none;
 *   - pointer physics: a hand moves the cursor along a curve with uneven speed
 *     (it speeds up, slows down near the target, corrects). A script draws a
 *     straight line at constant speed, or jumps;
 *   - teleport clicks: a click that lands where the cursor never travelled;
 *   - event timing: the browser hands a person's moves to the page once per
 *     frame (about every 7 to 17 ms); a script fires them back to back;
 *   - scroll: wheels and touchpads scroll in small steps (touchpads with a
 *     decaying tail); a script scrolls a screen or more in one jump.
 *
 * Privacy: events stay in memory and only the summary below leaves the
 * browser. No coordinates, no keys, no text, no cookies, no storage. The
 * summary is per page view, tied to the visitor only through the IP hash the
 * server adds (the same monthly-keyed HMAC as the request log).
 *
 * This module is pure: the collector in src/components/PageSignal.astro fills
 * an EventLog, `summarize` turns it into PageSignals. Tests:
 * scripts/page-signals.test.ts.
 */

export interface Move { t: number; x: number; y: number }
/** A mouse click; whether the cursor travelled to it is judged as it happens (isTeleport). */
export interface Click { t: number; teleport: boolean }
/** Where the cursor was seen: a move, or the spot of a wheel turn or a click. */
export interface Position { t: number; x: number; y: number; move: boolean }
export interface Wheel { t: number; dy: number }
export interface Scroll { t: number; y: number }

/** Raw events of one page view, kept in memory only. Times are ms since the page started. */
export interface EventLog {
  moves: Move[];
  clicks: Click[];
  wheels: Wheel[];
  scrolls: Scroll[];
  keys: number[];
  touches: number[];
  visibleMs: number;
  webdriver: boolean;
  viewportH: number;
}

export type Verdict = 'automation' | 'no_input' | 'low_input' | 'bot_like' | 'human_like';

export interface PageSignals {
  first_input_ms: number | null;
  moves: number;
  clicks: number;
  keys: number;
  touches: number;
  wheels: number;
  strokes: number;
  straightness_med: number | null;
  step_cv_med: number | null;
  interval_med_ms: number | null;
  teleport_clicks: number;
  scroll_jumps: number;
  wheel_momentum: number | null;
  visible_ms: number;
  webdriver: boolean;
  verdict: Verdict;
}

/** Caps per page view, so a long session can't grow memory or the payload. */
export const MAX_EVENTS = 3000;

/** A pause longer than this ends a stroke (one hand movement). */
const STROKE_GAP_MS = 250;
/** A stroke shorter than this says nothing about its shape. */
const MIN_STROKE_PX = 40;
const MIN_STROKE_POINTS = 5;

export function median(values: number[]): number | null {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Coefficient of variation: spread relative to the mean, 0 for a constant series. */
export function cv(values: number[]): number | null {
  if (values.length < 2) return null;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  if (mean === 0) return 0;
  const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance) / mean;
}

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

/** Steps shorter than this are too small for their direction to mean anything. */
const MIN_TURN_STEP_PX = 3;

/**
 * Split moves into strokes: at pauses longer than STROKE_GAP_MS, and where the
 * cursor turns back (more than 90° between two steps of at least 3 px). A
 * script that goes there and back without pausing is two strokes, not one
 * crooked one.
 */
export function splitStrokes(moves: Move[]): Move[][] {
  const strokes: Move[][] = [];
  let cur: Move[] = [];
  let lastStep: { dx: number; dy: number } | null = null;
  for (const m of moves) {
    const prev = cur[cur.length - 1];
    if (prev && m.t - prev.t > STROKE_GAP_MS) {
      strokes.push(cur);
      cur = [];
      lastStep = null;
    } else if (prev) {
      const step = { dx: m.x - prev.x, dy: m.y - prev.y };
      if (Math.hypot(step.dx, step.dy) >= MIN_TURN_STEP_PX) {
        if (lastStep && step.dx * lastStep.dx + step.dy * lastStep.dy < 0) {
          strokes.push(cur);
          cur = [prev]; // the turning point starts the next stroke
        }
        lastStep = step;
      }
    }
    cur.push(m);
  }
  if (cur.length) strokes.push(cur);
  return strokes;
}

/**
 * Shape of one stroke: straightness (straight-line distance over path length,
 * 1 for a ruler line) and step variation (the spread of the distance between
 * consecutive events, 0 when every step is the same length). A hand speeds up
 * and slows down, so its steps vary; a script interpolates in equal steps.
 * Step length rather than speed, because event timing jitters with the frame
 * rate and the machine's load, for scripts as much as for people. Null for a
 * stroke too short to say anything.
 */
export function strokeShape(stroke: Move[]): { straightness: number; stepCv: number } | null {
  if (stroke.length < MIN_STROKE_POINTS) return null;
  let path = 0;
  const steps: number[] = [];
  for (let i = 1; i < stroke.length; i++) {
    const d = dist(stroke[i], stroke[i - 1]);
    path += d;
    steps.push(d);
  }
  if (path < MIN_STROKE_PX) return null;
  const chord = dist(stroke[0], stroke[stroke.length - 1]);
  return { straightness: chord / path, stepCv: cv(steps) ?? 0 };
}

/** How long before a click the cursor must have been near it. */
const TRAVEL_MS = 500;

/**
 * Add a cursor position to the trail and drop what no later click needs: the
 * trail keeps the last TRAVEL_MS and the one position before it. It spans page
 * views, because the cursor stays where it was when the page changes.
 */
export function addPosition(trail: Position[], p: Position): void {
  trail.push(p);
  while (trail.length > 1 && p.t - trail[1].t > TRAVEL_MS) trail.shift();
}

/**
 * Does a click land where the cursor never travelled? Fewer than 3 moves in
 * the 500 ms before, and the cursor's last known position before that (if any)
 * more than 40 px away: a script's single move right onto the target doesn't
 * count as travel. A person who pauses over a link before clicking, or clicks
 * twice in the same place, has the cursor already there.
 */
export function isTeleport(click: { t: number; x: number; y: number }, trail: Position[]): boolean {
  const before = trail.filter((p) => p.t <= click.t);
  if (before.filter((p) => p.move && click.t - p.t <= TRAVEL_MS).length >= 3) return false;
  const last = before.filter((p) => click.t - p.t > TRAVEL_MS).pop();
  return !last || dist(last, click) > 40;
}

/**
 * Scrolls of more than 0.8 of the viewport in one step with no wheel, key or
 * touch input in the 300 ms before and no click in the second before (a click
 * on an in-page link jumps legitimately). The first second of a page is skipped:
 * the browser restores the scroll position there.
 */
export function scrollJumps(log: Pick<EventLog, 'scrolls' | 'wheels' | 'keys' | 'touches' | 'clicks' | 'viewportH'>): number {
  const inputs = [...log.wheels.map((w) => w.t), ...log.keys, ...log.touches];
  const clicks = log.clicks.map((c) => c.t);
  const limit = 0.8 * (log.viewportH || 800);
  let n = 0;
  for (let i = 1; i < log.scrolls.length; i++) {
    const s = log.scrolls[i];
    if (s.t < 1000) continue;
    if (Math.abs(s.y - log.scrolls[i - 1].y) <= limit) continue;
    if (inputs.some((t) => t <= s.t && s.t - t <= 300)) continue;
    if (clicks.some((t) => t <= s.t && s.t - t <= 1000)) continue;
    n++;
  }
  return n;
}

/**
 * Share of wheel bursts (6+ events, pauses under 150 ms) whose last third is
 * much smaller than the first: the decaying tail of touchpad and smooth-scroll
 * momentum. Null without such a burst. Informative, not part of the verdict: a
 * notched mouse wheel has no tail either.
 */
export function wheelMomentum(wheels: Wheel[]): number | null {
  const bursts: Wheel[][] = [];
  let cur: Wheel[] = [];
  for (const w of wheels) {
    if (cur.length && w.t - cur[cur.length - 1].t > 150) {
      bursts.push(cur);
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) bursts.push(cur);
  const long = bursts.filter((b) => b.length >= 6);
  if (!long.length) return null;
  const decaying = long.filter((b) => {
    const k = Math.floor(b.length / 3);
    const avg = (xs: Wheel[]) => xs.reduce((a, w) => a + Math.abs(w.dy), 0) / xs.length;
    return avg(b.slice(-k)) < 0.6 * avg(b.slice(0, k));
  });
  return decaying.length / long.length;
}

const round = (x: number | null, digits = 3) => (x === null ? null : Number(x.toFixed(digits)));

export function summarize(log: EventLog): PageSignals {
  const inputTimes = [
    ...log.moves.map((m) => m.t),
    ...log.clicks.map((c) => c.t),
    ...log.wheels.map((w) => w.t),
    ...log.keys,
    ...log.touches,
  ];
  const shapes = splitStrokes(log.moves)
    .map(strokeShape)
    .filter((s): s is { straightness: number; stepCv: number } => s !== null);
  const intervals: number[] = [];
  for (const stroke of splitStrokes(log.moves)) {
    for (let i = 1; i < stroke.length; i++) intervals.push(stroke[i].t - stroke[i - 1].t);
  }
  const signals: Omit<PageSignals, 'verdict'> = {
    first_input_ms: inputTimes.length ? Math.round(Math.min(...inputTimes)) : null,
    moves: log.moves.length,
    clicks: log.clicks.length,
    keys: log.keys.length,
    touches: log.touches.length,
    wheels: log.wheels.length,
    strokes: shapes.length,
    straightness_med: round(median(shapes.map((s) => s.straightness))),
    step_cv_med: round(median(shapes.map((s) => s.stepCv))),
    interval_med_ms: intervals.length >= 10 ? round(median(intervals), 1) : null,
    teleport_clicks: log.clicks.filter((c) => c.teleport).length,
    scroll_jumps: scrollJumps(log),
    wheel_momentum: round(wheelMomentum(log.wheels), 2),
    visible_ms: Math.round(log.visibleMs),
    webdriver: log.webdriver,
  };
  return { ...signals, verdict: verdict(signals) };
}

/**
 * The page view's verdict, from the strongest evidence down. `human_like` means
 * only that there was real input and nothing looked scripted: a capable agent
 * can pass. `no_input` and `low_input` are not agent verdicts either: a person
 * can open a page, read it without touching anything, and leave.
 */
export function verdict(s: Omit<PageSignals, 'verdict'>): Verdict {
  if (s.webdriver) return 'automation';
  // Screen-sized scroll jumps with no pointer, wheel, key or touch input at
  // all: window.scrollTo from a script. (Scroll restore, in-page links and
  // the keyboard are excluded by scrollJumps or by the input itself.)
  if (s.scroll_jumps >= 2 && s.first_input_ms === null) return 'bot_like';
  if (s.first_input_ms === null) return 'no_input';
  // Moves fired back to back, faster than any screen refreshes (a person's
  // moves arrive once per frame: 2.8 ms apart at 360 Hz, 1.9 ms at 540 Hz).
  if (s.interval_med_ms !== null && s.interval_med_ms < 1.5) return 'bot_like';
  // Every click teleported and the cursor barely moved.
  if (s.clicks > 0 && s.teleport_clicks === s.clicks && s.moves < 10) return 'bot_like';
  // Ruler-straight strokes in equal steps (Playwright's mouse.move with
  // `steps`). Not exactly equal: Chrome merges moves that land in the same
  // frame, which put Playwright at 0.1 in the browser test; hands were 0.6+.
  if (s.strokes >= 2 && s.straightness_med !== null && s.straightness_med >= 0.995 && (s.step_cv_med ?? 1) < 0.25) return 'bot_like';
  // Too little to judge: a twitch of the mouse, a wheel notch or two.
  if (s.strokes === 0 && s.wheels < 3 && s.keys === 0 && s.touches === 0) return 'low_input';
  return 'human_like';
}
