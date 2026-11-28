import { HERO_SLIDES } from '../../app/heroSlides';
import { useSlider } from '../../hooks/useSlider';
import { HeroSlideView } from './HeroSlideView';
import { SliderControls } from './SliderControls';

/**
 * Слайдер у шапці сайту з автопрокруткою. Уся логіка (індекс, пауза, таймер) живе
 * в хуку `useSlider`, окремі слайди — у `HeroSlideView`, кнопки — у `SliderControls`.
 *
 * @param id - Ідентифікатор для `aria-controls` кнопки «сховати банер».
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
                <ul
                    className="slider__track"
                    style={{ transform: `translateX(-${slider.index * 100}%)` }}
                    // Під час автопрокрутки скрінрідер не озвучує зміну слайдів, щоб не набридати.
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
                </ul>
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
