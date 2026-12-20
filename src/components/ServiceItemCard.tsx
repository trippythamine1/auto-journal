import { Link } from 'react-router';
import type { ServiceRecord } from '../types/service';

interface ServiceItemCardProps {
  record: ServiceRecord;
  isPinned: boolean;
  onPin: (id: string) => void;
}

export function ServiceItemCard({
  record,
  isPinned,
  onPin,
}: ServiceItemCardProps) {
  return (
    <article className="record-card">
      <div className="record-top">
        <span className="badge">{record.category}</span>
        <strong>{record.cost.toLocaleString()} ₽</strong>
      </div>
      <h3>{record.title}</h3>
      <p className="desc">{record.description}</p>
      <div className="record-meta">
        <Link to={`/records/${record.id}`} className="text-link">
          Открыть карточку →
        </Link>
        <button
          type="button"
          className={isPinned ? 'btn-pinned' : 'btn-pin'}
          disabled={isPinned}
          onClick={() => onPin(record.id)}
        >
          {isPinned ? 'В важном' : 'В важное'}
        </button>
      </div>
    </article>
  );
}
