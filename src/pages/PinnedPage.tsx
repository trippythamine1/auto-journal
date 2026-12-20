import { Link } from 'react-router';
import { mockRecords } from '../data/mockRecords';
import { usePinned } from '../context/usePinned';

export function PinnedPage() {
  const { pinnedIds, removePinned } = usePinned();
  const selectedRecords = mockRecords.filter((item) =>
    pinnedIds.includes(item.id)
  );

  return (
    <div className="container">
      <h1>Важные операции ({pinnedIds.length})</h1>
      <p className="subtitle">
        Закреплённые записи обслуживания из общего состояния приложения.
      </p>

      {selectedRecords.length === 0 ? (
        <div className="record-card" style={{ marginTop: '16px' }}>
          <p className="desc">Список важных операций пуст.</p>
          <Link to="/records" className="text-link">
            Перейти в журнал и выбрать записи →
          </Link>
        </div>
      ) : (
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
