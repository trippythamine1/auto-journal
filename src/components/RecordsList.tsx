import type { ServiceRecord } from '../types/service';

interface RecordsListProps {
  records: ServiceRecord[];
  currentMileage: number;
}

export function getRecordStatus(
  record: ServiceRecord,
  currentMileage: number
): { code: 'overdue' | 'soon' | 'ok'; label: string } {
  if (record.status === 'overdue') {
    return { code: 'overdue', label: 'Просрочено' };
  }
  if (record.nextDueMileage) {
    const remaining = record.nextDueMileage - currentMileage;
    if (remaining <= 0) {
      return { code: 'overdue', label: 'Пора менять' };
    }
    if (remaining <= 1500) {
      return { code: 'soon', label: `Осталось ${remaining} км` };
    }
  }
  return { code: 'ok', label: 'В норме' };
}

export function RecordsList({ records, currentMileage }: RecordsListProps) {
  if (records.length === 0) {
    return <p className="empty-state">Записей об обслуживании пока нет.</p>;
  }

  return (
    <div className="cards-list">
      {records.map((record) => {
        const status = getRecordStatus(record, currentMileage);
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
  );
}
import { getRecordStatus, type ServiceRecord } from '../types/service';

interface RecordsListProps {
  records: ServiceRecord[];
  currentMileage: number;
}

export function RecordsList({ records, currentMileage }: RecordsListProps) {
  if (records.length === 0) {
    return <p className="empty-state">Записей об обслуживании пока нет.</p>;
  }

  return (
    <div className="cards-list">
      {records.map((record) => {
        const status = getRecordStatus(record, currentMileage);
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
  );
}
