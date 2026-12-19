"""SQL to link existing catalogue syllabus_statements to the official spec_statements
they reproduce (statement-level matches with similarity >= 0.85 and the same level).
Updates syllabus_statements.spec_statement_id in place; never deletes or re-inserts.
Usage: python3 link_catalogue.py <phase3_dir>/catalogue_vs_official.csv > link.sql"""
import csv, sys
rows = [r for r in csv.DictReader(open(sys.argv[1], encoding='utf-8'))
        if r['match_type'] == 'statement match' and r['level_check'] in ('ok', '')]
vals = ',\n'.join(f"('{r['catalogue_id']}'::uuid, '{r['matched_official']}')" for r in rows)
print("begin;")
print(f"""update public.syllabus_statements c set spec_statement_id = s.id
  from (values {vals}) as v(cat_id, record_key)
  join public.spec_statements s on s.record_key = v.record_key
 where c.id = v.cat_id and c.spec_statement_id is null;""")
print("commit;")
print(f"-- {len(rows)} links", file=sys.stderr)
