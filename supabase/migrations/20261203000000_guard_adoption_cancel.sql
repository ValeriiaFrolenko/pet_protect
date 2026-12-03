-- Cancelling a request may change only its status.

create or replace function public.release_animal_on_cancel()
    returns trigger
    language plpgsql
    security definer
    set search_path = ''
as $$
begin
    if (new.animal_id, new.user_id, new.message, new.requester_email, new.created_at)
        is distinct from
       (old.animal_id, old.user_id, old.message, old.requester_email, old.created_at) then
        raise exception 'Only the status can be changed' using errcode = '42501';
    end if;

    update public.animals
    set status = 'available'
    where id = new.animal_id and status = 'reserved';

    return new;
end;
$$;
