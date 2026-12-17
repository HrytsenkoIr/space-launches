import { useMemo } from "react";
import { buildLaunchUrl, toLaunchDetails } from "../api/launchLibrary";
import { useFetch } from "./useFetch";

const LAUNCH_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function useLaunch(id) {
    const isValidId = LAUNCH_ID_PATTERN.test(id);
    const { data, loading, error } = useFetch(isValidId ? buildLaunchUrl(id) : null);

    const launch = useMemo(() => (data ? toLaunchDetails(data) : null), [data]);
    const notFound = !isValidId || error?.status === 404;

    return {
        launch,
        loading,
        error: notFound ? null : error,
        notFound,
    };
}
