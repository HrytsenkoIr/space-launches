function Counter({ label, value, min, max, step = 1, defaultValue, onChange }) {
    return (
        <div className="counter">
            <span className="counter__label">{label}</span>
            <button type="button" onClick={() => onChange(value - step)} disabled={value - step < min} aria-label="Зменшити">
                −
            </button>
            <output className="counter__value">{value}</output>
            <button type="button" onClick={() => onChange(value + step)} disabled={value + step > max} aria-label="Збільшити">
                +
            </button>
            <button type="button" onClick={() => onChange(defaultValue)} disabled={value === defaultValue}>
                Скинути
            </button>
        </div>
    );
}

export default Counter;
