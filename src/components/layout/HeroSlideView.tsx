import { Link } from 'react-router-dom';
import type { HeroSlide } from '../../app/heroSlides';

interface HeroSlideViewProps {
    slide: HeroSlide;
    /** Порядковий номер слайда для скрінрідерів, починаючи з 1. */
    position: number;
    count: number;
    /**
     * Чи видимий слайд. Невидимі слайди отримують `inert` і недоступні для фокуса та скрінрідера.
     */
    isActive: boolean;
    /** Фото першого слайда є кандидатом на LCP, тому завантажується з високим пріоритетом. */
    isFirst: boolean;
}

/** Слайд банера: заголовок, кнопка дії та фотографії тварин. */
export function HeroSlideView({ slide, position, count, isActive, isFirst }: HeroSlideViewProps) {
    return (
        <div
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
                        // Фото інших слайдів не повинні конкурувати з LCP за пропускну здатність.
                        loading={isFirst ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={isFirst ? 'high' : 'low'}
                    />
                ))}
            </div>
        </div>
    );
}
