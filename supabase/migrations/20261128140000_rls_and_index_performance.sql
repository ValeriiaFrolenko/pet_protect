-- Продуктивність: політики RLS та індекси. Дані й поведінка не змінюються.
--
-- ⚠ Міграцію не запускали (на машині, де її готували, немає PostgreSQL).
--   Перед застосуванням на робочій базі прожени `supabase db reset` локально.

-- 1. `auth.uid()` у політиках --------------------------------------------------
-- Без обгортки `(select ...)` Postgres викликає функцію для кожного рядка таблиці.
-- З обгорткою результат обчислюється один раз на запит (рекомендація Supabase
-- performance advisor, правило auth_rls_initplan). У міграціях admin і notifications
-- так уже зроблено, тут вирівнюємо старіші політики.

alter policy "users read own adoption requests"
    on public.adoption_requests
    using (user_id = (select auth.uid()));

alter policy "users create own pending adoption requests"
    on public.adoption_requests
    with check (user_id = (select auth.uid()) and status = 'pending');

alter policy "users cancel own pending adoption requests"
    on public.adoption_requests
    using (user_id = (select auth.uid()) and status = 'pending')
    with check (user_id = (select auth.uid()) and status = 'cancelled');

alter policy "users read own sponsorships"
    on public.sponsorships
    using (user_id = (select auth.uid()));

alter policy "users create own sponsorships"
    on public.sponsorships
    with check (user_id = (select auth.uid()) and active);

alter policy "users update own sponsorships"
    on public.sponsorships
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

-- 2. Індекси -------------------------------------------------------------------
-- «Мої заявки»: фільтр за користувачем і сортування за датою (як в notifications).
create index adoption_requests_user_id_created_at_idx
    on public.adoption_requests (user_id, created_at desc);

-- Зовнішній ключ animal_id. Наявний унікальний індекс частковий (тільки pending),
-- тому видалення тварини (каскад) без цього індексу скануватиме всю таблицю.
create index adoption_requests_animal_id_idx
    on public.adoption_requests (animal_id);

-- «Мої спонсорства»: наявний унікальний індекс починається з animal_id, а не user_id.
create index sponsorships_user_id_idx
    on public.sponsorships (user_id);
