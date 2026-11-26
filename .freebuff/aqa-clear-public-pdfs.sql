-- The repo links board papers, never re-exposes their file paths. The AQA
-- series pages stay in source_url; only the direct PDF columns written by the
-- link pass are cleared. These were all null before that pass.
update public.past_papers
set paper_url = null,
    mark_scheme_url = null
where source_url ilike '%oxfordaqa.com%'
  and (
    paper_url like 'https://www.oxfordaqa.com/wp-content/uploads/2026/10/%'
    or mark_scheme_url like 'https://www.oxfordaqa.com/wp-content/uploads/2026/10/%'
  );
