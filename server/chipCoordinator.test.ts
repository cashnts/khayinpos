import { describe, expect, it } from "vitest";
import {
  createChipCoordinator,
  STAGE_CAPS,
  STAGE_MS,
} from "../client/src/components/khayin/chipCoordinator";

/** Deterministic PRNG so the simulation is reproducible. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("hero chip coordinator", () => {
  it("starts within caps for Hero's offsets", () => {
    const coord = createChipCoordinator([0, 2, 1, 3, 1, 3], [1, 1, 1, 1, 1, 1]);
    const counts = coord.counts();
    counts.forEach((c, stage) => expect(c).toBeLessThanOrEqual(STAGE_CAPS[stage]));
    expect(counts.reduce((a, b) => a + b, 0)).toBe(6);
  });

  it("never lets two chips sit in Received, in a long randomized run", () => {
    const rng = mulberry32(20261229);
    const tempos = [1730, 2290, 2710, 1940, 3080, 2520].map((p) => p / 2200);
    const coord = createChipCoordinator([0, 2, 1, 3, 1, 3], tempos, rng);

    // Virtual-time event loop mirroring Hero's timers: each chip waits
    // nextDelay(), tries to advance, and retries shortly after if blocked.
    const nextAt = tempos.map((_, id) => 400 + id * 350 + rng() * 500);
    const visits = [0, 0, 0, 0];
    let advances = 0;

    for (let step = 0; step < 20000; step += 1) {
      let id = 0;
      for (let i = 1; i < nextAt.length; i += 1) {
        if (nextAt[i] < nextAt[id]) id = i;
      }
      const now = nextAt[id];
      if (coord.tryAdvance(id)) {
        advances += 1;
        visits[coord.stageOf(id)] += 1;
        nextAt[id] = now + coord.nextDelay(id);
      } else {
        nextAt[id] = now + 300 + rng() * 400; // blocked: retry soon
      }
      const counts = coord.counts();
      counts.forEach((c, stage) =>
        expect(c, `stage ${stage} over cap at step ${step}`).toBeLessThanOrEqual(
          STAGE_CAPS[stage],
        ),
      );
      expect(counts[0]).toBeLessThanOrEqual(1); // never two "Received"
    }

    // The stream keeps flowing: every chip advances regularly and
    // every stage is visited often (no deadlock, no frozen chip).
    expect(advances).toBeGreaterThan(2000);
    visits.forEach((v) => expect(v).toBeGreaterThan(500));
  });

  it("refuses an advance into a full stage without changing state", () => {
    // Stage 0 already holds its single allowed chip.
    const coord = createChipCoordinator([0, 3], [1, 1], () => 0.5);
    expect(coord.tryAdvance(1)).toBe(false); // Ready -> Received is capped
    expect(coord.stageOf(1)).toBe(3);
    expect(coord.counts()).toEqual([1, 0, 0, 1]);
  });

  it("keeps Received brief: its delay is the shortest stage delay", () => {
    const coord = createChipCoordinator([0, 1, 2, 3], [1, 1, 1, 1], () => 0.5);
    const delays = [0, 1, 2, 3].map((id) => coord.nextDelay(id));
    expect(delays[0]).toBe(STAGE_MS[0]); // jitter = 1.0 at rng() = 0.5
    expect(delays[0]).toBeLessThan(delays[2]); // Received < Preparing
    expect(Math.min(...delays)).toBe(delays[0]);
  });
});
