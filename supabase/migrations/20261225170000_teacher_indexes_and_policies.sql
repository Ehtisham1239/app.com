-- Findings of Supabase's performance check (25 Dec 2026) on the teacher tables. Who may read what stays exactly the same.

-- 1. Foreign keys without an index: deleting a profile, module or subject had to read the whole table.
create index if not exists teacher_assessments_assessed_by_idx on public.teacher_assessments (assessed_by);
create index if not exists teacher_class_observations_observer_id_idx on public.teacher_class_observations (observer_id);
create index if not exists teacher_class_observations_subject_assignment_id_idx on public.teacher_class_observations (subject_assignment_id);
create index if not exists teacher_issues_created_by_idx on public.teacher_issues (created_by);
create index if not exists teacher_issues_owner_id_idx on public.teacher_issues (owner_id);
create index if not exists teacher_issues_subject_assignment_id_idx on public.teacher_issues (subject_assignment_id);
create index if not exists teacher_parent_feedback_reviewed_by_idx on public.teacher_parent_feedback (reviewed_by);
create index if not exists teacher_parent_feedback_subject_assignment_id_idx on public.teacher_parent_feedback (subject_assignment_id);
create index if not exists teacher_role_assignments_assigned_by_idx on public.teacher_role_assignments (assigned_by);
create index if not exists teacher_subject_assignments_assigned_by_idx on public.teacher_subject_assignments (assigned_by);
create index if not exists teacher_training_modules_created_by_idx on public.teacher_training_modules (created_by);
create index if not exists teacher_training_records_assigned_by_idx on public.teacher_training_records (assigned_by);
create index if not exists teacher_training_records_module_id_idx on public.teacher_training_records (module_id);
create index if not exists teacher_weekly_plans_owner_id_idx on public.teacher_weekly_plans (owner_id);

-- 2. The signed-in user is looked up once per query instead of once per row.
-- The row's teacher_id stays table-qualified: inside the subquery an unqualified one would match every row.
alter policy "teacher own roles read" on public.teacher_role_assignments
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.is_active and p.teacher_id = teacher_role_assignments.teacher_id));
alter policy "teacher own subjects read" on public.teacher_subject_assignments
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.is_active and p.teacher_id = teacher_subject_assignments.teacher_id));
alter policy "teacher own assessments read" on public.teacher_assessments
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.is_active and p.teacher_id = teacher_assessments.teacher_id));
alter policy "teacher own training records read" on public.teacher_training_records
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.is_active and p.teacher_id = teacher_training_records.teacher_id));
alter policy "teacher own weekly plans read" on public.teacher_weekly_plans
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.is_active and p.teacher_id = teacher_weekly_plans.teacher_id));
alter policy "teacher assigned module read" on public.teacher_training_modules
  using (exists (select 1 from public.teacher_training_records tr join public.profiles p on p.teacher_id = tr.teacher_id
    where p.id = (select auth.uid()) and p.is_active and tr.module_id = teacher_training_modules.id));

-- 3. "teacher own" on public.teachers already grants the same row through public.my_teacher_id().
drop policy if exists "teacher own profile read" on public.teachers;
