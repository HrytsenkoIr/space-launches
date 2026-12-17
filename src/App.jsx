import { useState } from "react";
import FilteredList from "./components/FilteredList";
import KpiCard from "./components/KpiCard";
import Toggle from "./components/Toggle";
import { MOCK_AGENCIES, MOCK_LAUNCHES } from "./data/mockLaunches";

const MOCK_KPIS = [
    { id: "planned", title: "Запусків заплановано", value: "24", change: 0.12, changeLabel: "до минулого місяця" },
    { id: "agencies", title: "Провайдерів", value: "7" },
    { id: "success", title: "Успішних запусків", value: "93 %", change: -0.02, changeLabel: "до минулого року" },
];

function App() {
    const [isDark, setDark] = useState(false);

    return (
        <div className={isDark ? "app app--dark" : "app"}>
            <div className="container">
                <header className="app-header">
                    <h1 className="app-header__title">Дашборд космічних запусків</h1>
                    <Toggle label="Темна тема" checked={isDark} onChange={setDark} />
                </header>

                <main className="app-main">
                    <section className="kpi-grid">
                        {MOCK_KPIS.map((kpi) => (
                            <KpiCard
                                key={kpi.id}
                                title={kpi.title}
                                value={kpi.value}
                                change={kpi.change}
                                changeLabel={kpi.changeLabel}
                            />
                        ))}
                    </section>

                    <FilteredList items={MOCK_LAUNCHES} agencies={MOCK_AGENCIES} />
                </main>
            </div>
        </div>
    );
}

export default App;
