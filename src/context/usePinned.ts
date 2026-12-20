import { useContext } from 'react';
import { PinnedContext } from './PinnedContext';

export function usePinned() {
  const value = useContext(PinnedContext);
  if (value === null) {
    throw new Error('usePinned должен использоваться внутри PinnedProvider');
  }
  return value;
}
