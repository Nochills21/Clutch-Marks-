// Upsert the OxfordAQA IAL 9630 Physics notes from .freebuff-tmp/ial-physics-notes/*.html
// into public.study_materials (material_type = 'notes'), keyed on topic slug, one note per topic.
//
//   node .freebuff/seed-oxfordaqa-ial-physics-notes.cjs            # dry run: SQL to stdout, no writes
//   node .freebuff/seed-oxfordaqa-ial-physics-notes.cjs --apply    # POST /database/query
//
// Uses the Management API (sbp_ token from .freebuff/get-keys.cjs) — not the
// retired legacy keys. Title is read from the <!-- title: ... --> comment on
// line 1 of each HTML file; the rest of the file is the note body.
const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');

const ROOT = path.resolve(__dirname, '..');
const NOTES_DIR = path.join(ROOT, '.freebuff-tmp', 'ial-physics-notes');

const MGMT = (fs.readFileSync(path.join(ROOT, '.freebuff', 'get-keys.cjs'), 'utf8').match(/sbp_[a-f0-9]+/) || [])[0];
const REF = (fs.readFileSync(path.join(ROOT, '.env'), 'utf8').match(/VITE_SUPABASE_PROJECT_ID\s*=\s*\"?([a-z0-9-]+)\"?/) || [])[1];
if (!MGMT || !REF) { console.error('missing sbp token or VITE_SUPABASE_PROJECT_ID'); process.exit(2); }

const files = fs.readdirSync(NOTES_DIR).filter(f => f.endsWith('.html')).sort();
if (!files.length) { console.error('no HTML files in ' + NOTES_DIR); process.exit(1); }

function readNote(filename) {
  const raw = fs.readFileSync(path.join(NOTES_DIR, filename), 'utf8');
  const lines = raw.split('\n');
  const titleLine = lines[0].trim();
  const m = titleLine.match(/^<!--\s*title:\s*(.*?)\s*-->$/);
  if (!m) throw new Error('bad title line in ' + filename + ': ' + titleLine);
  const title = m[1].trim();
  const body = lines.slice(1).join('\n').trim();
  const slug = filename.replace(/\.html$/, '');
  return { slug, title, body };
}

function lit(value) {
  const tag = 'lit';
  let n = 0;
  let cur = tag;
  while (String(value).includes('$' + cur + '$')) cur = tag + (++n);
  return '$' + cur + '$' + value + '$' + cur + '$';
}

const statements = [];
for (const f of files) {
  let note;
  try { note = readNote(f); }
  catch (e) { console.error(e.message); process.exit(2); }
  statements.push(
`with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit('physics-ial')} and t.slug = ${lit(note.slug)}
), upsert as (
  update public.study_materials sm
  set content = ${lit(note.body)}, title = ${lit(note.title)}, updated_at = now()
  from t
  where sm.id = (
    select sm2.id
    from public.study_materials sm2
    where sm2.topic_id = t.id and sm2.material_type = 'notes'
    order by sm2.created_at, sm2.id
    limit 1
  )
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, ${lit(note.title)}, ${lit(note.body)}, 'notes'
from t
where not exists (select 1 from upsert);`
  );
}

const sql = statements.join('\n\n') + '\n';

// Always print the generated SQL so a dry run is reviewable.
console.log(sql);

if (!process.argv.includes('--apply')) {
  console.log('\ndry run: nothing sent. Re-run with --apply to write.');
  process.exit(0);
}

const payload = JSON.stringify({ query: sql });
const req = https.request({
  hostname: 'api.supabase.com',
  path: '/v1/projects/' + REF + '/database/query',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + MGMT,
    'Content-Length': Buffer.byteLength(payload),
  },
}, res => {
  let data = '';
  res.on('data', c => (data += c));
  res.on('end', () => {
    const ok = res.statusCode === 200 || res.statusCode === 201;
    console.error('status', res.statusCode);
    console.log(data.slice(0, 600));
    process.exit(ok ? 0 : 1);
  });
});
req.on('error', e => { console.error(e.message); process.exit(1); });
req.write(payload);
req.end();
