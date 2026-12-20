import { CURRENT_MILEAGE, mockRecords } from './data/mockRecords';
import type { ServiceRecord } from './types/service';
import './App.css';

function getComputedStatus(record: ServiceRecord): {
  code: 'overdue' | 'soon' | 'ok';
  label: string;
} {
  if (record.status === 'overdue') {
    return { code: 'overdue', label: 'Просрочено' };
  }
  if (record.nextDueMileage) {
    const remaining = record.nextDueMileage - CURRENT_MILEAGE;
    if (remaining <= 0) {
      return { code: 'overdue', label: 'Пора менять' };
    }
    if (remaining <= 1500) {
      return { code: 'soon', label: `Осталось ${remaining} км` };
    }
  }
  return { code: 'ok', label: 'В норме' };
}

export function App() {
  const totalCost = mockRecords.reduce((sum, item) => sum + item.cost, 0);
  const urgentRecords = mockRecords.filter(
    (item) => getComputedStatus(item).code !== 'ok'
  );

  return (
    <div className="container">
      <header className="header">
        <h1>AutoJournal — Учёт обслуживания авто</h1>
        <p className="subtitle">Текущий пробег: {CURRENT_MILEAGE.toLocaleString()} км</p>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Всего записей</span>
          <strong className="stat-value">{mockRecords.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Общие расходы</span>
          <strong className="stat-value">{totalCost.toLocaleString()} ₽</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Требуют внимания</span>
          <strong className="stat-value warning">{urgentRecords.length}</strong>
        </div>
      </section>

      {urgentRecords.length > 0 && (
        <section className="urgent-section">
          <h2>Ближайшие и просроченные работы</h2>
          <ul>
            {urgentRecords.map((item) => {
              const status = getComputedStatus(item);
              return (
                <li key={item.id}>
                  <strong>{item.title}</strong> — {status.label}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="records-section">
        <h2>Журнал операций</h2>
        <div className="cards-list">
          {mockRecords.map((record) => {
            const status = getComputedStatus(record);
            return (
              <article key={record.id} className="record-card">
                <div className="record-top">
                  <span className="badge">{record.category}</span>
                  <span className={`status status-${status.code}`}>
                    {status.label}
                  </span>
                </div>
                <h3>{record.title}</h3>
                <p className="desc">{record.description}</p>
                <div className="record-meta">
                  <span>Дата: {record.date}</span>
                  <span>Пробег: {record.mileage.toLocaleString()} км</span>
                  <strong>{record.cost.toLocaleString()} ₽</strong>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default App;
