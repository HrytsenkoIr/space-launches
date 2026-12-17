import { EMPTY_VALUE, formatLaunchDate, formatNumber } from "./format";

export function getAgencies(launches) {
    const agenciesById = new Map();

    launches.forEach(({ agency }) => {
        if (agency && !agenciesById.has(agency.id)) {
            agenciesById.set(agency.id, agency);
        }
    });

    return [...agenciesById.values()].toSorted((a, b) => a.name.localeCompare(b.name, "uk"));
}

function findNextLaunch(launches) {
    return launches
        .filter((launch) => !launch.isFinished && launch.net)
        .reduce((next, launch) => (!next || launch.net.getTime() < next.net.getTime() ? launch : next), null);
}

function findLatestLaunch(launches) {
    return launches
        .filter((launch) => launch.isFinished && launch.net)
        .reduce((latest, launch) => (!latest || launch.net.getTime() > latest.net.getTime() ? launch : latest), null);
}

function getRelativeChange(current, previous) {
    if (current === null || previous === null || previous === 0) {
        return null;
    }
    return (current - previous) / previous;
}

function formatYearToDateValue({ count, loading, error }) {
    if (loading) {
        return "…";
    }
    if (error || count === null) {
        return EMPTY_VALUE;
    }
    return formatNumber(count);
}

export function buildLaunchKpis({ launches, total, period, agencies, yearToDate }) {
    const isUpcoming = period === "upcoming";
    const keyLaunch = isUpcoming ? findNextLaunch(launches) : findLatestLaunch(launches);

    return [
        {
            id: "total",
            title: "Усього за фільтрами",
            value: formatNumber(total),
        },
        {
            id: "key-launch",
            title: isUpcoming ? "Найближчий запуск" : "Останній запуск",
            value: keyLaunch ? formatLaunchDate(keyLaunch.net, keyLaunch.netPrecision) : EMPTY_VALUE,
        },
        {
            id: "agencies",
            title: "Провайдерів у вибірці",
            value: formatNumber(agencies.length),
        },
        {
            id: "year-to-date",
            title: `Запусків у ${yearToDate.year} (з 1 січня)`,
            value: formatYearToDateValue(yearToDate),
            change: getRelativeChange(yearToDate.count, yearToDate.previousCount),
            changeLabel: `до ${yearToDate.year - 1} за той самий період`,
        },
    ];
}
