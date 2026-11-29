/**
 * Коротке ім'я для шапки: перше слово повного імені або частина електронної адреси до «@».
 */
export function toShortName(name: string): string {
    const firstWord = name.trim().split(/\s+/)[0];

    return firstWord.split('@')[0];
}
