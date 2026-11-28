import { Link } from 'react-router-dom';
import type { HeroSlide } from '../../app/heroSlides';

interface HeroSlideViewProps {
    slide: HeroSlide;
    /** Номер слайда для скрінрідерів, від 1. */
    position: number;
    count: number;
    /** Видимий слайд. Решта «inert»: недоступні для фокуса і скрінрідера. */
    isActive: boolean;
    /** Перший слайд — це LCP-елемент сторінки, його фото вантажимо з високим пріоритетом. */
    isFirst: boolean;
}

/** Один слайд: підпис із кнопкою дії та смужка фото тварин. */
export function HeroSlideView({ slide, position, count, isActive, isFirst }: HeroSlideViewProps) {
    return (
        <li
            className={`slider__slide slider__slide--${slide.theme}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${position} of ${count}`}
            inert={!isActive}
        >
            <div className="slider__caption">
                <p className="slider__title">{slide.title}</p>
                <Link className="button" to={slide.action.to}>
                    {slide.action.label}
                </Link>
            </div>
            <div className="slider__photos">
                {slide.photos.map((photo) => (
                    <img
                        key={photo}
                        className="slider__photo"
                        src={photo}
                        alt=""
                        width={160}
                        height={120}
                        // Фото неактивних слайдів не конкурують із LCP за канал під час завантаження.
                        loading={isFirst ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={isFirst ? 'high' : 'low'}
                    />
                ))}
            </div>
        </li>
    );
}
