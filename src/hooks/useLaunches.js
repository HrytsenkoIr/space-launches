import { useEffect, useMemo, useState } from "react";
import { HttpError } from "../api/errors";
import { buildLaunchesUrl, toLaunchRow } from "../api/launchLibrary";

const initialResult = { url: null, data: null, error: null };

export function useLaunches({ period, search, limit }) {
    const url = buildLaunchesUrl({ period, search, limit });
    const [result, setResult] = useState(initialResult);

    useEffect(() => {
        const controller = new AbortController();

        fetch(url, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new HttpError(response.status);
                }
                return response.json();
            })
            .then((data) => setResult({ url, data, error: null }))
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setResult({ url, data: null, error });
                }
            });

        return () => controller.abort();
    }, [url]);

    const isCurrent = result.url === url;
    const data = isCurrent ? result.data : null;

    const launches = useMemo(() => (data ? data.results.map(toLaunchRow) : []), [data]);

    return {
        launches,
        total: data?.count ?? 0,
        loading: !isCurrent,
        error: isCurrent ? result.error : null,
    };
}
