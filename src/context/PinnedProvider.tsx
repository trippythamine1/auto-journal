import { useState, type ReactNode } from 'react';
import { PinnedContext } from './PinnedContext';

export function PinnedProvider({ children }: { children: ReactNode }) {
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);

  function addPinned(id: string) {
    setPinnedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function removePinned(id: string) {
    setPinnedIds((prev) => prev.filter((item) => item !== id));
  }

  return (
    <PinnedContext value={{ pinnedIds, addPinned, removePinned }}>
      {children}
    </PinnedContext>
  );
}
