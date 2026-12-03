# TanStack Query

Бібліотека керує серверним станом: виконує запити до Supabase, кешує результати та оновлює їх
після змін.

## Потік даних

```
repositories/*  ->  hooks/*  ->  features/*, pages/*
Supabase query      useQuery,     rendering
                    useMutation
```

## Налаштування (`lib/queryClient.ts`)

| Параметр | Значення |
| --- | --- |
| `staleTime` | 5 хвилин |
| `retry` | до 2 повторів, тільки для `AppError` з типом `network` |

`QueryClientProvider` підключений у `main.tsx`.

## Поняття

| Термін | Значення |
| --- | --- |
| `queryKey` | адреса запису в кеші |
| `queryFn` | функція, що завантажує дані |
| `staleTime` | скільки часу дані вважаються актуальними |
| invalidation | позначає дані застарілими; запити, що зараз на екрані, виконуються одразу |
| mutation | операція, яка змінює дані |
| `enabled` | чи дозволено виконувати запит |

Застарілі дані перезапитуються при монтуванні компонента, поверненні на вкладку та відновленні
з'єднання. Таймера опитування в проєкті немає.

## Запити

| Хук | Ключ | `staleTime` |
| --- | --- | --- |
| `useAnimals` | `['animals']` | 0 |
| `useAnimal(id)` | `['animals', 'detail', id]` | 0 |
| `useAdminAnimals` | `['animals', 'admin']` | 5 хв |
| `useEvents` | `['events']` | 5 хв |
| `useMyAdoptionRequests` | `['adoption-requests', userId]` | 0 |
| `useMyAdoptionRequestsWithAnimal` | `['adoption-requests', userId, 'with-animal']` | 5 хв |
| `useAdminRequests` | `['adoption-requests', 'admin']` | 0 |
| `useMySponsorships` | `['sponsorships', userId]` | 5 хв |
| `useNotifications` | `['notifications', userId]` | 5 хв |
| `useIsAdmin` | `['admin', 'is-admin', userId]` | 5 хв |

Запити, що залежать від користувача, мають `enabled: Boolean(user)`, а `userId` у ключі розділяє
дані різних акаунтів. Вимкнений запит без даних залишається у стані `pending`, тому `useIsAdmin`
і `useNotifications` враховують наявність користувача в ознаці завантаження.

## Мутації та інвалідація

| Хук | Дія | Інвалідує |
| --- | --- | --- |
| `useCreateAdoptionRequest` | подати заявку | `animals`, `adoption-requests` |
| `useCancelAdoptionRequest` | скасувати заявку | `animals`, `adoption-requests` |
| `useDecideRequest` | рішення адміна | `adoption-requests`, `animals` |
| `useSaveAnimal` | створити чи змінити тварину | `animals` |
| `useSetAnimalArchived` | архівувати чи відновити | `animals` |
| `useSaveEvent`, `useDeleteEvent` | керування подіями | `events` |
| `useCreateSponsorship`, `useCancelSponsorship` | спонсорство | `sponsorships` |
| `useMarkNotificationRead`, `useMarkAllNotificationsRead` | прочитати сповіщення | `notifications` поточного користувача |

Інвалідація виконується в `onSettled`, тобто і після успіху, і після помилки.

Ключі ієрархічні: інвалідація `['animals']` охоплює список, деталі та адмінський список.

## Realtime

`useNotifications` підписується на вставки в таблицю `notifications` з фільтром за `user_id`.
Після події інвалідуються `notifications`, `adoption-requests` та `animals`. Дані з події в кеш
не записуються, вони завантажуються з бази.

Інвалідація мутації діє тільки в браузері, де виконано дію. Інші клієнти дізнаються про зміни
через Realtime (лише отримувач сповіщення) або під час наступного перезапиту.

## Помилки

Репозиторії перетворюють помилки Supabase на `AppError`. Хуки типізовані цим класом, тому
компоненти обирають повідомлення за `error.kind`. У `CatalogPage` та `AnimalDetails` екран
помилки показується лише тоді, коли немає кешованих даних.

## Додавання нового запиту

1. Додайте функцію в `repositories`, помилки перетворюйте через `toAppError`.
2. Опишіть ключі об'єктом `xxxKeys` у відповідному файлі `hooks`.
3. Створіть хук із `useQuery<Data, AppError>`.
4. У мутаціях інвалідуйте всі ключі, дані яких змінюються, включно зі змінами від тригерів.
5. Якщо дані змінює інший користувач і вони мають бути актуальними, задайте `staleTime: 0`.
