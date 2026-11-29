/** Тип помилки застосунку. За ним інтерфейс вибирає повідомлення і чи пропонувати повтор. */
export type AppErrorKind = 'network' | 'unauthorized' | 'conflict' | 'not_found' | 'unknown';

const MESSAGES: Readonly<Record<AppErrorKind, string>> = {
    network: 'Network error',
    unauthorized: 'Access denied',
    conflict: 'Record already exists',
    not_found: 'Record not found',
    unknown: 'Unexpected error',
};

const KIND_BY_CODE: Readonly<Record<string, AppErrorKind>> = {
    '23505': 'conflict',
    P0001: 'conflict',
    PP001: 'conflict',
    PGRST116: 'not_found',
    '42501': 'unauthorized',
};

/**
 * Помилка застосунку з типом `kind`. Усі помилки Supabase перетворюються на неї, тож інтерфейс
 * не залежить від формату відповіді бази.
 */
export class AppError extends Error {
    readonly kind: AppErrorKind;

    constructor(kind: AppErrorKind, cause?: unknown) {
        super(MESSAGES[kind], { cause });
        this.name = 'AppError';
        this.kind = kind;
    }
}

interface SupabaseErrorLike {
    message: string;
    code?: string;
}

/**
 * Перетворює помилку Supabase на `AppError`. Немає коду помилки = запит не дійшов до бази,
 * тобто мережева проблема.
 */
export function toAppError(error: SupabaseErrorLike): AppError {
    if (!error.code) {
        return new AppError('network', error);
    }
    return new AppError(KIND_BY_CODE[error.code] ?? 'unknown', error);
}
