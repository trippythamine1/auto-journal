import { useState, type FormEvent } from 'react';
import { DEFAULT_SETTINGS, type Settings } from './types';
import { STORAGE_KEY } from './simEngine';

interface SettingsTabProps {
  savedSettings: Settings;
  onSaveSettings: (s: Settings) => void;
}

export function SettingsTab({ savedSettings, onSaveSettings }: SettingsTabProps) {
  const [draft, setDraft] = useState<Settings>(savedSettings);
  const [error, setError] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  function setNum(field: keyof Settings, value: string) {
    setDraft((prev) => ({ ...prev, [field]: Number(value) }));
  }

  function validate(s: Settings): string | null {
    const ints: [number, string][] = [
      [s.spotCount, 'Количество мест'],
      [s.minStay, 'Мин. время стоянки'],
      [s.maxStay, 'Макс. время стоянки'],
      [s.maxWait, 'Макс. время ожидания'],
      [s.normalDuration, 'Длительность обычного режима'],
      [s.normalInterval, 'Интервал в обычном режиме'],
      [s.rushDuration, 'Длительность часа пик'],
      [s.rushInterval, 'Интервал в час пик'],
      [s.simulationDuration, 'Продолжительность моделирования'],
    ];
    for (const [v, label] of ints) {
      if (!Number.isInteger(v) || v <= 0) return `«${label}» должно быть целым числом > 0.`;
    }
    if (!Number.isInteger(s.maxQueue) || s.maxQueue < 0) return 'Длина очереди >= 0.';
    if (s.minStay > s.maxStay) return 'Мин. время стоянки не должно превышать макс.';
    if (s.buildCost < 0 || s.maintenanceCost < 0 || s.ratePerSec < 0) {
      return 'Денежные значения не могут быть отрицательными.';
    }
    return null;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err = validate(draft);
    if (err) {
      setError(err);
      setMessage('');
      return;
    }
    setError('');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    onSaveSettings(draft);
    setMessage('Сохранено! Нажмите «Новая симуляция» сверху, чтобы применить.');
  }

  function handleReset() {
    setDraft(DEFAULT_SETTINGS);
    localStorage.removeItem(STORAGE_KEY);
    onSaveSettings(DEFAULT_SETTINGS);
    setError('');
    setMessage('Сброшено к исходным значениям.');
  }

  return (
    <section className="record-card">
      <h2>Настройки симуляции</h2>
      <p className="desc">Сохраняются между запусками и применяются при новой симуляции.</p>
      {error && <div className="urgent-section">{error}</div>}
      {message && <div className="status status-ok" style={{ display: 'block', marginBottom: '12px', padding: '10px' }}>{message}</div>}

      <form className="settings-form" onSubmit={handleSubmit}>
        <label>Количество мест:<input type="number" value={draft.spotCount} onChange={(e) => setNum('spotCount', e.target.value)} /></label>
        <label>Мин. стоянка (сек.):<input type="number" value={draft.minStay} onChange={(e) => setNum('minStay', e.target.value)} /></label>
        <label>Макс. стоянка (сек.):<input type="number" value={draft.maxStay} onChange={(e) => setNum('maxStay', e.target.value)} /></label>
        <label>Создание места (₽):<input type="number" value={draft.buildCost} onChange={(e) => setNum('buildCost', e.target.value)} /></label>
        <label>Содержание места (₽/сек.):<input type="number" value={draft.maintenanceCost} onChange={(e) => setNum('maintenanceCost', e.target.value)} /></label>
        <label>Тариф стоянки (₽/сек.):<input type="number" value={draft.ratePerSec} onChange={(e) => setNum('ratePerSec', e.target.value)} /></label>
        <label>Макс. очередь (0 = выкл):<input type="number" value={draft.maxQueue} onChange={(e) => setNum('maxQueue', e.target.value)} /></label>
        <label>Макс. ожидание (сек.):<input type="number" value={draft.maxWait} onChange={(e) => setNum('maxWait', e.target.value)} /></label>
        <label style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" checked={draft.rushHourEnabled} onChange={(e) => setDraft({ ...draft, rushHourEnabled: e.target.checked })} />
          Включить часы пик
        </label>
        <label>Обычный режим (сек.):<input type="number" value={draft.normalDuration} onChange={(e) => setNum('normalDuration', e.target.value)} /></label>
        <label>Интервал обычный (сек.):<input type="number" value={draft.normalInterval} onChange={(e) => setNum('normalInterval', e.target.value)} /></label>
        <label>Час пик (сек.):<input type="number" value={draft.rushDuration} onChange={(e) => setNum('rushDuration', e.target.value)} /></label>
        <label>Интервал час пик (сек.):<input type="number" value={draft.rushInterval} onChange={(e) => setNum('rushInterval', e.target.value)} /></label>
        <label>Время симуляции (сек.):<input type="number" value={draft.simulationDuration} onChange={(e) => setNum('simulationDuration', e.target.value)} /></label>
        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
          <button type="submit" className="btn-pin">Сохранить</button>
          <button type="button" className="btn-remove" onClick={handleReset}>Сбросить</button>
        </div>
      </form>
    </section>
  );
}
