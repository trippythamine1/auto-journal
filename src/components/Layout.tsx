import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="app-shell">
      <nav className="main-nav">
        <div className="nav-inner">
          <span className="nav-brand">AutoJournal</span>
          <div className="nav-links">
            <NavLink to="/" end>
              Обзор
            </NavLink>
            <NavLink to="/records">Журнал</NavLink>
            <NavLink to="/records/new">Добавить запись</NavLink>
            <NavLink to="/analytics">Аналитика</NavLink>
            <NavLink to="/maintenance-plan">Регламент ТО</NavLink>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
