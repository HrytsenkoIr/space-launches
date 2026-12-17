import { useEffect, useState } from "react";
import { HttpError } from "../api/errors";

const initialResult = { url: null, data: null, error: null };

export function useFetch(url) {
    const [result, setResult] = useState(initialResult);

    useEffect(() => {
        if (!url) {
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
            .then((data) => setResult({ url, data, error: null }))
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setResult({ url, data: null, error });
                }
            });

        return () => controller.abort();
    }, [url]);

    const isCurrent = result.url === url;

    return {
        data: isCurrent ? result.data : null,
        loading: Boolean(url) && !isCurrent,
        error: isCurrent ? result.error : null,
    };
}
