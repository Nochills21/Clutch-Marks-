-- Fake population. Every address is on the reserved *.local domain, so
-- nothing here can receive mail or collide with a real signup.
-- Password for every account: Test-only-Passw0rd!

begin;

-- student00@igcse-platform.local (admin)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', '9f9295de-8908-4028-8fb3-115ef679a0d0', 'authenticated', 'authenticated',
  'student00@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student00@igcse-platform.local","email_verified":true,"full_name":"Test Owner","sub":"9f9295de-8908-4028-8fb3-115ef679a0d0"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('9f9295de-8908-4028-8fb3-115ef679a0d0', '9f9295de-8908-4028-8fb3-115ef679a0d0', '9f9295de-8908-4028-8fb3-115ef679a0d0', 'email',
  '{"email":"student00@igcse-platform.local","sub":"9f9295de-8908-4028-8fb3-115ef679a0d0","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Owner', username = 'testadmin0', email = 'student00@igcse-platform.local' where user_id = '9f9295de-8908-4028-8fb3-115ef679a0d0';
update public.user_roles set role = 'admin'::public.app_role, is_approved = true where user_id = '9f9295de-8908-4028-8fb3-115ef679a0d0';

-- student01@igcse-platform.local (teacher)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', '34a3fa33-e648-4b8b-8dea-baa4715335b0', 'authenticated', 'authenticated',
  'student01@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student01@igcse-platform.local","email_verified":true,"full_name":"Test Teacher","sub":"34a3fa33-e648-4b8b-8dea-baa4715335b0"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('34a3fa33-e648-4b8b-8dea-baa4715335b0', '34a3fa33-e648-4b8b-8dea-baa4715335b0', '34a3fa33-e648-4b8b-8dea-baa4715335b0', 'email',
  '{"email":"student01@igcse-platform.local","sub":"34a3fa33-e648-4b8b-8dea-baa4715335b0","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Teacher', username = 'testteacher1', email = 'student01@igcse-platform.local' where user_id = '34a3fa33-e648-4b8b-8dea-baa4715335b0';
update public.user_roles set role = 'teacher'::public.app_role, is_approved = true where user_id = '34a3fa33-e648-4b8b-8dea-baa4715335b0';

-- student02@igcse-platform.local (teacher)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', '369ede0d-4f88-4f10-8f37-b45c4380ee01', 'authenticated', 'authenticated',
  'student02@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student02@igcse-platform.local","email_verified":true,"full_name":"Test Teacher Two","sub":"369ede0d-4f88-4f10-8f37-b45c4380ee01"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('369ede0d-4f88-4f10-8f37-b45c4380ee01', '369ede0d-4f88-4f10-8f37-b45c4380ee01', '369ede0d-4f88-4f10-8f37-b45c4380ee01', 'email',
  '{"email":"student02@igcse-platform.local","sub":"369ede0d-4f88-4f10-8f37-b45c4380ee01","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Teacher Two', username = 'testteacher2', email = 'student02@igcse-platform.local' where user_id = '369ede0d-4f88-4f10-8f37-b45c4380ee01';
update public.user_roles set role = 'teacher'::public.app_role, is_approved = true where user_id = '369ede0d-4f88-4f10-8f37-b45c4380ee01';

-- student03@igcse-platform.local (student)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', 'cca8b2c1-fffc-40b0-88b4-cdad55a25413', 'authenticated', 'authenticated',
  'student03@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student03@igcse-platform.local","email_verified":true,"full_name":"Test Student One","sub":"cca8b2c1-fffc-40b0-88b4-cdad55a25413"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('cca8b2c1-fffc-40b0-88b4-cdad55a25413', 'cca8b2c1-fffc-40b0-88b4-cdad55a25413', 'cca8b2c1-fffc-40b0-88b4-cdad55a25413', 'email',
  '{"email":"student03@igcse-platform.local","sub":"cca8b2c1-fffc-40b0-88b4-cdad55a25413","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Student One', username = 'teststudent3', email = 'student03@igcse-platform.local' where user_id = 'cca8b2c1-fffc-40b0-88b4-cdad55a25413';
update public.user_roles set role = 'student'::public.app_role, is_approved = true where user_id = 'cca8b2c1-fffc-40b0-88b4-cdad55a25413';

-- student04@igcse-platform.local (student)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', '30ea91a8-8b5b-438f-8701-c8320328ac92', 'authenticated', 'authenticated',
  'student04@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student04@igcse-platform.local","email_verified":true,"full_name":"Test Student Two","sub":"30ea91a8-8b5b-438f-8701-c8320328ac92"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('30ea91a8-8b5b-438f-8701-c8320328ac92', '30ea91a8-8b5b-438f-8701-c8320328ac92', '30ea91a8-8b5b-438f-8701-c8320328ac92', 'email',
  '{"email":"student04@igcse-platform.local","sub":"30ea91a8-8b5b-438f-8701-c8320328ac92","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Student Two', username = 'teststudent4', email = 'student04@igcse-platform.local' where user_id = '30ea91a8-8b5b-438f-8701-c8320328ac92';
update public.user_roles set role = 'student'::public.app_role, is_approved = true where user_id = '30ea91a8-8b5b-438f-8701-c8320328ac92';

-- student05@igcse-platform.local (student)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', '66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76', 'authenticated', 'authenticated',
  'student05@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student05@igcse-platform.local","email_verified":true,"full_name":"Test Student Three","sub":"66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76', '66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76', '66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76', 'email',
  '{"email":"student05@igcse-platform.local","sub":"66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Student Three', username = 'teststudent5', email = 'student05@igcse-platform.local' where user_id = '66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76';
update public.user_roles set role = 'student'::public.app_role, is_approved = true where user_id = '66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76';

-- student06@igcse-platform.local (parent)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', 'f3665838-e9ff-4255-8e89-6cf6247955b1', 'authenticated', 'authenticated',
  'student06@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student06@igcse-platform.local","email_verified":true,"full_name":"Test Parent","sub":"f3665838-e9ff-4255-8e89-6cf6247955b1"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('f3665838-e9ff-4255-8e89-6cf6247955b1', 'f3665838-e9ff-4255-8e89-6cf6247955b1', 'f3665838-e9ff-4255-8e89-6cf6247955b1', 'email',
  '{"email":"student06@igcse-platform.local","sub":"f3665838-e9ff-4255-8e89-6cf6247955b1","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Parent', username = 'testparent6', email = 'student06@igcse-platform.local' where user_id = 'f3665838-e9ff-4255-8e89-6cf6247955b1';
update public.user_roles set role = 'parent'::public.app_role, is_approved = true where user_id = 'f3665838-e9ff-4255-8e89-6cf6247955b1';

-- student07@igcse-platform.local (student)
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000', 'f739b3c1-df61-432c-8aee-86fd3fe68770', 'authenticated', 'authenticated',
  'student07@igcse-platform.local', extensions.crypt('Test-only-Passw0rd!', extensions.gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"email":"student07@igcse-platform.local","email_verified":true,"full_name":"Test Student Four","sub":"f739b3c1-df61-432c-8aee-86fd3fe68770"}'::jsonb,
  '', '', '', '', false, false
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values ('f739b3c1-df61-432c-8aee-86fd3fe68770', 'f739b3c1-df61-432c-8aee-86fd3fe68770', 'f739b3c1-df61-432c-8aee-86fd3fe68770', 'email',
  '{"email":"student07@igcse-platform.local","sub":"f739b3c1-df61-432c-8aee-86fd3fe68770","email_verified":true,"phone_verified":false}'::jsonb,
  now(), now(), now()) on conflict do nothing;

update public.profiles set full_name = 'Test Student Four', username = 'teststudent7', email = 'student07@igcse-platform.local' where user_id = 'f739b3c1-df61-432c-8aee-86fd3fe68770';
update public.user_roles set role = 'student'::public.app_role, is_approved = true where user_id = 'f739b3c1-df61-432c-8aee-86fd3fe68770';

insert into public.teacher_subjects (user_id, subject_id)
select '34a3fa33-e648-4b8b-8dea-baa4715335b0', s.id from public.subjects s where s.slug = 'physics'
on conflict (user_id) do nothing;

insert into public.teacher_subjects (user_id, subject_id)
select '369ede0d-4f88-4f10-8f37-b45c4380ee01', s.id from public.subjects s where s.slug = 'chemistry'
on conflict (user_id) do nothing;

insert into public.parent_student_links (parent_id, student_id)
values ('f3665838-e9ff-4255-8e89-6cf6247955b1', 'cca8b2c1-fffc-40b0-88b4-cdad55a25413')
on conflict do nothing;

commit;
