import { course } from './data.ts';

const { directApproval, finalExamFrom, finalApproval } = course.grading;
const STEP = 0.5;

/** The final result is the average between the exam and the partial average. */
export const requiredExamGrade = (partialAverage: number) => finalApproval * 2 - partialAverage;

/** Every partial average that leads to the final exam, in the half-point steps UEPA uses. */
export const examTable = () => {
  const rows = (directApproval - finalExamFrom) / STEP;
  return Array.from({ length: rows }, (_, index) => {
    const average = finalExamFrom + index * STEP;
    return { average, exam: requiredExamGrade(average) };
  });
};
