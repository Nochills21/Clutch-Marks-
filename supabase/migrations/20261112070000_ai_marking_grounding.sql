-- AI marking must record whether it actually read the paper's published mark
-- scheme. Before this, a marking that fell back to the model's own memory was
-- indistinguishable from one grounded in the board's scheme.
--
-- `grounding_status` is 'grounded' (scheme read), 'ungrounded' (no scheme on
-- file; marking proceeded with a warning) or 'not_applicable' (English band
-- marking, whose descriptors live in the prompt). A linked scheme that cannot
-- be read is refused with 422 and writes neither table.

alter table public.ai_correction
  add column if not exists mark_scheme_loaded boolean not null default false,
  add column if not exists mark_scheme_chars integer,
  add column if not exists mark_scheme_path text,
  add column if not exists grounding_status text not null default 'unknown';

alter table public.ai_audit_log
  add column if not exists mark_scheme_loaded boolean not null default false,
  add column if not exists mark_scheme_chars integer,
  add column if not exists mark_scheme_path text,
  add column if not exists grounding_status text not null default 'unknown';
