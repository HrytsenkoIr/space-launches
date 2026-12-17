import { useState } from "react";
import { formatLaunchDate, formatValue } from "../utils/format";
import Counter from "./Counter";

const DEFAULT_VISIBLE_COUNT = 5;

function FilteredList({ items, agencies }) {
    const [agencyId, setAgencyId] = useState(null);
    const [visibleCount, setVisibleCount] = useState(DEFAULT_VISIBLE_COUNT);

    const selectedAgencyId = agencies.some(({ id }) => id === agencyId) ? agencyId : null;
    const filteredItems =
        selectedAgencyId === null ? items : items.filter((item) => item.agency?.id === selectedAgencyId);
    const shownCount = Math.min(visibleCount, filteredItems.length);
    const visibleItems = filteredItems.slice(0, shownCount);

    const handleAgencyChange = (event) => {
        const { value } = event.target;
        setAgencyId(value === "" ? null : Number(value));
    };

    return (
        <section className="card">
            <h2>Запуски за провайдером</h2>

            <div className="toolbar">
                <label className="field">
                    <span>Провайдер</span>
                    <select value={selectedAgencyId ?? ""} onChange={handleAgencyChange}>
                        <option value="">Усі провайдери</option>
                        {agencies.map((agency) => (
                            <option key={agency.id} value={agency.id}>
                                {agency.name}
                            </option>
                        ))}
                    </select>
                </label>

                <Counter
                    label="Показати"
                    value={shownCount}
                    min={1}
                    max={filteredItems.length}
                    defaultValue={Math.min(DEFAULT_VISIBLE_COUNT, filteredItems.length)}
                    onChange={setVisibleCount}
                />
            </div>

            <ul className="launch-list">
                {visibleItems.map((item) => (
                    <li key={item.id}>
                        <span>{item.name}</span>
                        <span className="muted">
                            {formatLaunchDate(item.net, item.netPrecision)} · {formatValue("text", item.status)}
                        </span>
                    </li>
                ))}
            </ul>

            <p className="muted">
                Показано {visibleItems.length} з {filteredItems.length}
            </p>
        </section>
    );
}

export default FilteredList;
