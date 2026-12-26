import { useCallback, useState } from 'react';
import { routeKey, type Route } from './route';

/**
 * History-stack navigation. `navigate` pushes (same-key routes are a
 * no-op so double-clicks and reactive effects don't duplicate entries),
 * `back` pops, `replace` swaps the top entry (tab/section switches that
 * shouldn't grow history).
 */
export function useRoute(initial: Route = { kind: 'dashboard' }) {
  const [stack, setStack] = useState<Route[]>([initial]);
  const route = stack[stack.length - 1];

  const navigate = useCallback((next: Route) => {
    setStack((prev) => {
      const nextKey = routeKey(next);
      if (routeKey(prev[prev.length - 1]) === nextKey) return prev;
      if (prev.length > 1 && routeKey(prev[prev.length - 2]) === nextKey) {
        return prev.slice(0, -1);
      }
      return [...prev, next];
    });
  }, []);

  const replace = useCallback((next: Route) => {
    setStack((prev) => [...prev.slice(0, -1), next]);
  }, []);

  const back = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  return { route, navigate, replace, back, canBack: stack.length > 1 };
}
