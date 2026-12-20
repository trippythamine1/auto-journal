import { createContext } from 'react';

export interface PinnedContextValue {
  pinnedIds: string[];
  addPinned: (id: string) => void;
  removePinned: (id: string) => void;
}

export const PinnedContext = createContext<PinnedContextValue | null>(null);
