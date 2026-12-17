import { useState } from "react";
import { buildLaunchCountUrl } from "../api/launchLibrary";
import { useFetch } from "./useFetch";

function getYearToDateRanges(today) {
    const year = today.getUTCFullYear();
    const month = today.getUTCMonth();
    const day = today.getUTCDate();

    return {
        year,
        current: {
            from: new Date(Date.UTC(year, 0, 1)),
            to: new Date(Date.UTC(year, month, day)),
        },
        previous: {
            from: new Date(Date.UTC(year - 1, 0, 1)),
            to: new Date(Date.UTC(year - 1, month, day)),
        },
    };
}

export function useYearToDateLaunches() {
    const [ranges] = useState(() => getYearToDateRanges(new Date()));

    const current = useFetch(buildLaunchCountUrl(ranges.current));
    const previous = useFetch(buildLaunchCountUrl(ranges.previous));

    return {
        year: ranges.year,
        count: current.data?.count ?? null,
        previousCount: previous.data?.count ?? null,
        loading: current.loading || previous.loading,
        error: current.error ?? previous.error,
    };
}
