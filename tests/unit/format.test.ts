import { describe, expect, it } from 'vitest';
import { formatDate, formatEventDate, formatGrade, formatNumber } from '../../src/lib/format.ts';

describe('format', () => {
  it('given a date without a time, when formatted, then the day does not shift', () => {
    expect(formatDate(new Date('2026-12-11'))).toBe('11 de dezembro de 2026');
  });

  it('given a late event, when formatted, then it uses the day in Belém', () => {
    expect(formatEventDate(new Date('2024-04-28T01:00:00Z'))).toBe('27 de abril de 2024');
  });

  it('given numbers, when formatted, then they follow Brazilian notation', () => {
    expect([formatNumber(3840), formatGrade(8), formatGrade(6.5)]).toEqual(['3.840', '8,0', '6,5']);
  });
});
