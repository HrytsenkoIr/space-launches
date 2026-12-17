import { Controller, useFormContext } from "react-hook-form";
import { LIMIT_OPTIONS, PERIOD_OPTIONS } from "../config/filters";

function FiltersForm() {
    const { control, reset } = useFormContext();

    return (
        <form className="card filters" onSubmit={(event) => event.preventDefault()}>
            <label className="field field--wide">
                <span>Пошук</span>
                <Controller
                    name="search"
                    control={control}
                    render={({ field }) => (
                        <input {...field} type="search" placeholder="Місія, ракета або провайдер" />
                    )}
                />
            </label>

            <label className="field">
                <span>Період</span>
                <Controller
                    name="period"
                    control={control}
                    render={({ field }) => (
                        <select {...field}>
                            {PERIOD_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    )}
                />
            </label>

            <label className="field">
                <span>Кількість</span>
                <Controller
                    name="limit"
                    control={control}
                    render={({ field }) => (
                        <select {...field} onChange={(event) => field.onChange(Number(event.target.value))}>
                            {LIMIT_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    )}
                />
            </label>

            <button type="button" className="filters__reset" onClick={() => reset()}>
                Скинути фільтри
            </button>
        </form>
    );
}

export default FiltersForm;
