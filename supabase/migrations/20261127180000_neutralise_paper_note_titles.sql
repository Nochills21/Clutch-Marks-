-- Notes whose title named one paper while the specification spreads their topic
-- over several: 152 paper notes across 43 topics ("IGCSE Biology (Cambridge)
-- Paper 4: Inheritance", whose topic is on Papers 1-4). The title and the
-- note's leading <h2>, which repeated it verbatim, lose the paper segment; the
-- rest of the body is untouched, so what the note teaches is unchanged. A note
-- whose topic maps to exactly one paper keeps its paper in the title.
--
-- Written to be idempotent: the live table no longer matches, so a re-run is a
-- no-op, and a restore that replays this before the content pass still works.

begin;

with target as (
  select m.id,
         m.title,
         m.content,
         btrim(
           regexp_replace(
             regexp_replace(m.title, '\s*[—–-]?\s*[Pp]aper\s+[0-9]+\s*[:\-–—]\s*', ': ', 'i'),
             '\s*:\s*:\s*', ': ', 'g'
           )
         ) as neutral
    from public.study_materials m
    join public.topics t on t.id = m.topic_id
   where m.paper_id is not null
     and m.title ~* 'paper [0-9]'
     and (select count(distinct sp.id)
            from public.syllabus_statements ss
            join public.paper_statements ps on ps.statement_id = ss.id
            join public.spec_papers sp on sp.id = ps.paper_id
           where ss.topic_id = m.topic_id) > 1
)
update public.study_materials m
   set title = target.neutral,
       content = replace(target.content,
                         '<h2>' || target.title || '</h2>',
                         '<h2>' || target.neutral || '</h2>')
  from target
 where m.id = target.id
   and target.neutral <> target.title;

commit;
