/** Слайд банера: заголовок, кнопка дії, колір фону та фотографії тварин. */
export interface HeroSlide {
    id: string;
    title: string;
    action: { label: string; to: string };
    theme: 'pink' | 'lavender' | 'sun';
    photos: readonly string[];
}

/** Слайди банера в шапці сайту. Щоб додати слайд, додайте об'єкт у цей масив. */
export const HERO_SLIDES: readonly HeroSlide[] = [
    {
        id: 'adopt',
        title: 'Adopt a friend',
        action: { label: 'Find a pet', to: '/animals?status=available' },
        theme: 'pink',
        photos: ['/img/animals/rex.webp', '/img/animals/bella.webp', '/img/animals/max.webp'],
    },
    {
        id: 'events',
        title: 'Meet us in person',
        action: { label: 'See events', to: '/events' },
        theme: 'lavender',
        photos: ['/img/animals/charlie.webp', '/img/animals/daisy.webp', '/img/animals/buddy.webp'],
    },
    {
        id: 'sponsor',
        title: 'Sponsor an animal',
        action: { label: 'Choose an animal', to: '/animals' },
        theme: 'sun',
        photos: ['/img/animals/luna.webp', '/img/animals/milo.webp', '/img/animals/tom.webp'],
    },
];
