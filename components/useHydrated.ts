import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// False on the server and while React hydrates, true afterwards. Forms wait for
// this because password managers (LastPass) add elements beside inputs before
// hydration, which React reports as an error.
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
