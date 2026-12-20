import { Link } from 'react-router';
import { getPinnedRecords } from '../api/recordsApi';
import { useLoad } from '../hooks/useLoad';
import { usePinned } from '../context/usePinned';
import { RequestError } from '../components/RequestError';

export function PinnedPage() {
  const { pinnedIds, removePinned } = usePinned();
  const {
    data: selectedRecords,
    loading,
    error,
    retry,
  } = useLoad(getPinnedRecords, pinnedIds);

  return (
    <div className="container">
      <h1>Важные операции ({pinnedIds.length})</h1>
      <p className="subtitle">
        Выбранные записи загружаются с сервера по сохранённым в Context идентификаторам.
      </p>

      {loading && <div className="loading-box">Загрузка...</div>}
      {error && <RequestError error={error} onRetry={retry} />}
      {!loading && !error && selectedRecords && selectedRecords.length === 0 && (
        <div className="record-card" style={{ marginTop: '16px' }}>
          <p className="desc">Список важных операций пуст.</p>
          <Link to="/records" className="text-link">
            Перейти в журнал и выбрать записи →
          </Link>
        </div>
      )}
      {!loading && !error && selectedRecords && selectedRecords.length > 0 && (
        <div className="cards-list" style={{ marginTop: '16px' }}>
          {selectedRecords.map((item) => (
            <article key={item.id} className="record-card">
              <div className="record-top">
                <span className="badge">{item.category}</span>
                <strong>{item.cost.toLocaleString()} ₽</strong>
              </div>
              <h3>{item.title}</h3>
              <p className="desc">{item.description}</p>
              <div className="record-meta">
                <Link to={`/records/${item.id}`} className="text-link">
                  Подробнее →
                </Link>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removePinned(item.id)}
                >
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
