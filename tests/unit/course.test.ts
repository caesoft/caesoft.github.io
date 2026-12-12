import { describe, expect, it } from 'vitest';
import { course, curriculum, sumHours } from '../../src/lib/data.ts';

const subjects = curriculum.semesters.flat();
const { classHours, clockHours, semesters } = course;
const CLASS_HOUR = 50 / 60;

describe('curriculum', () => {
  it('given the list of subjects, when summed, then it matches the hours of the course project', () => {
    const thesis = subjects.filter(({ kind }) => kind === 'thesis');
    const extension = subjects.filter(({ kind }) => kind === 'extension');
    expect(sumHours(thesis)).toBe(classHours.thesis);
    expect(sumHours(extension)).toBe(classHours.extension);
    expect(sumHours(subjects)).toBe(classHours.subjects + classHours.thesis);
  });

  it('given the parts of the course, when summed, then they reach the total', () => {
    expect(classHours.subjects + classHours.complementary + classHours.thesis).toBe(
      classHours.total,
    );
  });

  it('given class hours, when converted to clock hours, then both numbers agree', () => {
    expect(classHours.total * CLASS_HOUR).toBeCloseTo(clockHours.total);
    expect(classHours.complementary * CLASS_HOUR).toBeCloseTo(clockHours.complementary);
    expect(course.previousCurriculum.complementaryClassHours * CLASS_HOUR).toBeCloseTo(
      course.previousCurriculum.complementaryClockHours,
    );
  });

  it('given the distance hours of each subject, when summed, then they match the limit', () => {
    expect(subjects.reduce((total, { distance }) => total + distance, 0)).toBe(classHours.distance);
  });

  it('given the semesters, when counted, then they match the minimum duration', () => {
    expect(curriculum.semesters).toHaveLength(semesters.minimum);
  });

  it('given subjects and electives, when compared, then no name repeats', () => {
    const names = [...subjects.map(({ name }) => name), ...curriculum.electives.names].flatMap(
      ({ pt, en }) => [`pt: ${pt}`, `en: ${en}`],
    );
    expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([]);
  });
});
