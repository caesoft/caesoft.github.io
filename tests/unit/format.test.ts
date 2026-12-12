import { describe, expect, it } from 'vitest';
import {
  formatDate,
  formatEventDate,
  formatGrade,
  formatMonth,
  formatNumber,
} from '../../src/lib/format.ts';

describe('format', () => {
  it('given a date without a time, when formatted, then the day does not shift', () => {
    expect(formatDate(new Date('2026-12-11'), 'pt')).toBe('11 de dezembro de 2026');
  });

  it('given a late event, when formatted, then it uses the day in Belém', () => {
    expect(formatEventDate(new Date('2024-04-28T01:00:00Z'), 'pt')).toBe('27 de abril de 2024');
  });

  it('given numbers, when formatted, then they follow Brazilian notation', () => {
    expect([formatNumber(3840, 'pt'), formatGrade(8, 'pt'), formatGrade(6.5, 'pt')]).toEqual([
      '3.840',
      '8,0',
      '6,5',
    ]);
  });

  it('given a month, when formatted, then each language writes it its own way', () => {
    expect([formatMonth('2026-05', 'pt'), formatMonth('2026-05', 'en')]).toEqual([
      'maio de 2026',
      'May 2026',
    ]);
  });
});
