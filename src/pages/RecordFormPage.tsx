import { Link } from 'react-router';

export function RecordFormPage() {
  return (
    <div className="container">
      <h1>Добавление новой записи</h1>
      <p className="subtitle">
        Страница с формой для фиксации нового ТО, заправки, ремонта или покупки страховки.
      </p>
      <div style={{ marginTop: '16px' }}>
        <Link to="/records" className="text-link">
          ← Вернуться в журнал
        </Link>
      </div>
    </div>
  );
}
