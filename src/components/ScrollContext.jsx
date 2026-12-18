import { createContext, useContext } from 'react';

export const ScrollContext = createContext({
  progress: 0,
  showBackToTop: false,
  activeId: '',
});

export function useScrollContext() {
  return useContext(ScrollContext);
}
