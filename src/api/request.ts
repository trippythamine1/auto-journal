import { BASE_URL } from './config';

export interface HttpError extends Error {
  status?: number;
}

export async function getJSON<T>(
  path: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(BASE_URL + path, { signal });
  if (!response.ok) {
    const error: HttpError = new Error('HTTP ' + response.status);
    error.status = response.status;
    throw error;
  }
  return response.json() as Promise<T>;
}
