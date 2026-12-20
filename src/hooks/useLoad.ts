import { useEffect, useState } from 'react';
import type { HttpError } from '../api/request';

interface LoadState<T> {
  data: T | null;
  error: HttpError | null;
  loading: boolean;
}

export function useLoad<T, K>(
  load: (key: K, signal: AbortSignal) => Promise<T>,
  key: K
) {
  const [state, setState] = useState<LoadState<T>>({
    data: null,
    error: null,
    loading: true,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: null, loading: true });

    async function start() {
      try {
        const data = await load(key, controller.signal);
        if (!controller.signal.aborted) {
          setState({ data, error: null, loading: false });
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setState({
            data: null,
            error: err as HttpError,
            loading: false,
          });
        }
      }
    }

    start();
    return () => controller.abort();
  }, [load, key, attempt]);

  const retry = () => setAttempt((n) => n + 1);
  return { ...state, retry };
}
