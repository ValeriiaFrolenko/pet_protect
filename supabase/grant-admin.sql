-- Надає наявному користувачу права адміністратора. Виконується в SQL Editor або через psql.
-- Користувач має хоча б раз увійти на сайт, щоб у auth.users з'явився його запис.
-- Замініть адресу на пошту Google-акаунта, яким виконується вхід.
insert into public.admins (user_id)
select id from auth.users where email = 'your-email@example.com'
on conflict do nothing;
