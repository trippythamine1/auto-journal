import { NavLink, Outlet } from 'react-router';
import { usePinned } from '../context/usePinned';

export function Layout() {
  const { pinnedIds } = usePinned();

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
            <NavLink to="/pinned">Важное: {pinnedIds.length}</NavLink>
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
