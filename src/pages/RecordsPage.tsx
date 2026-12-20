import { Link } from 'react-router';
import { getRecords } from '../api/recordsApi';
import { useLoad } from '../hooks/useLoad';
import { usePinned } from '../context/usePinned';
import { ServiceItemCard } from '../components/ServiceItemCard';
import { RequestError } from '../components/RequestError';

export function RecordsPage() {
  const { pinnedIds, addPinned } = usePinned();
  const { data: records, loading, error, retry } = useLoad(getRecords, 6);

  return (
    <div className="container">
      <h1>Журнал обслуживания (API)</h1>
      <p className="subtitle">
        Данные загружаются с удалённого сервера. Выберите важные операции для контроля.
      </p>

      <div style={{ margin: '16px 0' }}>
        <Link to="/records/new" className="btn-link">
          + Добавить новую запись
        </Link>
      </div>

      {loading && <div className="loading-box">Загрузка...</div>}
      {error && <RequestError error={error} onRetry={retry} />}
      {!loading && !error && records && records.length === 0 && (
        <p className="empty-state">Записей пока нет</p>
      )}
      {!loading && !error && records && records.length > 0 && (
        <div className="cards-list">
          {records.map((item) => (
            <ServiceItemCard
              key={item.id}
              record={item}
              isPinned={pinnedIds.includes(item.id)}
              onPin={addPinned}
            />
          ))}
        </div>
      )}
    </div>
  );
}
