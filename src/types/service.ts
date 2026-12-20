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
export function getRecordStatus(
  record: ServiceRecord,
  currentMileage: number
): { code: 'overdue' | 'soon' | 'ok'; label: string } {
  if (record.status === 'overdue') {
    return { code: 'overdue', label: 'Просрочено' };
  }
  if (record.nextDueMileage) {
    const remaining = record.nextDueMileage - currentMileage;
    if (remaining <= 0) {
      return { code: 'overdue', label: 'Пора менять' };
    }
    if (remaining <= 1500) {
      return { code: 'soon', label: `Осталось ${remaining} км` };
    }
  }
  return { code: 'ok', label: 'В норме' };
}
