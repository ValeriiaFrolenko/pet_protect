/** Варіант випадного списку або групи чипів: значення для коду і підпис для людини. */
export interface SelectOption<T extends string> {
    value: T;
    label: string;
}

interface SelectFieldProps<T extends string> {
    label: string;
    value: T;
    options: readonly SelectOption<T>[];
    onChange: (value: T) => void;
}

/**
 * Типізоване поле `<select>` з підписом. Узагальнений тип `T` гарантує, що `onChange`
 * отримує саме одне зі значень `options`, а не довільний рядок.
 */
export function SelectField<T extends string>({
    label,
    value,
    options,
    onChange,
}: SelectFieldProps<T>) {
    return (
        <label className="field">
            <span className="field__label">{label}</span>
            <select
                className="field__control"
                value={value}
                onChange={(event) => onChange(event.target.value as T)}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
