with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
upd as (
  update public.flashcard_sets fs
  set description = $lit$Recall cards for Nuclear Physics, each tagged with the specification statement it covers.$lit$, updated_at = now()
  from t
  where fs.topic_id = t.id and fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$
  returning fs.id
)
insert into public.flashcard_sets (topic_id, title, description)
select t.id, $lit$Nuclear Physics — Key Terms & Definitions$lit$, $lit$Recall cards for Nuclear Physics, each tagged with the specification statement it covers.$lit$
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$All the protons and neutrons in the nucleus together.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 1
  from s
  where f.set_id = s.id and f.front = $lit$What the nucleon number counts$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What the nucleon number counts$lit$, $lit$All the protons and neutrons in the nucleus together.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 1
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The element, because it sets the number of electrons and the chemical identity.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 2
  from s
  where f.set_id = s.id and f.front = $lit$What the proton number fixes$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What the proton number fixes$lit$, $lit$The element, because it sets the number of electrons and the chemical identity.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 2
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Nuclei with the same number of protons but different numbers of neutrons.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 3
  from s
  where f.set_id = s.id and f.front = $lit$Definition of isotopes$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of isotopes$lit$, $lit$Nuclei with the same number of protons but different numbers of neutrons.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 3
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Eight, from fourteen nucleons minus six protons.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 4
  from s
  where f.set_id = s.id and f.front = $lit$Neutrons in carbon-14$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Neutrons in carbon-14$lit$, $lit$Eight, from fourteen nucleons minus six protons.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 4
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Sodium-23, since eleven protons make sodium and the nucleon total is 23.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 5
  from s
  where f.set_id = s.id and f.front = $lit$Nuclide with 11 protons and 12 neutrons$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Nuclide with 11 protons and 12 neutrons$lit$, $lit$Sodium-23, since eleven protons make sodium and the nucleon total is 23.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 5
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The electron arrangement is set by the proton number, which is the same.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 6
  from s
  where f.set_id = s.id and f.front = $lit$Why isotopes share chemical properties$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why isotopes share chemical properties$lit$, $lit$The electron arrangement is set by the proton number, which is the same.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 6
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The balance of protons and neutrons in the nucleus is different.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 7
  from s
  where f.set_id = s.id and f.front = $lit$Why isotopes differ in nuclear stability$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why isotopes differ in nuclear stability$lit$, $lit$The balance of protons and neutrons in the nucleus is different.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 7
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The nucleon number above and the proton number below the symbol.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 8
  from s
  where f.set_id = s.id and f.front = $lit$How a nuclide is written$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How a nuclide is written$lit$, $lit$The nucleon number above and the proton number below the symbol.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 8
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The abundance-weighted average of its isotopes' masses.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 9
  from s
  where f.set_id = s.id and f.front = $lit$Relative atomic mass of an element$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Relative atomic mass of an element$lit$, $lit$The abundance-weighted average of its isotopes' masses.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 9
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The proton number decides the element, and isotopes share it.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, sort_order = 10
  from s
  where f.set_id = s.id and f.front = $lit$Why the element is unchanged by isotope$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why the element is unchanged by isotope$lit$, $lit$The proton number decides the element, and isotopes share it.<br><strong>Tag:</strong> 5.3.1.1 · 9630$lit$, 10
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The charge of a particle divided by its mass, in coulombs per kilogram.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 11
  from s
  where f.set_id = s.id and f.front = $lit$Definition of specific charge$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of specific charge$lit$, $lit$The charge of a particle divided by its mass, in coulombs per kilogram.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 11
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Coulombs per kilogram.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 12
  from s
  where f.set_id = s.id and f.front = $lit$Unit of specific charge$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Unit of specific charge$lit$, $lit$Coulombs per kilogram.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 12
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 9.6 × 10^7 C/kg.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 13
  from s
  where f.set_id = s.id and f.front = $lit$Specific charge of a proton$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Specific charge of a proton$lit$, $lit$About 9.6 × 10^7 C/kg.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 13
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 4.8 × 10^7 C/kg, half the proton's value.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 14
  from s
  where f.set_id = s.id and f.front = $lit$Specific charge of an alpha particle$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Specific charge of an alpha particle$lit$, $lit$About 4.8 × 10^7 C/kg, half the proton's value.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 14
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$It has twice the charge but four times the mass.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 15
  from s
  where f.set_id = s.id and f.front = $lit$Why the alpha particle has half the proton's specific charge$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why the alpha particle has half the proton's specific charge$lit$, $lit$It has twice the charge but four times the mass.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 15
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The charge falls and the mass rises, so the ratio falls.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 16
  from s
  where f.set_id = s.id and f.front = $lit$How gaining an electron changes an ion's specific charge$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How gaining an electron changes an ion's specific charge$lit$, $lit$The charge falls and the mass rises, so the ratio falls.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 16
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The radius of curvature in a magnetic field depends on charge over mass.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 17
  from s
  where f.set_id = s.id and f.front = $lit$Why specific charge identifies particles in a field$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why specific charge identifies particles in a field$lit$, $lit$The radius of curvature in a magnetic field depends on charge over mass.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 17
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Zero, because it carries no charge.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 18
  from s
  where f.set_id = s.id and f.front = $lit$Specific charge of a neutron$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Specific charge of a neutron$lit$, $lit$Zero, because it carries no charge.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 18
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Its larger mass gives a smaller specific charge, so the radius is larger.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 19
  from s
  where f.set_id = s.id and f.front = $lit$Why a heavier ion curves less in the same field$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why a heavier ion curves less in the same field$lit$, $lit$Its larger mass gives a smaller specific charge, so the radius is larger.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 19
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Separating isotopes by the radius of their curved paths.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, sort_order = 20
  from s
  where f.set_id = s.id and f.front = $lit$What a mass spectrometer uses specific charge for$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What a mass spectrometer uses specific charge for$lit$, $lit$Separating isotopes by the radius of their curved paths.<br><strong>Tag:</strong> 5.3.1.2 · 9630$lit$, 20
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Too many nucleons, or an imbalance between protons and neutrons.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 21
  from s
  where f.set_id = s.id and f.front = $lit$What makes a nucleus unstable$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What makes a nucleus unstable$lit$, $lit$Too many nucleons, or an imbalance between protons and neutrons.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 21
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The nucleon number falls by four and the proton number by two.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 22
  from s
  where f.set_id = s.id and f.front = $lit$How alpha decay changes the nucleus$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How alpha decay changes the nucleus$lit$, $lit$The nucleon number falls by four and the proton number by two.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 22
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Polonium-218, after losing four nucleons and two protons.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 23
  from s
  where f.set_id = s.id and f.front = $lit$Product of radon-222 alpha decay$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Product of radon-222 alpha decay$lit$, $lit$Polonium-218, after losing four nucleons and two protons.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 23
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A neutron becomes a proton, so the proton number rises by one.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 24
  from s
  where f.set_id = s.id and f.front = $lit$How beta-minus decay changes the nucleus$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How beta-minus decay changes the nucleus$lit$, $lit$A neutron becomes a proton, so the proton number rises by one.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 24
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Nitrogen-14, with the same nucleon number.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 25
  from s
  where f.set_id = s.id and f.front = $lit$Product of carbon-14 beta-minus decay$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Product of carbon-14 beta-minus decay$lit$, $lit$Nitrogen-14, with the same nucleon number.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 25
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A positron and a neutrino, turning a proton into a neutron.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 26
  from s
  where f.set_id = s.id and f.front = $lit$What beta-plus decay emits$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What beta-plus decay emits$lit$, $lit$A positron and a neutrino, turning a proton into a neutron.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 26
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Nothing in the composition, only the energy state of the nucleus.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 27
  from s
  where f.set_id = s.id and f.front = $lit$What gamma emission changes$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What gamma emission changes$lit$, $lit$Nothing in the composition, only the energy state of the nucleus.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 27
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Two protons and two neutrons, identical to a helium-4 nucleus.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 28
  from s
  where f.set_id = s.id and f.front = $lit$What an alpha particle is$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What an alpha particle is$lit$, $lit$Two protons and two neutrons, identical to a helium-4 nucleus.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 28
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Beta-minus decay, which converts a neutron into a proton.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 29
  from s
  where f.set_id = s.id and f.front = $lit$Which decay suits a neutron-rich nucleus$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Which decay suits a neutron-rich nucleus$lit$, $lit$Beta-minus decay, which converts a neutron into a proton.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 29
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Beta-plus decay, or electron capture, converting a proton into a neutron.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 30
  from s
  where f.set_id = s.id and f.front = $lit$Which decay suits a proton-rich nucleus$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Which decay suits a proton-rich nucleus$lit$, $lit$Beta-plus decay, or electron capture, converting a proton into a neutron.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 30
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A quantum of electromagnetic radiation carrying energy proportional to its frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 31
  from s
  where f.set_id = s.id and f.front = $lit$Definition of a photon$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of a photon$lit$, $lit$A quantum of electromagnetic radiation carrying energy proportional to its frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 31
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Energy equals Planck's constant times the frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 32
  from s
  where f.set_id = s.id and f.front = $lit$Photon energy equation$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Photon energy equation$lit$, $lit$Energy equals Planck's constant times the frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 32
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 6.6 × 10^-19 J.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 33
  from s
  where f.set_id = s.id and f.front = $lit$Energy of a 1 × 10^15 Hz photon$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Energy of a 1 × 10^15 Hz photon$lit$, $lit$About 6.6 × 10^-19 J.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 33
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 620 nm, from 1240 eV nm divided by the energy.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 34
  from s
  where f.set_id = s.id and f.front = $lit$Wavelength of a 2.0 eV photon$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Wavelength of a 2.0 eV photon$lit$, $lit$About 620 nm, from 1240 eV nm divided by the energy.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 34
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Their frequency is far higher, and photon energy is proportional to frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 35
  from s
  where f.set_id = s.id and f.front = $lit$Why gamma photons outrank radio photons in energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why gamma photons outrank radio photons in energy$lit$, $lit$Their frequency is far higher, and photon energy is proportional to frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 35
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$It equals the energy difference between the two states.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 36
  from s
  where f.set_id = s.id and f.front = $lit$How a photon's energy relates to a nuclear transition$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How a photon's energy relates to a nuclear transition$lit$, $lit$It equals the energy difference between the two states.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 36
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Planck's constant divided by the wavelength.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 37
  from s
  where f.set_id = s.id and f.front = $lit$Photon momentum$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Photon momentum$lit$, $lit$Planck's constant divided by the wavelength.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 37
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$It exists only travelling at the speed of light and carries energy through its frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 38
  from s
  where f.set_id = s.id and f.front = $lit$Why a photon has no rest mass$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why a photon has no rest mass$lit$, $lit$It exists only travelling at the speed of light and carries energy through its frequency.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 38
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Photon energy at least equal to the ionisation energy of the atom.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 39
  from s
  where f.set_id = s.id and f.front = $lit$What ionisation by a photon requires$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What ionisation by a photon requires$lit$, $lit$Photon energy at least equal to the ionisation energy of the atom.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 39
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$In electronvolts, where one electronvolt is 1.6 × 10^-19 J.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, sort_order = 40
  from s
  where f.set_id = s.id and f.front = $lit$How photon energy is quoted in atomic physics$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How photon energy is quoted in atomic physics$lit$, $lit$In electronvolts, where one electronvolt is 1.6 × 10^-19 J.<br><strong>Tag:</strong> 5.3.1.4 · 9630$lit$, 40
from s
where not exists (select 1 from upd);

delete from public.flashcards f
using public.flashcard_sets fs, public.topics t, public.subject_levels sl, public.subjects s
where f.set_id = fs.id and fs.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$
  and f.front not in (
      $lit$What the nucleon number counts$lit$,
      $lit$What the proton number fixes$lit$,
      $lit$Definition of isotopes$lit$,
      $lit$Neutrons in carbon-14$lit$,
      $lit$Nuclide with 11 protons and 12 neutrons$lit$,
      $lit$Why isotopes share chemical properties$lit$,
      $lit$Why isotopes differ in nuclear stability$lit$,
      $lit$How a nuclide is written$lit$,
      $lit$Relative atomic mass of an element$lit$,
      $lit$Why the element is unchanged by isotope$lit$,
      $lit$Definition of specific charge$lit$,
      $lit$Unit of specific charge$lit$,
      $lit$Specific charge of a proton$lit$,
      $lit$Specific charge of an alpha particle$lit$,
      $lit$Why the alpha particle has half the proton's specific charge$lit$,
      $lit$How gaining an electron changes an ion's specific charge$lit$,
      $lit$Why specific charge identifies particles in a field$lit$,
      $lit$Specific charge of a neutron$lit$,
      $lit$Why a heavier ion curves less in the same field$lit$,
      $lit$What a mass spectrometer uses specific charge for$lit$,
      $lit$What makes a nucleus unstable$lit$,
      $lit$How alpha decay changes the nucleus$lit$,
      $lit$Product of radon-222 alpha decay$lit$,
      $lit$How beta-minus decay changes the nucleus$lit$,
      $lit$Product of carbon-14 beta-minus decay$lit$,
      $lit$What beta-plus decay emits$lit$,
      $lit$What gamma emission changes$lit$,
      $lit$What an alpha particle is$lit$,
      $lit$Which decay suits a neutron-rich nucleus$lit$,
      $lit$Which decay suits a proton-rich nucleus$lit$,
      $lit$Definition of a photon$lit$,
      $lit$Photon energy equation$lit$,
      $lit$Energy of a 1 × 10^15 Hz photon$lit$,
      $lit$Wavelength of a 2.0 eV photon$lit$,
      $lit$Why gamma photons outrank radio photons in energy$lit$,
      $lit$How a photon's energy relates to a nuclear transition$lit$,
      $lit$Photon momentum$lit$,
      $lit$Why a photon has no rest mass$lit$,
      $lit$What ionisation by a photon requires$lit$,
      $lit$How photon energy is quoted in atomic physics$lit$)
  and not exists (select 1 from public.flashcard_progress fp where fp.flashcard_id = f.id);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
upd as (
  update public.flashcard_sets fs
  set description = $lit$Recall cards for Nuclear Energy, each tagged with the specification statement it covers.$lit$, updated_at = now()
  from t
  where fs.topic_id = t.id and fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$
  returning fs.id
)
insert into public.flashcard_sets (topic_id, title, description)
select t.id, $lit$Nuclear Energy — Key Terms & Definitions$lit$, $lit$Recall cards for Nuclear Energy, each tagged with the specification statement it covers.$lit$
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The energy needed to separate a nucleus completely into its nucleons.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 1
  from s
  where f.set_id = s.id and f.front = $lit$Definition of binding energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of binding energy$lit$, $lit$The energy needed to separate a nucleus completely into its nucleons.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 1
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The difference between the mass of the separate nucleons and the mass of the nucleus.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 2
  from s
  where f.set_id = s.id and f.front = $lit$Definition of mass defect$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of mass defect$lit$, $lit$The difference between the mass of the separate nucleons and the mass of the nucleus.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 2
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The defect multiplied by the speed of light squared gives the binding energy.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 3
  from s
  where f.set_id = s.id and f.front = $lit$Relation between mass defect and energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Relation between mass defect and energy$lit$, $lit$The defect multiplied by the speed of light squared gives the binding energy.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 3
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 28 MeV, at 931.5 MeV per atomic mass unit.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 4
  from s
  where f.set_id = s.id and f.front = $lit$Energy released by a 0.03 u mass defect$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Energy released by a 0.03 u mass defect$lit$, $lit$About 28 MeV, at 931.5 MeV per atomic mass unit.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 4
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$4 MeV per nucleon, from 480 MeV divided by 120 nucleons.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 5
  from s
  where f.set_id = s.id and f.front = $lit$Binding energy per nucleon for 480 MeV over 120 nucleons$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Binding energy per nucleon for 480 MeV over 120 nucleons$lit$, $lit$4 MeV per nucleon, from 480 MeV divided by 120 nucleons.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 5
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Near iron-56, the most tightly bound arrangement.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 6
  from s
  where f.set_id = s.id and f.front = $lit$Where the binding energy per nucleon peaks$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Where the binding energy per nucleon peaks$lit$, $lit$Near iron-56, the most tightly bound arrangement.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 6
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The product is more tightly bound per nucleon, so the difference is released.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 7
  from s
  where f.set_id = s.id and f.front = $lit$Why fusing light nuclei releases energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fusing light nuclei releases energy$lit$, $lit$The product is more tightly bound per nucleon, so the difference is released.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 7
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The fragments are more tightly bound per nucleon than the parent.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 8
  from s
  where f.set_id = s.id and f.front = $lit$Why fissioning a heavy nucleus releases energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fissioning a heavy nucleus releases energy$lit$, $lit$The fragments are more tightly bound per nucleon than the parent.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 8
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Mass and energy are equivalent, so the defect becomes the energy released.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 9
  from s
  where f.set_id = s.id and f.front = $lit$Why the missing mass appears as energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why the missing mass appears as energy$lit$, $lit$Mass and energy are equivalent, so the defect becomes the energy released.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 9
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A curve rising to a peak near iron and falling for heavier nuclei.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 10
  from s
  where f.set_id = s.id and f.front = $lit$What a binding energy per nucleon graph shows$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What a binding energy per nucleon graph shows$lit$, $lit$A curve rising to a peak near iron and falling for heavier nuclei.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 10
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The mega electronvolt, about 1.6 × 10^-13 J.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 11
  from s
  where f.set_id = s.id and f.front = $lit$Unit commonly used for nuclear energies$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Unit commonly used for nuclear energies$lit$, $lit$The mega electronvolt, about 1.6 × 10^-13 J.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 11
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$More energy must be supplied to break that nucleus apart.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 12
  from s
  where f.set_id = s.id and f.front = $lit$Why a higher binding energy per nucleon means greater stability$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why a higher binding energy per nucleon means greater stability$lit$, $lit$More energy must be supplied to break that nucleus apart.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 12
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Only a single nucleon, which has nothing to be bound to.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, sort_order = 13
  from s
  where f.set_id = s.id and f.front = $lit$Whether a nucleus can have zero binding energy$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Whether a nucleus can have zero binding energy$lit$, $lit$Only a single nucleon, which has nothing to be bound to.<br><strong>Tag:</strong> 5.4.1.1 · 9630$lit$, 13
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A heavy nucleus splitting into two lighter nuclei and releasing energy and neutrons.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 14
  from s
  where f.set_id = s.id and f.front = $lit$Definition of nuclear fission$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of nuclear fission$lit$, $lit$A heavy nucleus splitting into two lighter nuclei and releasing energy and neutrons.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 14
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Neutrons from one fission trigger further fissions in nearby nuclei.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 15
  from s
  where f.set_id = s.id and f.front = $lit$What a chain reaction is$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What a chain reaction is$lit$, $lit$Neutrons from one fission trigger further fissions in nearby nuclei.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 15
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$To slow neutrons so they are more likely to be captured by uranium-235.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 16
  from s
  where f.set_id = s.id and f.front = $lit$Purpose of a moderator$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Purpose of a moderator$lit$, $lit$To slow neutrons so they are more likely to be captured by uranium-235.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 16
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 3.2 × 10^-11 J, from 200 MeV.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 17
  from s
  where f.set_id = s.id and f.front = $lit$Energy of one uranium-235 fission in joules$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Energy of one uranium-235 fission in joules$lit$, $lit$About 3.2 × 10^-11 J, from 200 MeV.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 17
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 3.1 × 10^16, from 10^6 W divided by 3.2 × 10^-11 J.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 18
  from s
  where f.set_id = s.id and f.front = $lit$Fissions per second for 1 MW at 3.2 × 10^-11 J each$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Fissions per second for 1 MW at 3.2 × 10^-11 J each$lit$, $lit$About 3.1 × 10^16, from 10^6 W divided by 3.2 × 10^-11 J.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 18
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$To absorb neutrons and so hold the reaction rate steady.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 19
  from s
  where f.set_id = s.id and f.front = $lit$Purpose of control rods$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Purpose of control rods$lit$, $lit$To absorb neutrons and so hold the reaction rate steady.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 19
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Natural uranium is mostly uranium-238, which cannot sustain the chain reaction.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 20
  from s
  where f.set_id = s.id and f.front = $lit$Why reactor fuel is enriched$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why reactor fuel is enriched$lit$, $lit$Natural uranium is mostly uranium-238, which cannot sustain the chain reaction.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 20
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 200 MeV, or 3.2 × 10^-11 J.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 21
  from s
  where f.set_id = s.id and f.front = $lit$Energy released per uranium-235 fission$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Energy released per uranium-235 fission$lit$, $lit$About 200 MeV, or 3.2 × 10^-11 J.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 21
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The smallest mass that can sustain a chain reaction without losing too many neutrons.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 22
  from s
  where f.set_id = s.id and f.front = $lit$What critical mass means$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What critical mass means$lit$, $lit$The smallest mass that can sustain a chain reaction without losing too many neutrons.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 22
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The fragments are neutron-rich, so they shed neutrons as they settle.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 23
  from s
  where f.set_id = s.id and f.front = $lit$Why fission releases neutrons$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fission releases neutrons$lit$, $lit$The fragments are neutron-rich, so they shed neutrons as they settle.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 23
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The moderator slows neutrons while the control rod absorbs them.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 24
  from s
  where f.set_id = s.id and f.front = $lit$Why the moderator is not the control rod$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why the moderator is not the control rod$lit$, $lit$The moderator slows neutrons while the control rod absorbs them.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 24
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 6.3 × 10^16, from 2 × 10^6 W divided by 3.2 × 10^-11 J.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 25
  from s
  where f.set_id = s.id and f.front = $lit$Fissions per second for 2 MW at 3.2 × 10^-11 J each$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Fissions per second for 2 MW at 3.2 × 10^-11 J each$lit$, $lit$About 6.3 × 10^16, from 2 × 10^6 W divided by 3.2 × 10^-11 J.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 25
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Too few neutrons are absorbed and the reaction rate rises dangerously.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, sort_order = 26
  from s
  where f.set_id = s.id and f.front = $lit$What happens if the control rods are withdrawn too far$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What happens if the control rods are withdrawn too far$lit$, $lit$Too few neutrons are absorbed and the reaction rate rises dangerously.<br><strong>Tag:</strong> 5.4.1.2 · 9630$lit$, 26
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Two light nuclei joining to form a heavier one and releasing energy.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 27
  from s
  where f.set_id = s.id and f.front = $lit$Definition of nuclear fusion$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of nuclear fusion$lit$, $lit$Two light nuclei joining to form a heavier one and releasing energy.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 27
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The nuclei need enough kinetic energy to overcome their electrostatic repulsion.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 28
  from s
  where f.set_id = s.id and f.front = $lit$Why fusion needs very high temperatures$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fusion needs very high temperatures$lit$, $lit$The nuclei need enough kinetic energy to overcome their electrostatic repulsion.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 28
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 2.8 × 10^-12 J, from 17.6 MeV.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 29
  from s
  where f.set_id = s.id and f.front = $lit$Energy of the deuterium-tritium reaction in joules$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Energy of the deuterium-tritium reaction in joules$lit$, $lit$About 2.8 × 10^-12 J, from 17.6 MeV.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 29
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Deuterium and tritium.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 30
  from s
  where f.set_id = s.id and f.front = $lit$Fuels in the most accessible fusion reaction$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Fuels in the most accessible fusion reaction$lit$, $lit$Deuterium and tritium.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 30
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Abundant fuel and short-lived waste compared with fission.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 31
  from s
  where f.set_id = s.id and f.front = $lit$Main advantages of fusion as an energy source$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Main advantages of fusion as an energy source$lit$, $lit$Abundant fuel and short-lived waste compared with fission.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 31
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The plasma must be held hot and dense long enough for enough reactions.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 32
  from s
  where f.set_id = s.id and f.front = $lit$Why fusion is hard to sustain$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fusion is hard to sustain$lit$, $lit$The plasma must be held hot and dense long enough for enough reactions.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 32
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Gravity confines the plasma and quantum tunnelling lets some nuclei fuse.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 33
  from s
  where f.set_id = s.id and f.front = $lit$How the Sun fuses hydrogen at lower temperatures$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How the Sun fuses hydrogen at lower temperatures$lit$, $lit$Gravity confines the plasma and quantum tunnelling lets some nuclei fuse.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 33
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 3.5 MeV per nucleon.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 34
  from s
  where f.set_id = s.id and f.front = $lit$Energy released per nucleon in a 17.6 MeV five-nucleon reaction$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Energy released per nucleon in a 17.6 MeV five-nucleon reaction$lit$, $lit$About 3.5 MeV per nucleon.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 34
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Its products are light nuclei whose activity dies away quickly.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 35
  from s
  where f.set_id = s.id and f.front = $lit$Why fusion produces less long-lived waste$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fusion produces less long-lived waste$lit$, $lit$Its products are light nuclei whose activity dies away quickly.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 35
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Both carry positive charge, so the electrostatic force pushes them apart.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 36
  from s
  where f.set_id = s.id and f.front = $lit$Why the nuclei repel before they fuse$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why the nuclei repel before they fuse$lit$, $lit$Both carry positive charge, so the electrostatic force pushes them apart.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 36
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Fusion releases several times more energy per kilogram.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 37
  from s
  where f.set_id = s.id and f.front = $lit$How fusion compares with fission per kilogram of fuel$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How fusion compares with fission per kilogram of fuel$lit$, $lit$Fusion releases several times more energy per kilogram.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 37
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$It confines hot plasma with magnetic fields to allow fusion.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 38
  from s
  where f.set_id = s.id and f.front = $lit$What a tokamak does$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What a tokamak does$lit$, $lit$It confines hot plasma with magnetic fields to allow fusion.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 38
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A gas so hot that its electrons have been stripped from the nuclei.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 39
  from s
  where f.set_id = s.id and f.front = $lit$What plasma is$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What plasma is$lit$, $lit$A gas so hot that its electrons have been stripped from the nuclei.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 39
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Reactions are rare, so many nuclei must meet often and fast.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, sort_order = 40
  from s
  where f.set_id = s.id and f.front = $lit$Why fusion needs both high temperature and high density$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why fusion needs both high temperature and high density$lit$, $lit$Reactions are rare, so many nuclei must meet often and fast.<br><strong>Tag:</strong> 5.4.1.3 · 9630$lit$, 40
from s
where not exists (select 1 from upd);

delete from public.flashcards f
using public.flashcard_sets fs, public.topics t, public.subject_levels sl, public.subjects s
where f.set_id = fs.id and fs.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and fs.title = $lit$Nuclear Energy — Key Terms & Definitions$lit$
  and f.front not in (
      $lit$Definition of binding energy$lit$,
      $lit$Definition of mass defect$lit$,
      $lit$Relation between mass defect and energy$lit$,
      $lit$Energy released by a 0.03 u mass defect$lit$,
      $lit$Binding energy per nucleon for 480 MeV over 120 nucleons$lit$,
      $lit$Where the binding energy per nucleon peaks$lit$,
      $lit$Why fusing light nuclei releases energy$lit$,
      $lit$Why fissioning a heavy nucleus releases energy$lit$,
      $lit$Why the missing mass appears as energy$lit$,
      $lit$What a binding energy per nucleon graph shows$lit$,
      $lit$Unit commonly used for nuclear energies$lit$,
      $lit$Why a higher binding energy per nucleon means greater stability$lit$,
      $lit$Whether a nucleus can have zero binding energy$lit$,
      $lit$Definition of nuclear fission$lit$,
      $lit$What a chain reaction is$lit$,
      $lit$Purpose of a moderator$lit$,
      $lit$Energy of one uranium-235 fission in joules$lit$,
      $lit$Fissions per second for 1 MW at 3.2 × 10^-11 J each$lit$,
      $lit$Purpose of control rods$lit$,
      $lit$Why reactor fuel is enriched$lit$,
      $lit$Energy released per uranium-235 fission$lit$,
      $lit$What critical mass means$lit$,
      $lit$Why fission releases neutrons$lit$,
      $lit$Why the moderator is not the control rod$lit$,
      $lit$Fissions per second for 2 MW at 3.2 × 10^-11 J each$lit$,
      $lit$What happens if the control rods are withdrawn too far$lit$,
      $lit$Definition of nuclear fusion$lit$,
      $lit$Why fusion needs very high temperatures$lit$,
      $lit$Energy of the deuterium-tritium reaction in joules$lit$,
      $lit$Fuels in the most accessible fusion reaction$lit$,
      $lit$Main advantages of fusion as an energy source$lit$,
      $lit$Why fusion is hard to sustain$lit$,
      $lit$How the Sun fuses hydrogen at lower temperatures$lit$,
      $lit$Energy released per nucleon in a 17.6 MeV five-nucleon reaction$lit$,
      $lit$Why fusion produces less long-lived waste$lit$,
      $lit$Why the nuclei repel before they fuse$lit$,
      $lit$How fusion compares with fission per kilogram of fuel$lit$,
      $lit$What a tokamak does$lit$,
      $lit$What plasma is$lit$,
      $lit$Why fusion needs both high temperature and high density$lit$)
  and not exists (select 1 from public.flashcard_progress fp where fp.flashcard_id = f.id);
