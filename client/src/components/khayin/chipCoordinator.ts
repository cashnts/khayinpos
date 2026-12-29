/*
 * Shared coordinator for the hero's floating order chips.
 *
 * Each chip cycles Received → Acknowledged → Preparing → Ready, but
 * chips never run on private clocks (which drift and eventually sync
 * up — two chips caught on "Received" at once). Instead every advance
 * goes through this coordinator, which enforces hard caps on how many
 * chips may sit in each stage at any moment:
 *
 *   Received:     max 1 chip  (a new order arriving is a brief event)
 *   Acknowledged: max 2 chips
 *   Preparing:    max 2 chips
 *   Ready:        max 2 chips
 *
 * With 6 chips and caps summing to 7, there is always at least one
 * chip able to advance, so the stream never deadlocks — a blocked
 * chip simply retries a moment later. Stage lengths also differ per
 * stage (Received is brief) and per chip (tempo), with fresh jitter,
 * so flips never land together either.
 *
 * The initial stages passed in must already satisfy the caps
 * (Hero's offsets do: counts 1 / 2 / 1 / 2).
 */

export const STAGE_COUNT = 4;

export const STAGE_MS = [950, 1350, 1900, 1500] as const; // Received, Acknowledged, Preparing, Ready

export const STAGE_CAPS = [1, 2, 2, 2] as const;

export type ChipCoordinator = {
  stageOf: (id: number) => number;
  counts: () => number[];
  /** Advance chip `id` one stage if the destination stage has room. */
  tryAdvance: (id: number) => boolean;
  /** How long chip `id` should wait before its next advance attempt. */
  nextDelay: (id: number) => number;
};

export function createChipCoordinator(
  initialStages: readonly number[],
  tempos: readonly number[],
  rng: () => number = Math.random,
): ChipCoordinator {
  const stages = initialStages.map(
    (s) => ((Math.trunc(s) % STAGE_COUNT) + STAGE_COUNT) % STAGE_COUNT,
  );
  const counts = new Array<number>(STAGE_COUNT).fill(0);
  for (const s of stages) counts[s] += 1;

  return {
    stageOf: (id) => stages[id],
    counts: () => [...counts],
    tryAdvance: (id) => {
      const current = stages[id];
      const next = (current + 1) % STAGE_COUNT;
      if (counts[next] >= STAGE_CAPS[next]) return false;
      counts[current] -= 1;
      counts[next] += 1;
      stages[id] = next;
      return true;
    },
    nextDelay: (id) => {
      const jitter = 0.85 + rng() * 0.3;
      const tempo = tempos[id] ?? 1;
      return STAGE_MS[stages[id]] * tempo * jitter;
    },
  };
}
