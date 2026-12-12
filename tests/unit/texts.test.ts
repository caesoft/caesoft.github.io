import { describe, expect, it } from 'vitest';
import en from '../../src/i18n/en.json';
import { fill } from '../../src/i18n/index.ts';
import pt from '../../src/i18n/pt.json';
import { ROUTES } from '../../src/i18n/routes.ts';

/** Lists every text as "path: placeholders", so lists of different sizes also differ. */
const shape = (value: unknown, path = ''): string[] =>
  typeof value === 'string'
    ? [`${path}: ${[...value.matchAll(/\{\w+\}/g)].map(String).sort().join()}`]
    : Object.entries(value as object).flatMap(([key, child]) => shape(child, `${path}.${key}`));

describe('translations', () => {
  it('given both languages, when compared, then keys and placeholders match', () => {
    expect(shape(en).sort()).toEqual(shape(pt).sort());
  });

  it('given the route table, when read, then no address repeats', () => {
    const paths = Object.values(ROUTES).flatMap(({ pt, en }) => [pt, en]);
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe('fill', () => {
  it('given a value that looks like a placeholder, when filled, then it is not filled again', () => {
    expect(fill('{a} {b}', { a: '{b}', b: 'x' })).toBe('{b} x');
  });

  it('given a missing value, when filled, then it names the placeholder', () => {
    expect(() => fill('Hi {name}', {})).toThrow('name');
  });
});
