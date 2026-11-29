import type { NavItem } from './navigation';

// Бічне меню є навігатором каталогу і містить лише комбінації фільтрів. Розділи сайту (Home,
// Events, Gallery, Contacts) розміщені в головному меню.
const SPECIES: readonly { label: string; value: string }[] = [
    { label: 'Dogs', value: 'dog' },
    { label: 'Cats', value: 'cat' },
    { label: 'Other', value: 'other' },
];

function statusGroup(label: string, status: string): NavItem {
    return {
        label,
        to: `/animals?status=${status}`,
        children: SPECIES.map((species) => ({
            label: species.label,
            to: `/animals?status=${status}&species=${species.value}`,
        })),
    };
}

/** Бічне меню на три рівні: «All animals», статус, вид тварини. */
export const SIDE_NAV: readonly NavItem[] = [
    {
        label: 'All animals',
        to: '/animals',
        children: [
            statusGroup('Available', 'available'),
            statusGroup('Reserved', 'reserved'),
            statusGroup('Adopted', 'adopted'),
        ],
    },
];
