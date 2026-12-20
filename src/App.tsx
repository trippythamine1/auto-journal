import { useEffect, useState } from 'react';
import './App.css';

interface ParkingSpot {
  id: number;
  remainingSeconds: number;
}

const INITIAL_SPOTS = 3;
const EXTRA_SPOT_COST = 100;
const MAINTENANCE_COST_PER_SEC = 20;
const REVENUE_PER_CAR = 300;

export function App() {
  const [spots, setSpots] = useState<ParkingSpot[]>([
    { id: 1, remainingSeconds: 0 },
    { id: 2, remainingSeconds: 0 },
    { id: 3, remainingSeconds: 0 },
  ]);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [servedCount, setServedCount] = useState<number>(0);
  const [rejectedCount, setRejectedCount] = useState<number>(0);
  const [busySpotSeconds, setBusySpotSeconds] = useState<number>(0);
  const [buildExpenses, setBuildExpenses] = useState<number>(0);

  useEffect(() => {
    if (!isRunning) return;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((sec) => sec + 1);

      setSpots((prevSpots) => {
        const decremented = prevSpots.map((spot) => ({
          ...spot,
          remainingSeconds: Math.max(0, spot.remainingSeconds - 1),
        }));

        const freeIndex = decremented.findIndex(
          (spot) => spot.remainingSeconds === 0
        );

        let updatedSpots = decremented;

        if (freeIndex !== -1) {
          const stayDuration = Math.floor(Math.random() * 6) + 5;
          updatedSpots = decremented.map((spot, idx) =>
            idx === freeIndex
              ? { ...spot, remainingSeconds: stayDuration }
              : spot
          );
          setServedCount((c) => c + 1);
        } else {
          setRejectedCount((c) => c + 1);
        }

        const currentlyBusy = updatedSpots.filter(
          (s) => s.remainingSeconds > 0
        ).length;
        setBusySpotSeconds((total) => total + currentlyBusy);

        return updatedSpots;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isRunning]);

  function handleAddSpot() {
    setSpots((prev) => [...prev, { id: prev.length + 1, remainingSeconds: 0 }]);
    setBuildExpenses((prev) => prev + EXTRA_SPOT_COST);
  }

  function handleReset() {
    setIsRunning(false);
    setSpots([
      { id: 1, remainingSeconds: 0 },
      { id: 2, remainingSeconds: 0 },
      { id: 3, remainingSeconds: 0 },
    ]);
    setElapsedSeconds(0);
    setServedCount(0);
    setRejectedCount(0);
    setBusySpotSeconds(0);
    setBuildExpenses(0);
  }

  const totalCapacitySeconds = elapsedSeconds * spots.length;
  const loadPercent =
    totalCapacitySeconds > 0
      ? Math.round((busySpotSeconds / totalCapacitySeconds) * 100)
      : 0;

  const revenue = servedCount * REVENUE_PER_CAR;
  const maintenanceExpenses =
    spots.length * MAINTENANCE_COST_PER_SEC * elapsedSeconds;
  const totalExpenses = buildExpenses + maintenanceExpenses;
  const netProfit = revenue - totalExpenses;

  return (
    <div className="container">
      <header className="header">
        <h1>Симуляция парковочного сервиса</h1>
        <p className="subtitle">
          Время работы: {elapsedSeconds} сек. • Всего мест: {spots.length} (базовых: {INITIAL_SPOTS})
        </p>
      </header>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn-pin"
          onClick={() => setIsRunning((r) => !r)}
        >
          {isRunning ? 'Пауза' : 'Продолжить'}
        </button>
        <button type="button" className="btn-pin" onClick={handleAddSpot}>
          + Добавить место (+100 ₽)
        </button>
        <button type="button" className="btn-remove" onClick={handleReset}>
          Сбросить
        </button>
      </div>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Обслужено машин</span>
          <strong className="stat-value">{servedCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Отказов</span>
          <strong className="stat-value warning">{rejectedCount}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Загруженность</span>
          <strong className="stat-value">{loadPercent}%</strong>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Доход (300 ₽/авто)</span>
          <strong className="stat-value">{revenue.toLocaleString()} ₽</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Затраты (содержание + постройка)</span>
          <strong className="stat-value">{totalExpenses.toLocaleString()} ₽</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Чистая прибыль</span>
          <strong
            className="stat-value"
            style={{ color: netProfit >= 0 ? '#166534' : '#dc2626' }}
          >
            {netProfit.toLocaleString()} ₽
          </strong>
        </div>
      </section>

      <section className="records-section">
        <h2>Статус парковочных мест</h2>
        <div className="cards-list">
          {spots.map((spot) => {
            const isBusy = spot.remainingSeconds > 0;
            return (
              <article key={spot.id} className="record-card">
                <div className="record-top">
                  <strong>Парковочное место №{spot.id}</strong>
                  <span className={`status ${isBusy ? 'status-overdue' : 'status-ok'}`}>
                    {isBusy
                      ? `Занято (осталось ${spot.remainingSeconds} сек.)`
                      : 'Свободно'}
                  </span>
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
