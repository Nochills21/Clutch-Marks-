begin;
update public.syllabus_statements set spec_code = '9BI0' where board = 'Edexcel' and spec_code in ('XBI11','YBI11');
update public.syllabus_statements set spec_code = '9CH0' where board = 'Edexcel' and spec_code in ('XCH11','YCH11');
update public.subject_levels set description = replace(description, '(YPH11)', '(YPH01)')
 where board = 'edexcel' and description like '%Physics (YPH11)%';
commit;
