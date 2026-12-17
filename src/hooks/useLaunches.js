import { useMemo } from "react";
import { buildLaunchesUrl, toLaunchRow } from "../api/launchLibrary";
import { useFetch } from "./useFetch";

export function useLaunches({ period, search, limit }) {
    const { data, loading, error } = useFetch(buildLaunchesUrl({ period, search, limit }));

    const launches = useMemo(() => (data ? data.results.map(toLaunchRow) : []), [data]);

    return {
        launches,
        total: data?.count ?? 0,
        loading,
        error,
    };
}
