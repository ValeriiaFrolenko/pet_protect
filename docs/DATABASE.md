# База даних

PostgreSQL у Supabase. Схема описана міграціями в `supabase/migrations`. Правила доступу й
цілісності забезпечує база: Row Level Security (RLS), обмеження, часткові унікальні індекси та
тригери.

## Таблиці

Користувачі зберігаються в системній таблиці `auth.users`.

### `animals`

| Колонка | Тип | Правила |
| --- | --- | --- |
| `id` | `bigint identity` | первинний ключ |
| `name` | `text` | обов'язкова, 1–60 символів без крайніх пробілів |
| `species` | `text` | `dog`, `cat`, `other` |
| `breed` | `text` | необов'язкова, до 60 символів |
| `age_months` | `int` | необов'язкова, 0–999 |
| `sex` | `text` | необов'язкова, `male`, `female` |
| `description` | `text` | за замовчуванням порожня, до 2000 символів |
| `photo_url` | `text` | обов'язкова |
| `status` | `text` | `available` (за замовчуванням), `reserved`, `adopted` |
| `created_at` | `timestamptz` | `now()` |
| `archived_at` | `timestamptz` | `null` для активної тварини |

### `adoption_requests`

| Колонка | Тип | Правила |
| --- | --- | --- |
| `id` | `bigint identity` | первинний ключ |
| `animal_id` | `bigint` | `animals.id`, `on delete restrict` |
| `user_id` | `uuid` | `auth.users.id`, за замовчуванням `auth.uid()`, `on delete cascade` |
| `message` | `text` | до 500 символів |
| `status` | `text` | `pending` (за замовчуванням), `approved`, `rejected`, `cancelled` |
| `requester_email` | `text` | під час створення заповнюється тригером із токена |
| `created_at` | `timestamptz` | `now()` |

### `sponsorships`

| Колонка | Тип | Правила |
| --- | --- | --- |
| `id` | `bigint identity` | первинний ключ |
| `animal_id` | `bigint` | `animals.id`, `on delete restrict` |
| `user_id` | `uuid` | `auth.users.id`, за замовчуванням `auth.uid()`, `on delete cascade` |
| `monthly_amount` | `numeric(8,2)` | 1–10000 |
| `active` | `boolean` | за замовчуванням `true` |
| `created_at` | `timestamptz` | `now()` |

### `events`

| Колонка | Тип | Правила |
| --- | --- | --- |
| `id` | `bigint identity` | первинний ключ |
| `title` | `text` | 1–120 символів без крайніх пробілів |
| `description` | `text` | до 2000 символів |
| `starts_at` | `timestamptz` | обов'язкова |
| `location` | `text` | 1–200 символів без крайніх пробілів |
| `lat`, `lng` | `double precision` | обидві задані або обидві `null`; діапазони ±90 та ±180 |
| `cover_url` | `text` | необов'язкова |
| `created_at` | `timestamptz` | `now()` |

### `notifications`

| Колонка | Тип | Правила |
| --- | --- | --- |
| `id` | `bigint identity` | первинний ключ |
| `user_id` | `uuid` | `auth.users.id`, `on delete cascade` |
| `animal_id` | `bigint` | `animals.id`, `on delete restrict` |
| `type` | `text` | `approved`, `rejected` |
| `read_at` | `timestamptz` | `null` для непрочитаного |
| `created_at` | `timestamptz` | `now()` |

Таблиця додана в публікацію `supabase_realtime`.

### `admins`

Одна колонка `user_id` (первинний ключ, `auth.users.id`). Рядки додаються тільки через SQL.

## Зв'язки

```
auth.users 1 ── N adoption_requests N ── 1 animals
auth.users 1 ── N sponsorships      N ── 1 animals
auth.users 1 ── N notifications     N ── 1 animals
auth.users 1 ── 0..1 admins
events (no foreign keys)
```

## Індекси

| Індекс | Призначення |
| --- | --- |
| `adoption_requests_one_pending_per_animal` | унікальний частковий: одна активна заявка на тварину |
| `adoption_requests_one_pending_per_user` | унікальний частковий: одна активна заявка на користувача |
| `sponsorships_one_active_per_user_and_animal` | унікальний частковий: одне активне спонсорство пари |
| `adoption_requests_user_id_created_at_idx` | список власних заявок |
| `adoption_requests_animal_id_idx` | пошук за зовнішнім ключем |
| `sponsorships_user_id_idx` | список власних спонсорств |
| `notifications_user_id_created_at_idx` | список сповіщень |

## Row Level Security

| Таблиця | Читання | Створення | Зміна | Видалення |
| --- | --- | --- | --- | --- |
| `animals` | усі | адмін | адмін | заборонено |
| `events` | усі | адмін | адмін | адмін |
| `adoption_requests` | власні; адмін усі | власні зі статусом `pending` | власник: `pending` → `cancelled`; адмін: `pending` → `approved` або `rejected` | заборонено |
| `sponsorships` | власні | власні активні | власник: лише скасування | заборонено |
| `notifications` | власні | тільки тригер | власник: лише `read_at` | заборонено |
| `admins` | власний рядок | заборонено | заборонено | заборонено |

Функція `public.is_admin()` (`security definer`) перевіряє наявність поточного користувача в
`admins`. У політиках `auth.uid()` обгорнуто в `(select ...)`, щоб значення обчислювалося один
раз на запит.

## Тригери

| Тригер | Коли | Дія |
| --- | --- | --- |
| `adoption_request_reserves_animal` | перед вставкою заявки | записує email із токена, переводить тварину в `reserved`; якщо вона недоступна або в архіві, відхиляє вставку |
| `adoption_request_releases_animal` | після `pending` → `cancelled` | забороняє змінювати інші поля заявки, повертає тварині `available` |
| `adoption_request_decision_settles_animal` | після `pending` → `approved` / `rejected` | ставить `adopted` або `available`, створює сповіщення |
| `animals_guard_update` | перед зміною тварини | за наявності активної заявки забороняє архівування та статус, відмінний від `reserved`; під час архівування скасовує спонсорства |
| `sponsorships_check_animal` | перед вставкою спонсорства | забороняє спонсорувати прилаштовану чи архівовану тварину |
| `sponsorships_guard_update` | перед зміною спонсорства | дозволяє тільки скасування |
| `notifications_guard_update` | перед зміною сповіщення | дозволяє змінювати тільки `read_at` |

Тригери, що змінюють статус тварини після рішення чи скасування, виконуються `after update`:
інакше `animals_guard_update` бачив би заявку ще активною. Зміна заявки, зміна тварини та
сповіщення відбуваються в одній транзакції.

## Життєвий цикл заявки

| Дія | Статус заявки | Статус тварини |
| --- | --- | --- |
| подання | `pending` | `available` → `reserved` |
| скасування користувачем | `cancelled` | `reserved` → `available` |
| відхилення | `rejected` | `reserved` → `available` |
| схвалення | `approved` | `reserved` → `adopted` |

## Коди помилок

| Код | Причина | Тип `AppError` |
| --- | --- | --- |
| `23505` | порушення унікальності | `conflict` |
| `P0001` | тварина недоступна для заявки чи спонсорства | `conflict` |
| `PP001` | у тварини є активна заявка | `conflict` |
| `42501` | немає прав або заборонена зміна | `unauthorized` |
| `PGRST116` | запис не знайдено | `not_found` |

## Сховище файлів

Публічний bucket `photos`: JPEG, PNG, WebP, до 5 МБ. Завантажувати, змінювати й видаляти файли
можуть тільки адміністратори.

## Обмеження

- Архівовані тварини приховуються запитами застосунку, але доступні для читання через API.
- API повертає не більше `max_rows` рядків за запит (у `supabase/config.toml` це 1000).
- Адміністратор може вирішувати власні заявки.
