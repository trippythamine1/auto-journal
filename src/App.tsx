import { useEffect, useState } from 'react';
import { type Settings } from './parking/types';
import { createInitialSim, getCurrentMode, loadSavedSettings, stepSimulation } from './parking/simEngine';
import { SettingsTab } from './parking/SettingsTab';
import './App.css';

export function App() {
  const [tab, setTab] = useState<'parking' | 'results' | 'settings'>('parking');
  const [savedSettings, setSavedSettings] = useState<Settings>(loadSavedSettings);
  const [activeSettings, setActiveSettings] = useState<Settings>(loadSavedSettings);
  const [sim, setSim] = useState(() => createInitialSim(savedSettings));
  const [isRunning, setIsRunning] = useState(true);

  const isFinished = sim.time >= activeSettings.simulationDuration;

  useEffect(() => {
    if (!isRunning || isFinished) return;
    const id = window.setInterval(() => {
      setSim((prev) => stepSimulation(prev, activeSettings));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, isFinished, activeSettings]);

  function startNewSim() {
    setActiveSettings(savedSettings);
    setSim(createInitialSim(savedSettings));
    setIsRunning(true);
  }

  const mode = getCurrentMode(sim.time, activeSettings);
  const busyNow = sim.spots.filter((s) => s.carId !== null).length;
  const unpaidNow = sim.spots.reduce((sum, s) => sum + (s.carId !== null ? s.elapsedStay * activeSettings.ratePerSec : 0), 0);
  const expenses = activeSettings.buildCost * activeSettings.spotCount + activeSettings.maintenanceCost * activeSettings.spotCount * sim.time;
  const profit = sim.revenue - expenses;
  const loadPct = sim.time > 0 ? Math.round((sim.busySpotSeconds / (sim.time * activeSettings.spotCount)) * 100) : 0;
  const avgWait = sim.enteredFromQueueCount > 0 ? (sim.totalQueueWaitForEntered / sim.enteredFromQueueCount).toFixed(1) : '0.0';

  return (
    <div className="app-shell">
      <nav className="main-nav">
        <div className="nav-inner">
          <span className="nav-brand">Парковочный сервис</span>
          <div className="nav-links">
            <button type="button" className={`nav-tab ${tab === 'parking' ? 'active' : ''}`} onClick={() => setTab('parking')}>Парковка</button>
            <button type="button" className={`nav-tab ${tab === 'results' ? 'active' : ''}`} onClick={() => setTab('results')}>Результаты</button>
            <button type="button" className={`nav-tab ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>Настройки</button>
          </div>
        </div>
      </nav>

      <div className="container">
        <header className="header">
          <div className="header-top">
            <span className={`status ${mode === 'rush' ? 'status-overdue' : 'status-ok'}`}>
              Режим: {mode === 'rush' ? 'Час пик' : 'Обычный режим'}
            </span>
            <span className="mileage-badge">
              Время: {sim.time} / {activeSettings.simulationDuration} сек. {isFinished ? '(Завершено)' : ''}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="button" className="btn-pin" disabled={isFinished} onClick={() => setIsRunning((r) => !r)}>
              {isRunning && !isFinished ? 'Пауза' : 'Продолжить'}
            </button>
            <button type="button" className="btn-pin" onClick={startNewSim}>Новая симуляция</button>
          </div>
        </header>

        {tab === 'parking' && (
          <>
            <section className="stats-grid">
              <div className="stat-card"><span className="stat-label">Занято мест</span><strong className="stat-value">{busyNow} / {activeSettings.spotCount}</strong></div>
              <div className="stat-card"><span className="stat-label">Очередь на въезд</span><strong className="stat-value">{sim.queue.length} / {activeSettings.maxQueue}</strong></div>
              <div className="stat-card"><span className="stat-label">Полученный доход</span><strong className="stat-value">{sim.revenue.toLocaleString()} ₽</strong></div>
            </section>

            <h2>Парковочные места</h2>
            <div className="cards-list" style={{ marginBottom: '24px' }}>
              {sim.spots.map((s) => (
                <article key={s.id} className="record-card">
                  <div className="record-top">
                    <strong>Место №{s.id}</strong>
                    <span className={`status ${s.carId !== null ? 'status-overdue' : 'status-ok'}`}>
                      {s.carId !== null ? `Авто #${s.carId} (осталось ${s.remainingSeconds} сек., накоплено ${s.elapsedStay * activeSettings.ratePerSec} ₽)` : 'Свободно'}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <h2>Очередь на въезд</h2>
            {sim.queue.length === 0 ? <p className="empty-state">Очередь пуста.</p> : (
              <div className="cards-list">
                {sim.queue.map((c, idx) => (
                  <article key={c.id} className="record-card">
                    <div className="record-top">
                      <strong>#{idx + 1} — Автомобиль #{c.id}</strong>
                      <span>Ждёт: {c.waitedSeconds} / {activeSettings.maxWait} сек.</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'results' && (
          <>
            <h2>Финансовые показатели</h2>
            <section className="stats-grid">
              <div className="stat-card"><span className="stat-label">Доход (оплаченные)</span><strong className="stat-value">{sim.revenue.toLocaleString()} ₽</strong></div>
              <div className="stat-card"><span className="stat-label">Затраты</span><strong className="stat-value">{expenses.toLocaleString()} ₽</strong></div>
              <div className="stat-card"><span className="stat-label">Прибыль</span><strong className="stat-value" style={{ color: profit >= 0 ? '#166534' : '#dc2626' }}>{profit.toLocaleString()} ₽</strong></div>
              <div className="stat-card"><span className="stat-label">Неоплачено (на парковке)</span><strong className="stat-value">{unpaidNow.toLocaleString()} ₽</strong></div>
            </section>

            <h2>Статистика потока и очереди</h2>
            <section className="stats-grid">
              <div className="stat-card"><span className="stat-label">Принято / Завершили</span><strong className="stat-value">{sim.acceptedCount} / {sim.completedCount}</strong></div>
              <div className="stat-card"><span className="stat-label">Загруженность</span><strong className="stat-value">{loadPct}%</strong></div>
              <div className="stat-card"><span className="stat-label">Отказы / Уходы по времени</span><strong className="stat-value warning">{sim.entryRejects} / {sim.waitLeaves}</strong></div>
              <div className="stat-card"><span className="stat-label">Среднее ожидание (заехавшие)</span><strong className="stat-value">{avgWait} сек.</strong></div>
              <div className="stat-card"><span className="stat-label">Макс. длина очереди</span><strong className="stat-value">{sim.maxObservedQueue}</strong></div>
              <div className="stat-card"><span className="stat-label">Осталось (места / очередь)</span><strong className="stat-value">{busyNow} / {sim.queue.length}</strong></div>
            </section>
          </>
        )}

        {tab === 'settings' && <SettingsTab savedSettings={savedSettings} onSaveSettings={setSavedSettings} />}
      </div>
    </div>
  );
}

export default App;
