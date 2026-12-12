import { describe, expect, it } from 'vitest';
import { examTable, requiredExamGrade } from '../../src/lib/grading.ts';

describe('final exam', () => {
  it.each([
    [4, 8],
    [5.5, 6.5],
    [6, 6],
    [7.5, 4.5],
  ])(
    'given a partial average of %s, when computed, then the exam must be at least %s',
    (average, exam) => {
      expect(requiredExamGrade(average)).toBe(exam);
    },
  );

  it('given the rules, when listed, then the table covers only averages that lead to the exam', () => {
    const averages = examTable().map(({ average }) => average);
    expect(averages.at(0)).toBe(4);
    expect(averages.at(-1)).toBe(7.5);
  });

  it('given any row, when the exam grade is read, then it is possible to reach', () => {
    expect(examTable().filter(({ exam }) => exam > 10)).toEqual([]);
  });
});
