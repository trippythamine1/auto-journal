export type ServiceCategory =
  | 'ТО и расходники'
  | 'Ремонт'
  | 'Топливо'
  | 'Документы и страховка';

export type RecordStatus = 'completed' | 'planned' | 'overdue';

export interface ServiceRecord {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  status: RecordStatus;
  cost: number;
  mileage: number;
  nextDueMileage?: number;
  date: string;
  isWarranty: boolean;
}
