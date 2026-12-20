import type { ServiceCategory, ServiceRecord } from '../types/service';
import { getJSON } from './request';

interface RawTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const CATEGORIES: ServiceCategory[] = [
  'ТО и расходники',
  'Ремонт',
  'Топливо',
  'Документы и страховка',
];

function toServiceRecord(raw: RawTodo): ServiceRecord {
  const category = CATEGORIES[(raw.id - 1) % CATEGORIES.length];
  return {
    id: String(raw.id),
    title: `Операция №${raw.id}: ${raw.title}`,
    description: raw.completed
      ? 'Плановые работы выполнены и подтверждены по регламенту'
      : 'Запланировано к выполнению на ближайшем визите в сервис',
    category,
    status: raw.completed ? 'completed' : 'planned',
    cost: 1500 + raw.id * 650,
    mileage: 80000 + raw.id * 450,
    nextDueMileage: 90000 + raw.id * 450,
    date: `2026-12-${String((raw.id % 28) + 1).padStart(2, '0')}`,
    isWarranty: raw.completed,
  };
}

export async function getRecords(
  limit = 6,
  signal?: AbortSignal
): Promise<ServiceRecord[]> {
  const payload = await getJSON<RawTodo[]>(`/todos?_limit=${limit}`, signal);
  return payload.map(toServiceRecord);
}

export async function getRecordById(
  id: string,
  signal?: AbortSignal
): Promise<ServiceRecord> {
  const payload = await getJSON<RawTodo>(`/todos/${id}`, signal);
  return toServiceRecord(payload);
}

export async function getPinnedRecords(
  ids: string[],
  signal?: AbortSignal
): Promise<ServiceRecord[]> {
  const result: ServiceRecord[] = [];
  for (const id of ids) {
    result.push(await getRecordById(id, signal));
  }
  return result;
}
