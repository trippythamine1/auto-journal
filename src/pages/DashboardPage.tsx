import { useEffect, useState } from 'react';
import { CURRENT_MILEAGE, fetchRecordsMock } from '../data/mockRecords';
import { getRecordStatus, type ServiceRecord } from '../types/service';
import { PageHeader } from '../components/PageHeader';
import { DashboardStats } from '../components/DashboardStats';
import { RecordsList, getRecordStatus } from '../components/RecordsList';

export function DashboardPage() {
  const [records, setRecords] = useState<ServiceRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isCancelled = false;

    fetchRecordsMock().then((data) => {
      if (!isCancelled) {
        setRecords(data);
        setIsLoading(false);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  const totalCost = records.reduce((sum, item) => sum + item.cost, 0);
  const urgentRecords = records.filter(
    (item) => getRecordStatus(item, CURRENT_MILEAGE).code !== 'ok'
  );

  return (
    <div className="container">
      <PageHeader
        title="AutoJournal — Обзор обслуживания авто"
        subtitle="Контроль регламентных замен, ремонтов и расходов на автомобиль"
        mileage={CURRENT_MILEAGE}
      />

      {isLoading ? (
        <div className="loading-box">Загрузка...</div>
      ) : (
        <>
          <DashboardStats
            totalCount={records.length}
            totalCost={totalCost}
            urgentCount={urgentRecords.length}
          />

          {urgentRecords.length > 0 && (
            <section className="urgent-section">
              <h2>Ближайшие и просроченные работы</h2>
              <ul>
                {urgentRecords.map((item) => {
                  const status = getRecordStatus(item, CURRENT_MILEAGE);
                  return (
                    <li key={item.id}>
                      <strong>{item.title}</strong> — {status.label}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <section className="records-section">
            <h2>Последние операции</h2>
            <RecordsList records={records} currentMileage={CURRENT_MILEAGE} />
          </section>
        </>
      )}
    </div>
  );
}
