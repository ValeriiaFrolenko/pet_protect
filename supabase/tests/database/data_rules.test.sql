begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(25);

-- Тестові дані. Створюються від імені власника бази, тому RLS не застосовується.

insert into auth.users (id, email) values
    ('00000000-0000-0000-0000-00000000000a', 'admin@test.local'),
    ('00000000-0000-0000-0000-00000000000b', 'alice@test.local'),
    ('00000000-0000-0000-0000-00000000000c', 'bob@test.local');

insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');

insert into public.animals (id, name, species, photo_url) overriding system value values
    (900001, 'First', 'dog', '/a.jpg'),
    (900002, 'Second', 'cat', '/b.jpg');

create function pg_temp.login(user_id text, email text) returns void language sql as $$
    select set_config(
        'request.jwt.claims',
        json_build_object('sub', user_id, 'email', email, 'role', 'authenticated')::text,
        true
    );
$$;

set local role authenticated;

-- Спонсорства -----------------------------------------------------------------

select pg_temp.login('00000000-0000-0000-0000-00000000000b', 'alice@test.local');

select throws_ok(
    $$insert into public.sponsorships (animal_id, monthly_amount) values (900001, 10001)$$,
    '23514', null, 'an amount above the limit is rejected');

select lives_ok(
    $$insert into public.sponsorships (animal_id, monthly_amount) values (900001, 100)$$,
    'a valid sponsorship is created');

select throws_ok(
    $$update public.sponsorships set monthly_amount = 1 where animal_id = 900001$$,
    '42501', null, 'the amount cannot be changed');

select throws_ok(
    $$update public.sponsorships set animal_id = 900002, active = false where animal_id = 900001$$,
    '42501', null, 'the sponsorship cannot be moved to another animal');

select lives_ok(
    $$update public.sponsorships set active = false where animal_id = 900001$$,
    'the owner can cancel the sponsorship');

update public.sponsorships set active = true where animal_id = 900001;

select is(
    (select active from public.sponsorships where animal_id = 900001),
    false, 'a cancelled sponsorship cannot be reactivated');

select lives_ok(
    $$insert into public.sponsorships (animal_id, monthly_amount) values (900002, 100)$$,
    'a sponsorship for the second animal is created');

-- Заявки на усиновлення та статус тварини -------------------------------------

select throws_ok(
    $$insert into public.adoption_requests (animal_id, message) values (900001, repeat('a', 501))$$,
    '23514', null, 'a too long message is rejected');

select lives_ok(
    $$insert into public.adoption_requests (animal_id) values (900001)$$,
    'a request is created');

select pg_temp.login('00000000-0000-0000-0000-00000000000c', 'bob@test.local');

select is(
    (select count(*) from public.adoption_requests where animal_id = 900001),
    0::bigint, 'another user cannot see the request');

select pg_temp.login('00000000-0000-0000-0000-00000000000a', 'admin@test.local');

select throws_ok(
    $$update public.animals set status = 'available' where id = 900001$$,
    'PP001', null, 'the status cannot change while a request is pending');

select throws_ok(
    $$update public.animals set archived_at = now() where id = 900001$$,
    'PP001', null, 'an animal with a pending request cannot be archived');

select lives_ok(
    $$update public.animals set name = 'Renamed' where id = 900001$$,
    'other fields can still be edited');

select lives_ok(
    $$update public.adoption_requests set status = 'approved' where animal_id = 900001$$,
    'the admin can approve the request');

select is(
    (select status from public.animals where id = 900001),
    'adopted', 'approval marks the animal as adopted');

-- Скасування заявки робить тварину доступною.
select pg_temp.login('00000000-0000-0000-0000-00000000000c', 'bob@test.local');
insert into public.adoption_requests (animal_id) values (900002);

select throws_ok(
    $$update public.adoption_requests set status = 'cancelled', requester_email = 'fake@test.local'
      where animal_id = 900002$$,
    '42501', null, 'the email cannot be changed during cancellation');

select throws_ok(
    $$update public.adoption_requests set status = 'cancelled', message = 'changed'
      where animal_id = 900002$$,
    '42501', null, 'the message cannot be changed during cancellation');

select throws_ok(
    $$update public.adoption_requests set status = 'cancelled', created_at = now() - interval '1 day'
      where animal_id = 900002$$,
    '42501', null, 'the creation date cannot be changed during cancellation');

update public.adoption_requests set status = 'cancelled' where animal_id = 900002;

select is(
    (select status from public.animals where id = 900002),
    'available', 'cancellation releases the animal');

-- Архівування -----------------------------------------------------------------

select pg_temp.login('00000000-0000-0000-0000-00000000000a', 'admin@test.local');

select lives_ok(
    $$update public.animals set archived_at = now() where id = 900002$$,
    'the admin can archive an animal');

delete from public.animals where id = 900002;

select is(
    (select count(*) from public.animals where id = 900002),
    1::bigint, 'the admin cannot delete an animal through the API');

select pg_temp.login('00000000-0000-0000-0000-00000000000b', 'alice@test.local');

select is(
    (select active from public.sponsorships where animal_id = 900002),
    false, 'archiving cancels active sponsorships');

select throws_ok(
    $$insert into public.sponsorships (animal_id, monthly_amount) values (900002, 100)$$,
    'P0001', null, 'an archived animal cannot be sponsored');

select throws_ok(
    $$insert into public.adoption_requests (animal_id) values (900002)$$,
    'P0001', null, 'an archived animal cannot be adopted');

reset role;

select throws_ok(
    $$delete from public.animals where id = 900001$$,
    '23503', null, 'an animal with history cannot be deleted even with SQL');

select * from finish();
rollback;
