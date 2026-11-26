with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
upd as (
  update public.flashcard_sets fs
  set description = $lit$Recall cards for Motion in a Circle, each tagged with the specification statement it covers.$lit$, updated_at = now()
  from t
  where fs.topic_id = t.id and fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$
  returning fs.id
)
insert into public.flashcard_sets (topic_id, title, description)
select t.id, $lit$Motion in a Circle — Key Terms & Definitions$lit$, $lit$Recall cards for Motion in a Circle, each tagged with the specification statement it covers.$lit$
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The rate at which the angle turned through changes, in radians per second.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 1
  from s
  where f.set_id = s.id and f.front = $lit$Definition of angular speed$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of angular speed$lit$, $lit$The rate at which the angle turned through changes, in radians per second.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 1
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Angular speed equals two pi divided by the period.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 2
  from s
  where f.set_id = s.id and f.front = $lit$Relation between angular speed and period$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Relation between angular speed and period$lit$, $lit$Angular speed equals two pi divided by the period.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 2
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Linear speed equals radius times angular speed.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 3
  from s
  where f.set_id = s.id and f.front = $lit$Relation between linear and angular speed$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Relation between linear and angular speed$lit$, $lit$Linear speed equals radius times angular speed.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 3
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Speed squared divided by the radius, directed towards the centre.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 4
  from s
  where f.set_id = s.id and f.front = $lit$Centripetal acceleration$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Centripetal acceleration$lit$, $lit$Speed squared divided by the radius, directed towards the centre.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 4
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Mass times speed squared divided by the radius, towards the centre.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 5
  from s
  where f.set_id = s.id and f.front = $lit$Centripetal force$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Centripetal force$lit$, $lit$Mass times speed squared divided by the radius, towards the centre.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 5
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$2 m/s, from radius times angular speed.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 6
  from s
  where f.set_id = s.id and f.front = $lit$Linear speed at 4 rad/s on a 0.5 m radius$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Linear speed at 4 rad/s on a 0.5 m radius$lit$, $lit$2 m/s, from radius times angular speed.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 6
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$18 m/s squared, from 36 divided by 2.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 7
  from s
  where f.set_id = s.id and f.front = $lit$Centripetal acceleration at 6 m/s on a 2 m radius$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Centripetal acceleration at 6 m/s on a 2 m radius$lit$, $lit$18 m/s squared, from 36 divided by 2.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 7
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$64 N, from 2 times 16 divided by 0.5.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 8
  from s
  where f.set_id = s.id and f.front = $lit$Force on 2 kg at 4 m/s on a 0.5 m radius$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Force on 2 kg at 4 m/s on a 0.5 m radius$lit$, $lit$64 N, from 2 times 16 divided by 0.5.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 8
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$6400 N towards the centre of the bend.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 9
  from s
  where f.set_id = s.id and f.front = $lit$Friction needed by an 800 kg car at 20 m/s on a 50 m bend$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Friction needed by an 800 kg car at 20 m/s on a 50 m bend$lit$, $lit$6400 N towards the centre of the bend.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 9
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Its velocity keeps changing direction, and velocity is a vector.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 10
  from s
  where f.set_id = s.id and f.front = $lit$Why a body accelerates at constant speed in a circle$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why a body accelerates at constant speed in a circle$lit$, $lit$Its velocity keeps changing direction, and velocity is a vector.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 10
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The body slides outward along a larger radius.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 11
  from s
  where f.set_id = s.id and f.front = $lit$What happens if friction is less than the centripetal force needed$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What happens if friction is less than the centripetal force needed$lit$, $lit$The body slides outward along a larger radius.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 11
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Towards the centre of the circular path, at every instant.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 12
  from s
  where f.set_id = s.id and f.front = $lit$Direction of the centripetal force$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Direction of the centripetal force$lit$, $lit$Towards the centre of the circular path, at every instant.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 12
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 1.05 s, from two pi divided by the angular speed.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 13
  from s
  where f.set_id = s.id and f.front = $lit$Period from an angular speed of 6 rad/s$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Period from an angular speed of 6 rad/s$lit$, $lit$About 1.05 s, from two pi divided by the angular speed.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 13
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The force is G times the product of the masses divided by the square of their separation.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 14
  from s
  where f.set_id = s.id and f.front = $lit$Newton's law of gravitation$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Newton's law of gravitation$lit$, $lit$The force is G times the product of the masses divided by the square of their separation.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 14
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$G times the mass divided by r squared.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 15
  from s
  where f.set_id = s.id and f.front = $lit$Gravitational field strength at distance r$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Gravitational field strength at distance r$lit$, $lit$G times the mass divided by r squared.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 15
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 9.8 N/kg, from G times 6 × 10^24 divided by the square of 6.4 × 10^6.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 16
  from s
  where f.set_id = s.id and f.front = $lit$g at the Earth's surface$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$g at the Earth's surface$lit$, $lit$About 9.8 N/kg, from G times 6 × 10^24 divided by the square of 6.4 × 10^6.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 16
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 1.7 × 10^-5 N.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 17
  from s
  where f.set_id = s.id and f.front = $lit$Force between two 1000 kg masses 2 m apart$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Force between two 1000 kg masses 2 m apart$lit$, $lit$About 1.7 × 10^-5 N.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 17
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$It is one quarter as large, since field strength falls with the square of distance.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 18
  from s
  where f.set_id = s.id and f.front = $lit$How g at twice Earth's radius compares with the surface$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How g at twice Earth's radius compares with the surface$lit$, $lit$It is one quarter as large, since field strength falls with the square of distance.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 18
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The same field is spread over a sphere whose area grows with the square of the radius.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 19
  from s
  where f.set_id = s.id and f.front = $lit$Why gravitational field strength follows an inverse-square law$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why gravitational field strength follows an inverse-square law$lit$, $lit$The same field is spread over a sphere whose area grows with the square of the radius.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 19
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$It falls continuously, but its sideways speed carries it past the surface.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 20
  from s
  where f.set_id = s.id and f.front = $lit$Why an orbiting satellite does not fall to Earth$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why an orbiting satellite does not fall to Earth$lit$, $lit$It falls continuously, but its sideways speed carries it past the surface.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 20
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Astronaut and spacecraft fall together, so nothing presses on the astronaut.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 21
  from s
  where f.set_id = s.id and f.front = $lit$What weightlessness in orbit really means$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What weightlessness in orbit really means$lit$, $lit$Astronaut and spacecraft fall together, so nothing presses on the astronaut.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 21
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$6.67 × 10^-11 newton metre squared per kilogram squared.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 22
  from s
  where f.set_id = s.id and f.front = $lit$Value of the gravitational constant$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Value of the gravitational constant$lit$, $lit$6.67 × 10^-11 newton metre squared per kilogram squared.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 22
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The newton per kilogram, which is the same as metres per second squared.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 23
  from s
  where f.set_id = s.id and f.front = $lit$Unit of gravitational field strength$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Unit of gravitational field strength$lit$, $lit$The newton per kilogram, which is the same as metres per second squared.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 23
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Towards the mass creating the field.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 24
  from s
  where f.set_id = s.id and f.front = $lit$Direction of gravitational field lines$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Direction of gravitational field lines$lit$, $lit$Towards the mass creating the field.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 24
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The Earth's rotation and its equatorial bulge both reduce the effective field there.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 25
  from s
  where f.set_id = s.id and f.front = $lit$Why g is slightly smaller at the equator$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why g is slightly smaller at the equator$lit$, $lit$The Earth's rotation and its equatorial bulge both reduce the effective field there.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 25
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Parallel, equally spaced field lines, as over a small region near the surface.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, sort_order = 26
  from s
  where f.set_id = s.id and f.front = $lit$What a uniform gravitational field looks like$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What a uniform gravitational field looks like$lit$, $lit$Parallel, equally spaced field lines, as over a small region near the surface.<br><strong>Tag:</strong> 5.1.1.2 · 9630$lit$, 26
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The gravitational force supplies exactly the centripetal force needed.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 27
  from s
  where f.set_id = s.id and f.front = $lit$Condition for a circular orbit$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Condition for a circular orbit$lit$, $lit$The gravitational force supplies exactly the centripetal force needed.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 27
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The square root of G M divided by r.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 28
  from s
  where f.set_id = s.id and f.front = $lit$Orbital speed in terms of G M and r$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Orbital speed in terms of G M and r$lit$, $lit$The square root of G M divided by r.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 28
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 7.7 km/s, from the square root of G M over the radius.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 29
  from s
  where f.set_id = s.id and f.front = $lit$Orbital speed at 6.8 × 10^6 m from Earth's centre$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Orbital speed at 6.8 × 10^6 m from Earth's centre$lit$, $lit$About 7.7 km/s, from the square root of G M over the radius.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 29
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 93 minutes, from the circumference divided by the orbital speed.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 30
  from s
  where f.set_id = s.id and f.front = $lit$Period of a low Earth orbit at 7.7 km/s$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Period of a low Earth orbit at 7.7 km/s$lit$, $lit$About 93 minutes, from the circumference divided by the orbital speed.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 30
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$24 hours, matching the Earth's rotation.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 31
  from s
  where f.set_id = s.id and f.front = $lit$Period of a geostationary satellite$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Period of a geostationary satellite$lit$, $lit$24 hours, matching the Earth's rotation.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 31
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$About 4.2 × 10^7 m from the Earth's centre.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 32
  from s
  where f.set_id = s.id and f.front = $lit$Radius of a geostationary orbit$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Radius of a geostationary orbit$lit$, $lit$About 4.2 × 10^7 m from the Earth's centre.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 32
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Otherwise it would drift north and south through the day.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 33
  from s
  where f.set_id = s.id and f.front = $lit$Why a geostationary satellite must orbit over the equator$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why a geostationary satellite must orbit over the equator$lit$, $lit$Otherwise it would drift north and south through the day.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 33
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The speed decreases, so higher orbits are slower.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 34
  from s
  where f.set_id = s.id and f.front = $lit$Effect of a larger orbital radius on orbital speed$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Effect of a larger orbital radius on orbital speed$lit$, $lit$The speed decreases, so higher orbits are slower.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 34
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The square of the period is proportional to the cube of the orbital radius.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 35
  from s
  where f.set_id = s.id and f.front = $lit$Kepler's third law$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Kepler's third law$lit$, $lit$The square of the period is proportional to the cube of the orbital radius.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 35
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Gravity alone provides the centripetal force once the speed is right.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 36
  from s
  where f.set_id = s.id and f.front = $lit$Why an orbit needs no engine$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why an orbit needs no engine$lit$, $lit$Gravity alone provides the centripetal force once the speed is right.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 36
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Divide the circumference, two pi r, by the orbital speed.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 37
  from s
  where f.set_id = s.id and f.front = $lit$How to find the period from the orbital radius and speed$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$How to find the period from the orbital radius and speed$lit$, $lit$Divide the circumference, two pi r, by the orbital speed.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 37
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The gravitational force exceeds what the orbit needs, so the path curves inward.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 38
  from s
  where f.set_id = s.id and f.front = $lit$What happens to a satellite whose speed drops below the orbital value$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What happens to a satellite whose speed drops below the orbital value$lit$, $lit$The gravitational force exceeds what the orbit needs, so the path curves inward.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 38
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The period rises as the three-halves power of the radius.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 39
  from s
  where f.set_id = s.id and f.front = $lit$Why distant orbits take disproportionately longer$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why distant orbits take disproportionately longer$lit$, $lit$The period rises as the three-halves power of the radius.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 39
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The minimum launch speed that lets a body leave the field without falling back.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, sort_order = 40
  from s
  where f.set_id = s.id and f.front = $lit$What escape velocity means$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$What escape velocity means$lit$, $lit$The minimum launch speed that lets a body leave the field without falling back.<br><strong>Tag:</strong> 5.1.1.3 · 9630$lit$, 40
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$When an object moves in a vertical circle, the forces and the speed are not constant in the same way as in a horizontal circle.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 41
  from s
  where f.set_id = s.id and f.front = $lit$Are the forces and the speed constant in a vertical circle?$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Are the forces and the speed constant in a vertical circle?$lit$, $lit$When an object moves in a vertical circle, the forces and the speed are not constant in the same way as in a horizontal circle.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 41
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$In a vertical circle, gravity has a component along the radius.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 42
  from s
  where f.set_id = s.id and f.front = $lit$Direction of gravity in a vertical circle$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Direction of gravity in a vertical circle$lit$, $lit$In a vertical circle, gravity has a component along the radius.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 42
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Gravity has a component along the radial direction at different points, so the speed usually changes unless energy is supplied.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 43
  from s
  where f.set_id = s.id and f.front = $lit$Why the speed changes in a vertical circle$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Why the speed changes in a vertical circle$lit$, $lit$Gravity has a component along the radial direction at different points, so the speed usually changes unless energy is supplied.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 43
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$At the top, the weight and the tension or normal reaction can both act towards the centre.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 44
  from s
  where f.set_id = s.id and f.front = $lit$Forces at the top of a vertical circle$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Forces at the top of a vertical circle$lit$, $lit$At the top, the weight and the tension or normal reaction can both act towards the centre.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 44
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The minimum speed at the top is when the centripetal force is just enough to keep the object on the circle.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 45
  from s
  where f.set_id = s.id and f.front = $lit$Condition for the minimum speed at the top$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Condition for the minimum speed at the top$lit$, $lit$The minimum speed at the top is when the centripetal force is just enough to keep the object on the circle.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 45
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$Problems often use both Newton's second law and energy conservation.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 46
  from s
  where f.set_id = s.id and f.front = $lit$Two principles a vertical-circle problem combines$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Two principles a vertical-circle problem combines$lit$, $lit$Problems often use both Newton's second law and energy conservation.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 46
from s
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-1-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$A "loop the loop" problem is a classic example of motion in a vertical circle.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, sort_order = 47
  from s
  where f.set_id = s.id and f.front = $lit$Classic example of motion in a vertical circle$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Classic example of motion in a vertical circle$lit$, $lit$A "loop the loop" problem is a classic example of motion in a vertical circle.<br><strong>Tag:</strong> 5.1.1.1 · 9630$lit$, 47
from s
where not exists (select 1 from upd);

delete from public.flashcards f
using public.flashcard_sets fs, public.topics t, public.subject_levels sl, public.subjects s
where f.set_id = fs.id and fs.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and fs.title = $lit$Motion in a Circle — Key Terms & Definitions$lit$
  and f.front not in (
      $lit$Definition of angular speed$lit$,
      $lit$Relation between angular speed and period$lit$,
      $lit$Relation between linear and angular speed$lit$,
      $lit$Centripetal acceleration$lit$,
      $lit$Centripetal force$lit$,
      $lit$Linear speed at 4 rad/s on a 0.5 m radius$lit$,
      $lit$Centripetal acceleration at 6 m/s on a 2 m radius$lit$,
      $lit$Force on 2 kg at 4 m/s on a 0.5 m radius$lit$,
      $lit$Friction needed by an 800 kg car at 20 m/s on a 50 m bend$lit$,
      $lit$Why a body accelerates at constant speed in a circle$lit$,
      $lit$What happens if friction is less than the centripetal force needed$lit$,
      $lit$Direction of the centripetal force$lit$,
      $lit$Period from an angular speed of 6 rad/s$lit$,
      $lit$Newton's law of gravitation$lit$,
      $lit$Gravitational field strength at distance r$lit$,
      $lit$g at the Earth's surface$lit$,
      $lit$Force between two 1000 kg masses 2 m apart$lit$,
      $lit$How g at twice Earth's radius compares with the surface$lit$,
      $lit$Why gravitational field strength follows an inverse-square law$lit$,
      $lit$Why an orbiting satellite does not fall to Earth$lit$,
      $lit$What weightlessness in orbit really means$lit$,
      $lit$Value of the gravitational constant$lit$,
      $lit$Unit of gravitational field strength$lit$,
      $lit$Direction of gravitational field lines$lit$,
      $lit$Why g is slightly smaller at the equator$lit$,
      $lit$What a uniform gravitational field looks like$lit$,
      $lit$Condition for a circular orbit$lit$,
      $lit$Orbital speed in terms of G M and r$lit$,
      $lit$Orbital speed at 6.8 × 10^6 m from Earth's centre$lit$,
      $lit$Period of a low Earth orbit at 7.7 km/s$lit$,
      $lit$Period of a geostationary satellite$lit$,
      $lit$Radius of a geostationary orbit$lit$,
      $lit$Why a geostationary satellite must orbit over the equator$lit$,
      $lit$Effect of a larger orbital radius on orbital speed$lit$,
      $lit$Kepler's third law$lit$,
      $lit$Why an orbit needs no engine$lit$,
      $lit$How to find the period from the orbital radius and speed$lit$,
      $lit$What happens to a satellite whose speed drops below the orbital value$lit$,
      $lit$Why distant orbits take disproportionately longer$lit$,
      $lit$What escape velocity means$lit$,
      $lit$Are the forces and the speed constant in a vertical circle?$lit$,
      $lit$Direction of gravity in a vertical circle$lit$,
      $lit$Why the speed changes in a vertical circle$lit$,
      $lit$Forces at the top of a vertical circle$lit$,
      $lit$Condition for the minimum speed at the top$lit$,
      $lit$Two principles a vertical-circle problem combines$lit$,
      $lit$Classic example of motion in a vertical circle$lit$)
  and not exists (select 1 from public.flashcard_progress fp where fp.flashcard_id = f.id);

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

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = $lit$Nuclear Physics — Key Terms & Definitions$lit$),
upd as (
  update public.flashcards f
  set "back" = $lit$The activity of a radioactive sample is the number of decays per unit time.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 41
  from s
  where f.set_id = s.id and f.front = $lit$Definition of activity$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of activity$lit$, $lit$The activity of a radioactive sample is the number of decays per unit time.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 41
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
  set "back" = $lit$The activity is proportional to the number of undecayed nuclei present.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 42
  from s
  where f.set_id = s.id and f.front = $lit$Activity and the number of undecayed nuclei$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Activity and the number of undecayed nuclei$lit$, $lit$The activity is proportional to the number of undecayed nuclei present.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 42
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
  set "back" = $lit$The half-life is the time for the activity, or the number of undecayed nuclei, to fall to half its previous value.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 43
  from s
  where f.set_id = s.id and f.front = $lit$Definition of half-life$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Definition of half-life$lit$, $lit$The half-life is the time for the activity, or the number of undecayed nuclei, to fall to half its previous value.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 43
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
  set "back" = $lit$The decay constant λ is related to the half-life T_1/2 by T_1/2 = ln 2 / λ.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 44
  from s
  where f.set_id = s.id and f.front = $lit$Relation between the decay constant and the half-life$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Relation between the decay constant and the half-life$lit$, $lit$The decay constant λ is related to the half-life T_1/2 by T_1/2 = ln 2 / λ.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 44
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
  set "back" = $lit$For a radioactive sample, the decay is exponential, and the half-life is constant.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 45
  from s
  where f.set_id = s.id and f.front = $lit$Shape of the decay curve$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Shape of the decay curve$lit$, $lit$For a radioactive sample, the decay is exponential, and the half-life is constant.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 45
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
  set "back" = $lit$After one half-life, half the nuclei remain; after two half-lives, a quarter remain, and so on.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 46
  from s
  where f.set_id = s.id and f.front = $lit$Nuclei remaining after two half-lives$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Nuclei remaining after two half-lives$lit$, $lit$After one half-life, half the nuclei remain; after two half-lives, a quarter remain, and so on.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 46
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
  set "back" = $lit$The decay is exponential: N = N0 e^{-λ t}.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 47
  from s
  where f.set_id = s.id and f.front = $lit$Number of undecayed nuclei after time t$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Number of undecayed nuclei after time t$lit$, $lit$The decay is exponential: N = N0 e^{-λ t}.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 47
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
  set "back" = $lit$Half-life is constant for a given isotope.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, sort_order = 48
  from s
  where f.set_id = s.id and f.front = $lit$Whether half-life depends on the amount of sample$lit$
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, $lit$Whether half-life depends on the amount of sample$lit$, $lit$Half-life is constant for a given isotope.<br><strong>Tag:</strong> 5.3.1.3 · 9630$lit$, 48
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
      $lit$How photon energy is quoted in atomic physics$lit$,
      $lit$Definition of activity$lit$,
      $lit$Activity and the number of undecayed nuclei$lit$,
      $lit$Definition of half-life$lit$,
      $lit$Relation between the decay constant and the half-life$lit$,
      $lit$Shape of the decay curve$lit$,
      $lit$Nuclei remaining after two half-lives$lit$,
      $lit$Number of undecayed nuclei after time t$lit$,
      $lit$Whether half-life depends on the amount of sample$lit$)
  and not exists (select 1 from public.flashcard_progress fp where fp.flashcard_id = f.id);
