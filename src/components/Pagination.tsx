import { getPageItems } from '../lib/pagination';

interface PaginationProps {
    /** Номер поточної сторінки, починаючи з 1. */
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}

/**
 * Посторінкова навігація: «Prev», номери з пропусками («…») та «Next». Якщо сторінка одна,
 * компонент не відображається. Кожен номер має підпис «Page N» для скрінрідерів, поточна сторінка
 * позначена `aria-current="page"`.
 */
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav className="pagination" aria-label="Pagination">
            <button
                type="button"
                className="button"
                disabled={page <= 1}
                onClick={() => onChange(page - 1)}
            >
                Prev
            </button>

            {getPageItems(page, totalPages).map((item, index) =>
                item === 'gap' ? (
                    <span key={`gap-${index}`} className="pagination__gap">
                        …
                    </span>
                ) : (
                    <button
                        key={item}
                        type="button"
                        className="button button--option"
                        aria-label={`Page ${item}`}
                        aria-current={item === page ? 'page' : undefined}
                        onClick={() => onChange(item)}
                    >
                        {item}
                    </button>
                ),
            )}

            <button
                type="button"
                className="button"
                disabled={page >= totalPages}
                onClick={() => onChange(page + 1)}
            >
                Next
            </button>
        </nav>
    );
}
