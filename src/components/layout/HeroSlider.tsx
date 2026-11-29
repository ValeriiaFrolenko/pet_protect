import { HERO_SLIDES } from '../../app/heroSlides';
import { useSlider } from '../../hooks/useSlider';
import { HeroSlideView } from './HeroSlideView';
import { SliderControls } from './SliderControls';

/**
 * Слайдер у шапці сайту з автопрокручуванням. Логіка (поточний індекс, пауза, таймер) міститься в
 * хуку `useSlider`, слайди рендерить `HeroSlideView`, елементи керування `SliderControls`.
 *
 * @param id - Ідентифікатор для атрибута `aria-controls` кнопки приховування банера.
 */
export function HeroSlider({ id }: { id: string }) {
    const count = HERO_SLIDES.length;
    const slider = useSlider(count);

    if (count === 0) {
        return null;
    }

    return (
        <section
            id={id}
            className="slider"
            aria-roledescription="carousel"
            aria-label="Featured"
            {...slider.containerProps}
        >
            <div className="slider__viewport">
                <div
                    className="slider__track"
                    style={{ transform: `translateX(-${slider.index * 100}%)` }}
                    // Під час автопрокручування скрінрідер не озвучує зміну слайдів.
                    aria-live={slider.isAutoplaying ? 'off' : 'polite'}
                >
                    {HERO_SLIDES.map((slide, slideIndex) => (
                        <HeroSlideView
                            key={slide.id}
                            slide={slide}
                            position={slideIndex + 1}
                            count={count}
                            isActive={slideIndex === slider.index}
                            isFirst={slideIndex === 0}
                        />
                    ))}
                </div>
            </div>

            {count > 1 && (
                <SliderControls
                    count={count}
                    index={slider.index}
                    isUserPaused={slider.isUserPaused}
                    canPause={slider.canPause}
                    onShift={slider.shift}
                    onSelect={slider.setIndex}
                    onTogglePause={slider.toggleUserPause}
                />
            )}
        </section>
    );
}
