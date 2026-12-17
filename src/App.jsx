import { useMemo, useState } from "react";
import DataState from "./components/DataState";
import FilteredList from "./components/FilteredList";
import KpiCard from "./components/KpiCard";
import LaunchTable from "./components/LaunchTable";
import Toggle from "./components/Toggle";
import { DEFAULT_SORT, LAUNCH_COLUMNS } from "./config/launchColumns";
import { useLaunches } from "./hooks/useLaunches";
import { useSort } from "./hooks/useSort";
import { formatNumber } from "./utils/format";
import { buildLaunchKpis, getAgencies } from "./utils/launchStats";

const LAUNCH_PARAMS = { period: "upcoming", search: "", limit: 25 };

function App() {
    const [isDark, setDark] = useState(false);

    const { launches, total, loading, error } = useLaunches(LAUNCH_PARAMS);
    const { sortedItems, sort, toggleSort } = useSort(launches, LAUNCH_COLUMNS, DEFAULT_SORT);

    const agencies = useMemo(() => getAgencies(launches), [launches]);
    const kpis = buildLaunchKpis({ launches, total, period: LAUNCH_PARAMS.period, agencies });

    return (
        <div className={isDark ? "app app--dark" : "app"}>
            <div className="container">
                <header className="app-header">
                    <h1 className="app-header__title">Дашборд космічних запусків</h1>
                    <Toggle label="Темна тема" checked={isDark} onChange={setDark} />
                </header>

                <main className="app-main">
                    <DataState
                        loading={loading}
                        error={error}
                        isEmpty={launches.length === 0}
                        emptyText="Запусків не знайдено."
                    >
                        <section className="kpi-grid">
                            {kpis.map((kpi) => (
                                <KpiCard
                                    key={kpi.id}
                                    title={kpi.title}
                                    value={kpi.value}
                                    change={kpi.change}
                                    changeLabel={kpi.changeLabel}
                                />
                            ))}
                        </section>

                        <section className="card">
                            <div className="section-header">
                                <h2>Запуски</h2>
                                <span className="muted">
                                    Показано {formatNumber(launches.length)} з {formatNumber(total)}
                                </span>
                            </div>
                            <LaunchTable columns={LAUNCH_COLUMNS} items={sortedItems} sort={sort} onSort={toggleSort} />
                        </section>

                        <FilteredList items={launches} agencies={agencies} />
                    </DataState>
                </main>
            </div>
        </div>
    );
}

export default App;
