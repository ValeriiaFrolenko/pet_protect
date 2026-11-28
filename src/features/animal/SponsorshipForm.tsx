import { useId, useState, type FormEvent } from 'react';
import { Modal } from '../../components/Modal';
import { useCreateSponsorship } from '../../hooks/useSponsorship';
import { formatMoney } from '../../lib/format';
import type { Animal } from '../../types/animal';
import { describeSponsorshipError } from './errorMessages';

const MIN_AMOUNT = 1;
const MAX_AMOUNT = 10000;
/** Швидкі суми у гривнях: щоб більшість людей обирала одним дотиком. */
const PRESET_AMOUNTS = [100, 250, 500];

/**
 * Кнопка «Sponsor» і модальне вікно з формою щомісячного внеску.
 * Сума перевіряється на клієнті (діапазон), а остаточну перевірку робить база даних.
 */
export function SponsorshipForm({ animal }: { animal: Animal }) {
    const amountId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const [amount, setAmount] = useState('100');
    const createSponsorship = useCreateSponsorship();

    const value = Number(amount);
    const isValid = Number.isFinite(value) && value >= MIN_AMOUNT && value <= MAX_AMOUNT;

    const close = () => setIsOpen(false);

    // Попередня помилка не повинна «прилипати» до наступного відкриття вікна.
    const open = () => {
        createSponsorship.reset();
        setIsOpen(true);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isValid) {
            createSponsorship.mutate(
                { animalId: animal.id, monthlyAmount: value },
                { onSuccess: close },
            );
        }
    };

    return (
        <>
            <button type="button" className="button" onClick={open}>
                Sponsor
            </button>
            <Modal open={isOpen} title={`Sponsor ${animal.name}`} onClose={close}>
                <form className="form" onSubmit={handleSubmit}>
                    <label className="field" htmlFor={amountId}>
                        <span className="field__label">Monthly amount (UAH)</span>
                        <input
                            id={amountId}
                            className="field__control"
                            type="number"
                            min={MIN_AMOUNT}
                            max={MAX_AMOUNT}
                            step={1}
                            value={amount}
                            onChange={(event) => setAmount(event.target.value)}
                        />
                    </label>
                    <div className="amount-presets" role="group" aria-label="Quick amounts">
                        {PRESET_AMOUNTS.map((preset) => (
                            <button
                                key={preset}
                                type="button"
                                className="button button--option"
                                aria-pressed={value === preset}
                                onClick={() => setAmount(String(preset))}
                            >
                                {formatMoney(preset)}
                            </button>
                        ))}
                    </div>
                    <button
                        type="submit"
                        className="button button--primary"
                        disabled={!isValid || createSponsorship.isPending}
                    >
                        {createSponsorship.isPending ? 'Saving...' : 'Become a sponsor'}
                    </button>
                    {createSponsorship.isError && (
                        <p className="form__error" role="alert">
                            {describeSponsorshipError(createSponsorship.error)}
                        </p>
                    )}
                </form>
            </Modal>
        </>
    );
}
