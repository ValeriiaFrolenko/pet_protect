/** Формує посилання `tel:`, прибираючи з номера пробіли та дужки. */
export function toTelHref(phone: string): string {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** Формує посилання `mailto:`. */
export function toMailHref(email: string): string {
    return `mailto:${email.trim()}`;
}

/** Формує посилання на точку на сайті OpenStreetMap. */
export function toOpenStreetMapHref(lat: number, lng: number, zoom = 16): string {
    return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${zoom}/${lat}/${lng}`;
}
