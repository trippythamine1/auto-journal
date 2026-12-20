import { Link } from 'react-router';
import { mockRecords } from '../data/mockRecords';
import { usePinned } from '../context/usePinned';
import { ServiceItemCard } from '../components/ServiceItemCard';

export function RecordsPage() {
  const { pinnedIds, addPinned } = usePinned();

  return (
    <div className="container">
      <h1>Журнал обслуживания</h1>
      <p className="subtitle">
        Полный список операций. Выберите важные записи для быстрого контроля.
      </p>

      <div style={{ margin: '16px 0' }}>
        <Link to="/records/new" className="btn-link">
          + Добавить новую запись
        </Link>
      </div>

      <div className="cards-list">
        {mockRecords.map((item) => (
          <ServiceItemCard
            key={item.id}
            record={item}
            isPinned={pinnedIds.includes(item.id)}
            onPin={addPinned}
          />
        ))}
      </div>
    </div>
  );
}
