function Toggle({ label, checked, onChange }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            className={checked ? "toggle toggle--on" : "toggle"}
            onClick={() => onChange(!checked)}
        >
            <span className="toggle__track">
                <span className="toggle__thumb" />
            </span>
            {label}
        </button>
    );
}

export default Toggle;
