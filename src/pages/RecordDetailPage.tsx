import { Link, useParams } from 'react-router';
import { mockRecords } from '../data/mockRecords';
import { usePinned } from '../context/usePinned';
import { ServiceItemCard } from '../components/ServiceItemCard';

export function RecordDetailPage() {
  const { id } = useParams();
  const { pinnedIds, addPinned } = usePinned();
  const record = mockRecords.find((item) => item.id === id);

  if (!record) {
    return (
      <div className="container">
        <h1>Запись не найдена</h1>
        <p className="subtitle">
          Операция с идентификатором «{id}» отсутствует в журнале.
        </p>
        <Link to="/records" className="text-link">
          ← Вернуться в журнал
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Детальная карточка операции</h1>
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

      <div style={{ marginTop: '16px' }}>
        <Link to="/records" className="text-link">
          ← Назад к списку операций
        </Link>
      </div>
    </div>
  );
}
