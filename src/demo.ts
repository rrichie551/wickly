// Native builds always start normally. The browser build reads ?demo=… (see demo.web.ts).
import type { InitialState } from './state/AppContext';
export function loadDemo(): InitialState | undefined {
  return undefined;
}
