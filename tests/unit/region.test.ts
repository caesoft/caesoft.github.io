import { describe, expect, it } from 'vitest';
import { labelSide, locate, regionMap } from '../../src/lib/region.ts';

describe('region map', () => {
  it('given the outline, when projected, then its corners touch the edges of the map', () => {
    const [, , width, height] = regionMap.viewBox.split(' ').map(Number) as [0, 0, number, number];
    const points = [...regionMap.path.matchAll(/([\d.]+) ([\d.]+)/g)].map(([, x, y]) => [
      Number(x),
      Number(y),
    ]) as [number, number][];
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    expect([Math.min(...xs), Math.min(...ys)]).toEqual([0, 0]);
    expect(Math.max(...xs)).toBeCloseTo(width);
    expect(Math.max(...ys)).toBeCloseTo(height);
  });

  it('given two places, when located, then east is further right and south is further down', () => {
    const northWest = locate([-50, -2]);
    const southEast = locate([-48, -6]);
    expect(southEast.left).toBeGreaterThan(northWest.left);
    expect(southEast.top).toBeGreaterThan(northWest.top);
  });

  it('given a neighbour to the east, when labelled, then the name goes to the west', () => {
    expect(
      labelSide(
        [0, 0],
        [
          [1, 0],
          [-9, 0],
        ],
      ),
    ).toBe('left');
    expect(
      labelSide(
        [0, 0],
        [
          [-1, 0],
          [9, 0],
        ],
      ),
    ).toBe('right');
  });
});
