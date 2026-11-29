// jsdom не реалізує методи модального режиму елемента <dialog>.
export function stubDialog(): void {
    HTMLDialogElement.prototype.showModal = function showModal() {
        this.open = true;
    };
    HTMLDialogElement.prototype.close = function close() {
        this.open = false;
    };
}
