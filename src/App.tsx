import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { RecordsPage } from './pages/RecordsPage';
import { RecordDetailPage } from './pages/RecordDetailPage';
import { RecordFormPage } from './pages/RecordFormPage';
import { PinnedPage } from './pages/PinnedPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { MaintenancePlanPage } from './pages/MaintenancePlanPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/records" element={<RecordsPage />} />
        <Route path="/records/new" element={<RecordFormPage />} />
        <Route path="/records/:id" element={<RecordDetailPage />} />
        <Route path="/pinned" element={<PinnedPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/maintenance-plan" element={<MaintenancePlanPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
