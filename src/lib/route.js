import { createContext, useContext } from 'react';

export const RouterCtx = createContext({ path: '/', go: () => {} });

/** Current path, go(to) to navigate, and the transition phase. */
export const useRoute = () => useContext(RouterCtx);
