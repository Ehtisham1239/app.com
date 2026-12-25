---
title: Teacher excellence (assessments, training, plans)
type: subsystem
created: 2026-12-25
updated: 2026-12-25
sources:
  - code: src/components/admin/teacher-excellence.jsx
  - code: src/lib/admin/db.js
  - code: supabase/migrations/20261112000100_teacher_excellence_center.sql
  - code: supabase/migrations/20261225170000_teacher_indexes_and_policies.sql
  - code: tests/teacher-excellence.test.mjs
verified_at: 9711dd3
---

# Teacher excellence

A staff-only screen under `/admin` over nine tables: roles, subjects, assessments, issues, training modules and records, class
observations, weekly plans and parent feedback. Nothing here is public, and signed-out visitors have no rights on the tables.

Who may read a row, in the database:

- Staff with a `teacher_excellence:*` permission, through the shared staff policies.
- A teacher, only their own rows, through the policies named "teacher own ... read". Their row in `teachers` comes from the
  general "teacher own" policy.

> ⚠️ In such a policy write the row's column with its table name (`teacher_assessments.teacher_id`). Inside the subquery a bare
> `teacher_id` means `profiles.teacher_id`, so the condition is always true and every teacher reads everybody's records.

> ⚠️ Write `(select auth.uid())`, not `auth.uid()`: the bare call runs once per row. `tests/teacher-excellence.test.mjs` checks both
> rules, and that every foreign key on these tables has an index.

> ⚠️ The screen loads all lists together and shows one error when any of them fails. `NO_RECORDS` must keep the order of the queries.
