import { AppError, type AppErrorKind } from '../../lib/errors';

type Messages = Readonly<Record<AppErrorKind, string>>;

const SAVE_MESSAGES: Messages = {
    conflict: 'A record with these values already exists.',
    unauthorized: 'You do not have permission to do this.',
    network: 'Network error. Check your connection and try again.',
    not_found: 'This record no longer exists, or you do not have permission to change it.',
    unknown: 'Something went wrong. Please try again later.',
};

const DECISION_MESSAGES: Messages = {
    conflict: 'This request has already been processed.',
    unauthorized: 'You do not have permission to do this.',
    network: 'Network error. Check your connection and try again.',
    not_found: 'This request was already processed or cancelled by the user.',
    unknown: 'Something went wrong. Please try again later.',
};

function pickMessage(messages: Messages, error: unknown): string {
    const kind: AppErrorKind = error instanceof AppError ? error.kind : 'unknown';

    return messages[kind];
}

// Код помилки, яку генерує тригер бази animals_guard_update.
const PENDING_REQUEST_CODE = 'PP001';

function hasCode(error: unknown, code: string): boolean {
    const cause = error instanceof AppError ? error.cause : null;

    return typeof cause === 'object' && cause !== null && 'code' in cause && cause.code === code;
}

/** Повертає повідомлення про помилку збереження, архівування або видалення в адмін-панелі. */
export function describeAdminError(error: unknown): string {
    if (hasCode(error, PENDING_REQUEST_CODE)) {
        return 'This animal has a pending adoption request. Approve or reject it first.';
    }

    return pickMessage(SAVE_MESSAGES, error);
}

/** Повертає повідомлення про помилку ухвалення рішення щодо заявки. */
export function describeDecisionError(error: unknown): string {
    return pickMessage(DECISION_MESSAGES, error);
}
