import { useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useNavigate } from "react-router";
import DataState from "../components/DataState";
import FilteredList from "../components/FilteredList";
import FiltersForm from "../components/FiltersForm";
import KpiCard from "../components/KpiCard";
import LaunchTable from "../components/LaunchTable";
import { SEARCH_DEBOUNCE_MS } from "../config/filters";
import { DEFAULT_SORT, LAUNCH_COLUMNS } from "../config/launchColumns";
import { useDebounce } from "../hooks/useDebounce";
import { useLaunches } from "../hooks/useLaunches";
import { useSort } from "../hooks/useSort";
import { useYearToDateLaunches } from "../hooks/useYearToDateLaunches";
import { formatNumber } from "../utils/format";
import { buildLaunchKpis, getAgencies } from "../utils/launchStats";

function HomePage() {
    const navigate = useNavigate();
    const { control } = useFormContext();
    const { search, period, limit } = useWatch({ control });
    const debouncedSearch = useDebounce(search.trim(), SEARCH_DEBOUNCE_MS);

    const { launches, total, loading, error } = useLaunches({ period, limit, search: debouncedSearch });
    const yearToDate = useYearToDateLaunches();
    const { sortedItems, sort, toggleSort } = useSort(launches, LAUNCH_COLUMNS, DEFAULT_SORT);

    const agencies = useMemo(() => getAgencies(launches), [launches]);
    const kpis = buildLaunchKpis({ launches, total, period, agencies, yearToDate });

    const openLaunch = (launch) => navigate(`/launch/${launch.id}`);

    return (
        <>
            <FiltersForm />

            <DataState
                loading={loading}
                error={error}
                isEmpty={launches.length === 0}
                emptyText="За обраними фільтрами запусків не знайдено."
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
                    <LaunchTable
                        columns={LAUNCH_COLUMNS}
                        items={sortedItems}
                        sort={sort}
                        onSort={toggleSort}
                        onRowClick={openLaunch}
                    />
                </section>

                <FilteredList items={launches} agencies={agencies} />
            </DataState>
        </>
    );
}

export default HomePage;
