import { DEFAULT_SETTINGS, type QueuedCar, type Settings, type SimState, type Spot } from './types';

export const STORAGE_KEY = 'parking-sim-settings-v7';

export function loadSavedSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function getCurrentMode(time: number, s: Settings): 'normal' | 'rush' {
  if (!s.rushHourEnabled) return 'normal';
  const cycle = s.normalDuration + s.rushDuration;
  return time % cycle < s.normalDuration ? 'normal' : 'rush';
}

function randomStay(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function createInitialSim(s: Settings): SimState {
  const spots: Spot[] = Array.from({ length: s.spotCount }, (_, idx) => ({
    id: idx + 1,
    carId: null,
    remainingSeconds: 0,
    elapsedStay: 0,
  }));

  spots[0] = {
    id: 1,
    carId: 1,
    remainingSeconds: randomStay(s.minStay, s.maxStay),
    elapsedStay: 0,
  };

  const mode = getCurrentMode(0, s);
  return {
    time: 0,
    nextCarId: 2,
    nextArrivalIn: mode === 'rush' ? s.rushInterval : s.normalInterval,
    spots,
    queue: [],
    acceptedCount: 1,
    completedCount: 0,
    entryRejects: 0,
    waitLeaves: 0,
    totalQueueWaitForEntered: 0,
    enteredFromQueueCount: 0,
    maxObservedQueue: 0,
    revenue: 0,
    busySpotSeconds: 0,
  };
}

export function stepSimulation(prev: SimState, s: Settings): SimState {
  if (prev.time >= s.simulationDuration) return prev;

  const nextTime = prev.time + 1;
  let {
    revenue,
    completedCount,
    acceptedCount,
    entryRejects,
    waitLeaves,
    totalQueueWaitForEntered,
    enteredFromQueueCount,
    nextCarId,
  } = prev;

  const spots: Spot[] = prev.spots.map((spot) => {
    if (spot.carId === null) return spot;
    const rem = spot.remainingSeconds - 1;
    const elapsed = spot.elapsedStay + 1;
    if (rem <= 0) {
      revenue += elapsed * s.ratePerSec;
      completedCount += 1;
      return { id: spot.id, carId: null, remainingSeconds: 0, elapsedStay: 0 };
    }
    return { ...spot, remainingSeconds: rem, elapsedStay: elapsed };
  });

  let queue: QueuedCar[] = prev.queue.map((c) => ({
    ...c,
    waitedSeconds: c.waitedSeconds + 1,
  }));

  for (let i = 0; i < spots.length; i += 1) {
    if (spots[i].carId === null && queue.length > 0) {
      const [first, ...rest] = queue;
      queue = rest;
      spots[i] = {
        id: spots[i].id,
        carId: first.id,
        remainingSeconds: randomStay(s.minStay, s.maxStay),
        elapsedStay: 0,
      };
      acceptedCount += 1;
      enteredFromQueueCount += 1;
      totalQueueWaitForEntered += first.waitedSeconds;
    }
  }

  const nextQueue: QueuedCar[] = [];
  for (const car of queue) {
    if (car.waitedSeconds >= s.maxWait) {
      waitLeaves += 1;
    } else {
      nextQueue.push(car);
    }
  }
  queue = nextQueue;

  let nextArrivalIn = prev.nextArrivalIn - 1;
  if (nextArrivalIn <= 0) {
    const arrivingId = nextCarId;
    nextCarId += 1;
    const freeIdx = spots.findIndex((sp) => sp.carId === null);
    if (freeIdx !== -1) {
      spots[freeIdx] = {
        id: spots[freeIdx].id,
        carId: arrivingId,
        remainingSeconds: randomStay(s.minStay, s.maxStay),
        elapsedStay: 0,
      };
      acceptedCount += 1;
    } else if (s.maxQueue > 0 && queue.length < s.maxQueue) {
      queue = [...queue, { id: arrivingId, waitedSeconds: 0 }];
    } else {
      entryRejects += 1;
    }
    const mode = getCurrentMode(nextTime, s);
    nextArrivalIn = mode === 'rush' ? s.rushInterval : s.normalInterval;
  }

  const busyNow = spots.filter((sp) => sp.carId !== null).length;
  return {
    time: nextTime,
    nextCarId,
    nextArrivalIn,
    spots,
    queue,
    acceptedCount,
    completedCount,
    entryRejects,
    waitLeaves,
    totalQueueWaitForEntered,
    enteredFromQueueCount,
    maxObservedQueue: Math.max(prev.maxObservedQueue, queue.length),
    revenue,
    busySpotSeconds: prev.busySpotSeconds + busyNow,
  };
}
