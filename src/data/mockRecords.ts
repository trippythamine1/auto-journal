import type { ServiceRecord } from '../types/service';

export const CURRENT_MILEAGE = 84500;

export const mockRecords: ServiceRecord[] = [
  {
    id: 'rec-01',
    title: 'Замена масла ДВС и масляного фильтра',
    description: 'Синтетика 5W-30, оригинальный фильтр + шайба сливной пробки',
    category: 'ТО и расходники',
    status: 'completed',
    cost: 6800,
    mileage: 78000,
    nextDueMileage: 85500,
    date: '2026-06-15',
    isWarranty: true,
  },
  {
    id: 'rec-02',
    title: 'Замена передних тормозных колодок',
    description: 'Колодки Sangsin Brake, чистка и смазка направляющих суппортов',
    category: 'Ремонт',
    status: 'completed',
    cost: 4500,
    mileage: 81200,
    nextDueMileage: 110000,
    date: '2026-08-10',
    isWarranty: true,
  },
  {
    id: 'rec-03',
    title: 'Заправка АИ-95 (полный бак)',
    description: 'АЗС Газпромнефть, 46 литров',
    category: 'Топливо',
    status: 'completed',
    cost: 2760,
    mileage: 84100,
    date: '2026-11-28',
    isWarranty: false,
  },
  {
    id: 'rec-04',
    title: 'Полис ОСАГО на 1 год',
    description: 'Электронный полис без ограничений',
    category: 'Документы и страховка',
    status: 'completed',
    cost: 8900,
    mileage: 82000,
    date: '2026-09-05',
    isWarranty: true,
  },
  {
    id: 'rec-05',
    title: 'Замена воздушного и салонного фильтров',
    description: 'Угольный салонный фильтр + воздушный фильтр двигателя',
    category: 'ТО и расходники',
    status: 'planned',
    cost: 2400,
    mileage: 84500,
    nextDueMileage: 85000,
    date: '2026-12-25',
    isWarranty: false,
  },
  {
    id: 'rec-06',
    title: 'Замена тормозной жидкости',
    description: 'DOT-4, полная прокачка системы (пропущен регламент по пробегу)',
    category: 'ТО и расходники',
    status: 'overdue',
    cost: 3100,
    mileage: 84500,
    nextDueMileage: 84000,
    date: '2026-12-10',
    isWarranty: false,
  },
];

export function fetchRecordsMock(): Promise<ServiceRecord[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockRecords.map((item) => ({ ...item })));
    }, 700);
  });
}
