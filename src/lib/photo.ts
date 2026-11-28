/** Максимальний розмір фото: 5 МБ. */
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024;

/** Папка у сховищі фото. */
export type PhotoFolder = 'animals' | 'events';

const EXTENSIONS: Readonly<Record<string, string>> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
};

/** Значення атрибута `accept` для поля вибору файлу. */
export const PHOTO_ACCEPT = Object.keys(EXTENSIONS).join(',');

/** Перевіряє тип (JPEG, PNG, WebP) і розмір файлу. Повертає текст помилки або `null`. */
export function validatePhotoFile(file: Pick<File, 'type' | 'size'>): string | null {
    if (!(file.type in EXTENSIONS)) {
        return 'Use a JPEG, PNG or WebP image.';
    }

    if (file.size > PHOTO_MAX_BYTES) {
        return 'The image must be 5 MB or smaller.';
    }

    return null;
}

/**
 * Перевіряє фото у формі. Обраний файл перевіряється завжди. Якщо файл не обрано,
 * а фото обов'язкове, у запису вже має бути збережене фото.
 *
 * @returns Текст помилки або `null`, якщо все гаразд.
 */
export function validatePhoto(
    file: Pick<File, 'type' | 'size'> | null,
    hasCurrentPhoto: boolean,
    isRequired: boolean,
): string | null {
    if (file) {
        return validatePhotoFile(file);
    }

    return isRequired && !hasCurrentPhoto ? 'Choose a photo.' : null;
}

/**
 * Будує унікальний шлях файлу у сховищі: `папка/uuid.розширення`. Унікальність виключає
 * перезапис чужих фото.
 */
export function buildPhotoPath(
    folder: PhotoFolder,
    mimeType: string,
    id: string = crypto.randomUUID(),
): string {
    const extension = EXTENSIONS[mimeType] ?? 'jpg';

    return `${folder}/${id}.${extension}`;
}
