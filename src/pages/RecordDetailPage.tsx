import { Link, useParams } from 'react-router';
import { getRecordById } from '../api/recordsApi';
import { useLoad } from '../hooks/useLoad';
import { usePinned } from '../context/usePinned';
import { ServiceItemCard } from '../components/ServiceItemCard';
import { RequestError } from '../components/RequestError';

export function RecordDetailPage() {
  const { id = '' } = useParams();
  const { pinnedIds, addPinned } = usePinned();
  const { data: record, loading, error, retry } = useLoad(getRecordById, id);

  return (
    <div className="container">
      <h1>Детальная карточка операции</h1>

      {loading && <div className="loading-box">Загрузка...</div>}
      {error && <RequestError error={error} onRetry={retry} />}
      {!loading && !error && record && (
        <>
          <p className="subtitle">
            Пробег: {record.mileage.toLocaleString()} км • Дата: {record.date}
          </p>
          <div style={{ marginTop: '16px' }}>
            <ServiceItemCard
              record={record}
              isPinned={pinnedIds.includes(record.id)}
              onPin={addPinned}
            />
          </div>
        </>
      )}

      <div style={{ marginTop: '16px' }}>
        <Link to="/records" className="text-link">
          ← Назад к списку операций
        </Link>
      </div>
    </div>
  );
}
