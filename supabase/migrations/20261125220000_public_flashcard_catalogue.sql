-- The flashcard catalogue is public (2026-11-25).
--
-- /flashcards became an indexable page: the deck list renders for a signed-out
-- reader, because a page Google is handed has to be a page a visitor can open.
-- The base tables stay authenticated-only on purpose — a deck's cards are the
-- study material, and `flashcard_progress` is one student's schedule — so a
-- guest read `[]` and the page shipped its "No flashcard sets available" state
-- to anyone who arrived from search.
--
-- What a guest needs is the catalogue: which decks exist, for which topic, and
-- how many cards each holds. That is the same class of metadata the topic pages
-- already publish (topic names, question counts), and it contains no card text.
--
-- The view deliberately runs with its owner's rights (a view's default): the
-- base tables keep their RLS, no card row becomes reachable through it, and the
-- only new read an anonymous request gains is these columns.
create or replace view public.flashcard_catalogue as
select
  s.id,
  s.topic_id,
  s.title,
  s.description,
  s.created_at,
  s.updated_at,
  t.name as topic_name,
  (select count(*) from public.flashcards f where f.set_id = s.id) as card_count
from public.flashcard_sets s
left join public.topics t on t.id = s.topic_id;

comment on view public.flashcard_catalogue is
  'Deck titles and card counts for the public /flashcards catalogue. Contains no card text.';

-- Same pattern as the other public surfaces: revoke first, then grant by name.
revoke all on public.flashcard_catalogue from public;
grant select on public.flashcard_catalogue to anon, authenticated;
