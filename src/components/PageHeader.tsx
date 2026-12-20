interface PageHeaderProps {
  title: string;
  subtitle: string;
  mileage: number;
}

export function PageHeader({ title, subtitle, mileage }: PageHeaderProps) {
  return (
    <header className="header">
      <div className="header-top">
        <span className="app-badge">AutoJournal • mock-данные</span>
        <span className="mileage-badge">Пробег: {mileage.toLocaleString()} км</span>
      </div>
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
    </header>
  );
}
