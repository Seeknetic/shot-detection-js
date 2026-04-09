import { boundariesToShots, findPeaks, mergeShortShots, toBoundaryProbability } from 'seeknetic-shot-detection/detector';

describe('detector helpers', () => {
  test('converts logits to probabilities', () => {
    expect(toBoundaryProbability(0.9)).toBe(0.9);
    expect(toBoundaryProbability(0)).toBe(0);
    expect(toBoundaryProbability(2)).toBeGreaterThan(0.8);
  });

  test('finds peaks with distance suppression', () => {
    expect(findPeaks([0, 0.2, 0.8, 0.3, 0.1, 0.9, 0.2], 0.5, 2)).toEqual([2, 5]);
    expect(findPeaks([0, 0.7, 0.8, 0.1], 0.5, 10)).toEqual([2]);
  });

  test('builds shot ranges from boundaries', () => {
    expect(
      boundariesToShots(
        [
          { frameIndex: 10, timestampMs: 1000, confidence: 0.8 },
          { frameIndex: 20, timestampMs: 2500, confidence: 0.7 },
        ],
        4000,
      ),
    ).toEqual([
      { index: 0, startMs: 0, endMs: 1000 },
      { index: 1, startMs: 1000, endMs: 2500 },
      { index: 2, startMs: 2500, endMs: 4000 },
    ]);
  });

  test('merges short shots into neighbors', () => {
    expect(
      mergeShortShots(
        [
          { index: 0, startMs: 0, endMs: 200 },
          { index: 1, startMs: 200, endMs: 1800 },
          { index: 2, startMs: 1800, endMs: 2400 },
        ],
        500,
      ),
    ).toEqual([
      { index: 0, startMs: 0, endMs: 1800 },
      { index: 1, startMs: 1800, endMs: 2400 },
    ]);
  });
});
