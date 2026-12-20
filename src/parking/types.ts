export interface Settings {
  spotCount: number;
  minStay: number;
  maxStay: number;
  buildCost: number;
  maintenanceCost: number;
  ratePerSec: number;
  maxQueue: number;
  maxWait: number;
  rushHourEnabled: boolean;
  normalDuration: number;
  normalInterval: number;
  rushDuration: number;
  rushInterval: number;
  simulationDuration: number;
}

export interface Spot {
  id: number;
  carId: number | null;
  remainingSeconds: number;
  elapsedStay: number;
}

export interface QueuedCar {
  id: number;
  waitedSeconds: number;
}

export interface SimState {
  time: number;
  nextCarId: number;
  nextArrivalIn: number;
  spots: Spot[];
  queue: QueuedCar[];
  acceptedCount: number;
  completedCount: number;
  entryRejects: number;
  waitLeaves: number;
  totalQueueWaitForEntered: number;
  enteredFromQueueCount: number;
  maxObservedQueue: number;
  revenue: number;
  busySpotSeconds: number;
}

export const DEFAULT_SETTINGS: Settings = {
  spotCount: 3,
  minStay: 5,
  maxStay: 10,
  buildCost: 100,
  maintenanceCost: 20,
  ratePerSec: 40,
  maxQueue: 5,
  maxWait: 10,
  rushHourEnabled: true,
  normalDuration: 60,
  normalInterval: 3,
  rushDuration: 30,
  rushInterval: 1,
  simulationDuration: 120,
};
