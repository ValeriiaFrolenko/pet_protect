-- Data rules that were enforced only by the UI, and animal archiving instead of deletion.

-- 1. Length and range limits (same values as the client-side validation) ------

alter table public.animals
    add constraint animals_name_length check (char_length(btrim(name)) between 1 and 60),
    add constraint animals_breed_length check (char_length(breed) <= 60),
    add constraint animals_age_range check (age_months <= 999),
    add constraint animals_description_length check (char_length(description) <= 2000);

alter table public.events
    add constraint events_title_length check (char_length(btrim(title)) between 1 and 120),
    add constraint events_location_length check (char_length(btrim(location)) between 1 and 200),
    add constraint events_description_length check (char_length(description) <= 2000),
    add constraint events_lat_range check (lat between -90 and 90),
    add constraint events_lng_range check (lng between -180 and 180),
    add constraint events_coordinates_pair check ((lat is null) = (lng is null));

alter table public.adoption_requests
    add constraint adoption_requests_message_length check (char_length(message) <= 500);

alter table public.sponsorships
    add constraint sponsorships_amount_range check (monthly_amount between 1 and 10000);

-- 2. Archiving: history is never removed together with an animal ---------------

alter table public.animals add column archived_at timestamptz;

drop policy "admins delete animals" on public.animals;

alter table public.adoption_requests
    drop constraint adoption_requests_animal_id_fkey,
    add constraint adoption_requests_animal_id_fkey
        foreign key (animal_id) references public.animals (id) on delete restrict;

alter table public.sponsorships
    drop constraint sponsorships_animal_id_fkey,
    add constraint sponsorships_animal_id_fkey
        foreign key (animal_id) references public.animals (id) on delete restrict;

alter table public.notifications
    drop constraint notifications_animal_id_fkey,
    add constraint notifications_animal_id_fkey
        foreign key (animal_id) references public.animals (id) on delete restrict;

-- 3. Sponsorships: the only allowed change is cancellation --------------------

alter policy "users update own sponsorships"
    on public.sponsorships
    using (user_id = (select auth.uid()) and active)
    with check (user_id = (select auth.uid()) and not active);

create function public.guard_sponsorship_update()
    returns trigger
    language plpgsql
    set search_path = ''
as $$
begin
    if (new.animal_id, new.user_id, new.monthly_amount, new.created_at)
        is distinct from
       (old.animal_id, old.user_id, old.monthly_amount, old.created_at)
        or (new.active and not old.active) then
        raise exception 'A sponsorship can only be cancelled' using errcode = '42501';
    end if;

    return new;
end;
$$;

create trigger sponsorships_guard_update
    before update on public.sponsorships
    for each row execute function public.guard_sponsorship_update();

create function public.check_sponsored_animal()
    returns trigger
    language plpgsql
    security definer
    set search_path = ''
as $$
begin
    -- The row lock serializes this insert with a concurrent archiving or adoption.
    perform 1 from public.animals
    where id = new.animal_id and archived_at is null and status <> 'adopted'
    for share;

    if not found then
        raise exception 'Animal cannot be sponsored' using errcode = 'P0001';
    end if;

    return new;
end;
$$;

create trigger sponsorships_check_animal
    before insert on public.sponsorships
    for each row execute function public.check_sponsored_animal();

-- 4. Animal status cannot contradict a pending adoption request ---------------

create function public.guard_animal_update()
    returns trigger
    language plpgsql
    security definer
    set search_path = ''
as $$
begin
    if (new.status <> 'reserved' or new.archived_at is not null) and exists (
        select 1 from public.adoption_requests
        where animal_id = new.id and status = 'pending'
    ) then
        raise exception 'Animal has a pending adoption request' using errcode = 'PP001';
    end if;

    if old.archived_at is null and new.archived_at is not null then
        new.archived_at := now();

        update public.sponsorships set active = false
        where animal_id = new.id and active;
    end if;

    return new;
end;
$$;

create trigger animals_guard_update
    before update on public.animals
    for each row execute function public.guard_animal_update();

-- These triggers must run AFTER the update: before it, the request is still
-- pending in the table and animals_guard_update would reject the status change.
drop trigger adoption_request_releases_animal on public.adoption_requests;
create trigger adoption_request_releases_animal
    after update on public.adoption_requests
    for each row
    when (old.status = 'pending' and new.status = 'cancelled')
    execute function public.release_animal_on_cancel();

drop trigger adoption_request_decision_settles_animal on public.adoption_requests;
create trigger adoption_request_decision_settles_animal
    after update on public.adoption_requests
    for each row
    when (old.status = 'pending' and new.status in ('approved', 'rejected'))
    execute function public.settle_animal_on_decision();

-- An archived animal cannot be reserved.
create or replace function public.reserve_animal_on_request()
    returns trigger
    language plpgsql
    security definer
    set search_path = ''
as $$
begin
    if auth.uid() is null then
        raise exception 'Authentication required' using errcode = '42501';
    end if;

    new.requester_email := coalesce(auth.jwt() ->> 'email', '');

    update public.animals
    set status = 'reserved'
    where id = new.animal_id and status = 'available' and archived_at is null;

    if not found then
        raise exception 'Animal is not available' using errcode = 'P0001';
    end if;

    return new;
end;
$$;
