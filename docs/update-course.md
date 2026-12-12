# Update the course

The facts come from the PPC, the official project of the course. Comments in each file point to the page.

## New version of the PPC

1. In `src/data/course.yaml`, update `source`, `appliesFrom` and the hours.
2. In `src/data/curriculum.yaml`, update subjects and electives, with the name in both languages.
3. Run `npm test`. It adds up the curriculum and fails when the total does not match `course.yaml`.
4. Look for affected rules in `src/content/guide` and `src/content/campuses`.
5. Check the page numbers passed to `SourceNote` in `src/pages`.

Students usually keep the rules of the year they were admitted. Say who each rule applies to, as the chapter about extra hours does.

## New admission notice

1. In `src/data/course.yaml`, update the `admission` block.
2. In each `campus.yaml` of `src/content/campuses`, update seats, shift, regime and semester. The accepted codes are in `src/lib/catalog.ts`. If a campus is not in the notice, remove its `admission` block.

## Faculty

The list follows the page linked in `facultySource`, in `src/data/course.yaml`. Each person has a file in `src/content/faculty` with name, degree and Lattes. Update `faculty.checked` in `src/i18n/pt.json` and `src/i18n/en.json` with the month of the check.

## Extra hours

`src/data/complementary-activities.yaml` feeds the table in the guide. It shows the most common activities, with limits in hours of 60 minutes.
