import type { HttpError } from '../api/request';

interface RequestErrorProps {
  error: HttpError;
  onRetry: () => void;
}

export function RequestError({ error, onRetry }: RequestErrorProps) {
  const message =
    error.status === 404
      ? 'Запись не найдена на сервере (HTTP 404)'
      : 'Не удалось загрузить данные с сервера';

  return (
    <section className="urgent-section" role="alert">
      <h2>Ошибка загрузки</h2>
      <p>{message}</p>
      <button type="button" className="btn-pin" onClick={onRetry}>
        Повторить
      </button>
    </section>
  );
}
