import { Link, useParams } from 'react-router';
import { mockRecords } from '../data/mockRecords';

export function RecordDetailPage() {
  const { id } = useParams();
  const record = mockRecords.find((item) => item.id === id);

  if (!record) {
    return (
      <div className="container">
        <h1>Запись не найдена</h1>
        <p className="subtitle">Операция с идентификатором «{id}» отсутствует в журнале.</p>
        <Link to="/records" className="text-link">
          ← Вернуться в журнал
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>{record.title}</h1>
      <p className="subtitle">
        Детальная карточка записи обслуживания (ID: {record.id}) — просмотр параметров, пробега и стоимости.
      </p>
      <div className="record-card" style={{ marginTop: '16px' }}>
        <p>{record.description}</p>
        <p>Категория: {record.category}</p>
        <p>Пробег: {record.mileage.toLocaleString()} км</p>
        <p>Стоимость: {record.cost.toLocaleString()} ₽</p>
      </div>
      <div style={{ marginTop: '16px' }}>
        <Link to="/records" className="text-link">
          ← Назад к списку операций
        </Link>
      </div>
    </div>
  );
}
