import { useEffect, useState } from "react";
import { HttpError } from "../api/errors";

const responseCache = new Map();
const initialResult = { url: null, data: null, error: null };

export function useFetch(url) {
    const [result, setResult] = useState(initialResult);
    const cachedData = url ? responseCache.get(url) : undefined;

    useEffect(() => {
        if (!url || responseCache.has(url)) {
            return;
        }

        const controller = new AbortController();

        fetch(url, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new HttpError(response.status);
                }
                return response.json();
            })
            .then((data) => {
                responseCache.set(url, data);
                setResult({ url, data, error: null });
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setResult({ url, data: null, error });
                }
            });

        return () => controller.abort();
    }, [url]);

    if (cachedData !== undefined) {
        return { data: cachedData, loading: false, error: null };
    }

    const isCurrent = result.url === url;

    return {
        data: isCurrent ? result.data : null,
        loading: Boolean(url) && !isCurrent,
        error: isCurrent ? result.error : null,
    };
}
