"""Build SQL that loads the Phase 3 official-specification inventory into
spec_sources / spec_statements as DRAFT rows (never published by this script).

Usage: python3 load_inventory.py <phase3_dir> > out.sql ; psql -f out.sql (staging only)
The verbatim wording goes to wording_internal (staff only); display_text is left
empty until a reviewed paraphrase exists.
"""
import csv, json, sys, os
src = sys.argv[1]
BOARD = {'Cambridge': 'cambridge', 'Pearson Edexcel': 'edexcel', 'OxfordAQA': 'oxfordaqa'}
LV = {'IGCSE': 'IGCSE', 'AS': 'AS', 'A2': 'A2', 'all': None, 'AS/A2 (intro)': None}
def q(v):
    if v is None or v == '': return 'null'
    return "'" + str(v).replace("'", "''") + "'"
out = ['begin;', "set local clutch.lifecycle = 'off';"]
reg = list(csv.DictReader(open(os.path.join(src, 'SPECIFICATION_SOURCE_REGISTER.csv'), encoding='utf-8')))
for r in reg:
    out.append(f"""insert into public.spec_sources (inventory_key, board, subject, spec_code, qualification_title, version_label, exam_years, source_url, sha256, retrieved_at, content_pages, notes)
values ({q(r['inventory_key'])}, {q(BOARD[r['board']])}, {q(r['subject'])}, {q(r['spec_code'])}, {q(r['qualification'])}, {q(r['version_or_issue'])}, {q(r['exam_years_and_status'])}, {q(r['official_pdf_url'])}, {q(r['sha256'])}, {q(r['retrieved_utc'] + 'T00:00:00Z')}, {q(r['content_pdf_pages'])}, {q(r['notes'])})
on conflict (inventory_key) do update set version_label = excluded.version_label, source_url = excluded.source_url, sha256 = excluded.sha256, notes = excluded.notes;""")
n = 0
for r in reg:
    key = r['inventory_key']; f = os.path.join(src, 'inventory', key + '.csv')
    rows = list(csv.DictReader(open(f, encoding='utf-8')))
    vals = []
    for i, x in enumerate(rows, 1):
        eng = 'unit_type' in x
        text = x['text'] if eng else x['statement_text']
        ref = x['official_ref']
        refoff = bool(ref) and '[#' not in ref and not eng or (eng and x['unit_type'] == 'assessment objective')
        flags = x['flags']
        if not text.strip():
            text = '[item letter present but empty in the source PDF]'; flags = (flags + '; ' if flags else '') + 'empty item in source'
        lv = LV.get(x['level'], x['level'])
        if eng:
            path = x['heading_path'].split(' > ')
            topic, sub, sub2 = (path + ['', '', ''])[:3]
            ut = x['unit_type']; guid = x['examples']
        else:
            topic, sub, sub2 = x['topic'], x['subtopic'], x['sub_heading']; ut = 'statement'; guid = x['guidance_notes']
        vals.append(f"({q(key)}, {q(x['record_id'])}, {q(lv)}, {i}, {q(ut)}, {q(topic)}, {q(sub)}, {q(sub2)}, {q(x.get('tier_or_route'))}, {q(ref)}, {'true' if refoff else 'false'}, {q(text)}, {q(guid)}, {q(x['pdf_page'])}, {q(flags)})")
        n += 1
    for k in range(0, len(vals), 500):
        out.append("""insert into public.spec_statements (spec_source_id, record_key, level, sort_order, unit_type, topic, subtopic, sub_heading, tier_or_route, official_ref, ref_is_official, wording_internal, guidance_internal, pdf_page, flags)
select s.id, v.record_key, v.level::public.subject_level, v.sort_order, v.unit_type, v.topic, v.subtopic, v.sub_heading, v.tier_or_route, v.official_ref, v.ref_is_official, v.wording, v.guidance, v.pdf_page::int, v.flags
from (values """ + ',\n'.join(vals[k:k+500]) + """) as v(key, record_key, level, sort_order, unit_type, topic, subtopic, sub_heading, tier_or_route, official_ref, ref_is_official, wording, guidance, pdf_page, flags)
join public.spec_sources s on s.inventory_key = v.key
on conflict (record_key) do nothing;""")
out.append('commit;')
print('\n'.join(out))
print(f'-- {n} statements', file=sys.stderr)
