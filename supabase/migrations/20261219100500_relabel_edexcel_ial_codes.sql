-- Phase 4: correct qualification codes on Edexcel International A Level rows.
--
-- Phase 3 found that the Edexcel AS/A2 Biology and Chemistry statements are the
-- official International A Level (YBI11 / YCH11) wording, but carry the codes of
-- Pearson's UK GCE A levels (9BI0 / 9CH0). Only the code is wrong. The AS rows
-- take the IAS code and the A2 rows the IAL code, matching the convention the
-- other Edexcel IAL rows already use (XMA01/YMA01, XPH11/YPH11, XCP01/YCP01).
-- The Physics level descriptions say YPH01; the official code is YPH11.
-- Evidence: content-rebuild/phase3/catalogue_vs_official.csv (statement matches).
-- Rows are updated in place; ids do not change.
-- Rollback: supabase/rollbacks/20261219100500_relabel_edexcel_ial_codes.down.sql

begin;
update public.syllabus_statements set spec_code = 'XBI11' where board = 'Edexcel' and spec_code = '9BI0' and level = 'AS';
update public.syllabus_statements set spec_code = 'YBI11' where board = 'Edexcel' and spec_code = '9BI0' and level = 'A2';
update public.syllabus_statements set spec_code = 'XCH11' where board = 'Edexcel' and spec_code = '9CH0' and level = 'AS';
update public.syllabus_statements set spec_code = 'YCH11' where board = 'Edexcel' and spec_code = '9CH0' and level = 'A2';
update public.subject_levels set description = replace(description, '(YPH01)', '(YPH11)')
 where board = 'edexcel' and description like '%(YPH01)%';
commit;
