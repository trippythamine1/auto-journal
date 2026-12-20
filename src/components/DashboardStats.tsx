interface DashboardStatsProps {
  totalCount: number;
  totalCost: number;
  urgentCount: number;
}

export function DashboardStats({
  totalCount,
  totalCost,
  urgentCount,
}: DashboardStatsProps) {
  return (
    <section className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Всего записей</span>
        <strong className="stat-value">{totalCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Общие расходы</span>
        <strong className="stat-value">{totalCost.toLocaleString()} ₽</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Требуют внимания</span>
        <strong className="stat-value warning">{urgentCount}</strong>
      </div>
    </section>
  );
}
