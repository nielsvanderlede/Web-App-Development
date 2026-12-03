import { useState, useEffect } from "react";
import { errorMessage } from "../api/http";

export function useFetch<T>(load: () => Promise<T>, deps: unknown[]) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;

        async function run() {
            setLoading(true);
            setError(null);
            try {
                const result = await load();
                if (!ignore) {
                    setData(result);
                }
            }
            catch (err) {
                console.error(err);
                if (!ignore) {
                    setError(errorMessage(err, "Could not load data."));
                }
            }
            finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        run();

        return () => {
            ignore = true;
        };
        // The linter will complain that transform is a missing dependency,
        // so we add the following line. If you want to fix this,
        // look into useCallback. For now, we skip it.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    return { data, loading, error, setData };
}
