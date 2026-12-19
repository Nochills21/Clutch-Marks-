-- Phase 4 lifecycle / visibility tests. Run against a STAGING copy only:
--   psql -v ON_ERROR_STOP=0 -f supabase/tests/phase4_lifecycle_rls.sql
-- Every check prints "PASS|label" or "FAIL|label". Everything runs inside one
-- transaction that is rolled back at the end, so the database is left unchanged.
\set QUIET on
\pset tuples_only on
\pset format unaligned
begin;
create temp table _r(label text, pass boolean);
grant all on _r to anon, authenticated;
create temp table _base as
  select 'topics' t, count(*) n from topics union all select 'study_materials', count(*) from study_materials
  union all select 'lessons', count(*) from lessons union all select 'syllabus_statements', count(*) from syllabus_statements
  union all select 'learning_objectives', count(*) from learning_objectives union all select 'flashcard_sets', count(*) from flashcard_sets
  union all select 'flashcards', count(*) from flashcards union all select 'questions', count(*) from questions;
grant select on _base to anon, authenticated;

-- test users
insert into auth.users (id, email, last_sign_in_at) values
 ('00000000-0000-0000-0000-00000000000a','admin@test.local', now()),
 ('00000000-0000-0000-0000-00000000000e','editor@test.local', now()),
 ('00000000-0000-0000-0000-00000000000f','reviewer@test.local', now()),
 ('00000000-0000-0000-0000-000000000005','student@test.local', now());
insert into user_roles (user_id, role, is_approved) values
 ('00000000-0000-0000-0000-00000000000a','admin', true),
 ('00000000-0000-0000-0000-00000000000e','content_editor', true),
 ('00000000-0000-0000-0000-00000000000f','content_reviewer', true),
 ('00000000-0000-0000-0000-000000000005','student', true);
-- an existing note with a progress row for the student
create temp table _ids as select
  (select id from study_materials where material_type='notes' and paper_id is null and status='published' order by id limit 1) as mat,
  (select topic_id from study_materials where material_type='notes' and paper_id is null and status='published' order by id limit 1) as topic,
  gen_random_uuid() as newmat;
grant select on _ids to anon, authenticated;
insert into material_progress (user_id, material_id, completed) select '00000000-0000-0000-0000-000000000005', mat, true from _ids;

-- 1. existing content still visible to anonymous visitors and students
set local role anon;
insert into _r select 'anon still sees all existing topics', (select count(id) from topics) = (select n from _base where t='topics');
insert into _r select 'anon still sees all existing materials', (select count(id) from study_materials) = (select n from _base where t='study_materials');
insert into _r select 'anon still sees all existing lessons', (select count(id) from lessons) = (select n from _base where t='lessons');
insert into _r select 'anon still sees all existing statements', (select count(id) from syllabus_statements) = (select n from _base where t='syllabus_statements');
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000005","role":"authenticated","aal":"aal1"}';
insert into _r select 'student still sees all existing flashcards', (select count(id) from flashcards) = (select n from _base where t='flashcards');
insert into _r select 'student still sees all existing questions', (select count(id) from questions) = (select n from _base where t='questions');
insert into _r select 'student still sees flashcard catalogue', (select count(id) from flashcard_catalogue) = (select n from _base where t='flashcard_sets');
reset role;

-- 2. a new row starts as draft and is invisible to students
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
insert into study_materials (id, topic_id, title, content, material_type) select newmat, topic, 'Phase 4 test note', '<p>draft body</p>', 'notes' from _ids;
reset role;
insert into _r select 'new row defaults to draft', (select status from study_materials where id=(select newmat from _ids)) = 'draft';
set local role anon;
insert into _r select 'anon cannot see draft', not exists (select 1 from study_materials where id=(select newmat from _ids));
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000005","role":"authenticated","aal":"aal1"}';
insert into _r select 'student cannot see draft', not exists (select 1 from study_materials where id=(select newmat from _ids));
insert into _r select 'note_bodies hides draft from student', not exists (select 1 from note_bodies(array[(select newmat from _ids)]));
insert into _r select 'note_body_presence hides draft', not exists (select 1 from note_body_presence(array[(select newmat from _ids)]));
insert into _r select 'search hides draft', not exists (select 1 from search_note_ids('draft body') x where x = (select newmat from _ids));
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000e","role":"authenticated","aal":"aal1"}';
insert into _r select 'editor can see draft', exists (select 1 from study_materials where id=(select newmat from _ids));
reset role;

-- 3. guard: no direct publishing
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
do $$ begin
  begin insert into study_materials (topic_id, title, material_type, status) select topic, 'x', 'notes', 'published' from _ids;
        insert into _r values ('direct insert as published is rejected', false);
  exception when check_violation then insert into _r values ('direct insert as published is rejected', true); end;
  begin update study_materials set status='published' where id=(select newmat from _ids);
        insert into _r values ('direct status update is rejected', false);
  exception when check_violation then insert into _r values ('direct status update is rejected', true); end;
end $$;
reset role;

-- 4. workflow and separation of duties
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000e","role":"authenticated","aal":"aal1"}';
select set_content_status('study_materials', (select newmat from _ids), 'under_review', 'ready');
do $$ begin
  begin perform set_content_status('study_materials', (select newmat from _ids), 'approved');
        insert into _r values ('editor cannot approve', false);
  exception when insufficient_privilege then insert into _r values ('editor cannot approve', true); end;
end $$;
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000f","role":"authenticated","aal":"aal1"}';
select set_content_status('study_materials', (select newmat from _ids), 'approved', 'checked against 9702 1.1');
do $$ begin
  begin perform set_content_status('study_materials', (select newmat from _ids), 'published');
        insert into _r values ('reviewer cannot publish', false);
  exception when insufficient_privilege then insert into _r values ('reviewer cannot publish', true); end;
end $$;
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000005","role":"authenticated","aal":"aal1"}';
insert into _r select 'approved but unpublished is still hidden', not exists (select 1 from study_materials where id=(select newmat from _ids));
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
select set_content_status('study_materials', (select newmat from _ids), 'published');
reset role;
insert into _r select 'publish writes version 1', (select count(*) from content_versions where entity_id=(select newmat from _ids) and version=1) = 1;
set local role anon;
insert into _r select 'published row visible to anon', exists (select 1 from study_materials where id=(select newmat from _ids));
reset role;

-- 5. unpublish hides but keeps the row and student progress
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
select set_content_status('study_materials', (select mat from _ids), 'unpublished', 'test');
reset role;
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000005","role":"authenticated","aal":"aal1"}';
insert into _r select 'unpublished row hidden from student', not exists (select 1 from study_materials where id=(select mat from _ids));
reset role;
insert into _r select 'unpublished row still exists', exists (select 1 from study_materials where id=(select mat from _ids));
insert into _r select 'student progress kept after unpublish', exists (select 1 from material_progress where material_id=(select mat from _ids) and user_id='00000000-0000-0000-0000-000000000005');
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
select set_content_status('study_materials', (select mat from _ids), 'published', 'republish');
reset role;
set local role anon;
insert into _r select 'republished row visible again', exists (select 1 from study_materials where id=(select mat from _ids));
reset role;

-- 6. unpublishing a topic hides its children
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
select set_content_status('topics', (select topic from _ids), 'unpublished', 'test');
reset role;
set local role anon;
insert into _r select 'materials of unpublished topic hidden', not exists (select 1 from study_materials where topic_id=(select topic from _ids));
reset role;

-- 7. restore a version
update study_materials set content = '<p>edited</p>' where id = (select newmat from _ids);
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated","aal":"aal2"}';
select restore_content_version((select id from content_versions where entity_id=(select newmat from _ids) and version=1));
reset role;
insert into _r select 'restore brings back version text as draft',
  (select content = '<p>draft body</p>' and status = 'draft' from study_materials where id=(select newmat from _ids));

-- 8. official statements: verbatim text never reaches students
insert into spec_sources (inventory_key, board, subject, spec_code, qualification_title, version_label, source_url, sha256, retrieved_at)
  values ('TEST', 'cambridge', 'Physics', '9702', 'test', 'v0', 'https://example.invalid', 'x', now());
insert into spec_statements (spec_source_id, record_key, level, sort_order, wording_internal, display_text)
  select id, 'TEST:0001', 'AS', 1, 'VERBATIM', 'Paraphrase' from spec_sources where inventory_key='TEST';
set local role authenticated; set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000005","role":"authenticated","aal":"aal1"}';
insert into _r select 'student cannot read spec_statements table', not exists (select 1 from spec_statements);
insert into _r select 'draft statement absent from public view', not exists (select 1 from spec_statements_public);
reset role;

-- 9. UK AQA levels: retirement is held back (supabase/proposed/) until the
--    past-papers decision, so the rows must be untouched and still visible.
set local role anon;
insert into _r select 'UK AQA levels still visible (retirement held back)', exists (select 1 from subject_levels where board='aqa');
reset role;
insert into _r select 'UK AQA levels kept (13 rows)', (select count(*) from subject_levels where board='aqa') = 13;
insert into _r select 'UK AQA past papers untouched (365)', (select count(*) from past_papers where subject_slug like '%-aqa') = 365;

-- 10. legacy quiz toggle stays in step
update quizzes set is_published = false where id = (select id from quizzes order by id limit 1);
insert into _r select 'quiz is_published=false sets status unpublished', (select status from quizzes order by id limit 1) = 'unpublished';

select case when pass then 'PASS' else 'FAIL' end || '|' || label from _r;
select 'TOTAL|' || count(*) filter (where pass) || ' passed, ' || count(*) filter (where not pass or pass is null) || ' failed' from _r;
rollback;
