import { Link } from 'react-router';
import { mockRecords } from '../data/mockRecords';

export function RecordsPage() {
  return (
    <div className="container">
      <h1>Журнал обслуживания</h1>
      <p className="subtitle">
        Полный список всех операций по автомобилю с переходом к деталям и добавлению новой записи.
      </p>

      <div style={{ margin: '16px 0' }}>
        <Link to="/records/new" className="btn-link">
          + Добавить новую запись
        </Link>
      </div>

      <div className="cards-list">
        {mockRecords.map((item) => (
          <article key={item.id} className="record-card">
            <h3>{item.title}</h3>
            <p className="desc">{item.description}</p>
            <Link to={`/records/${item.id}`} className="text-link">
              Открыть карточку операции →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
