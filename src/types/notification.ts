/** Вид сповіщення: заявку схвалено або відхилено. */
export type NotificationType = 'approved' | 'rejected';

/** Сповіщення користувачу про рішення за заявкою. */
export interface AppNotification {
    id: number;
    animal_id: number;
    type: NotificationType;
    read_at: string | null;
    created_at: string;
    animal: { name: string } | null;
}
