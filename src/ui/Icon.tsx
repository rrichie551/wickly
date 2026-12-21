// Hand-drawn line icons (1.6px stroke, round caps) so the app doesn't wear a stock icon set.
import React from 'react';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { colors } from './theme';

export type IconName =
  | 'camera' | 'image' | 'back' | 'close' | 'book' | 'home' | 'settings' | 'lock' | 'check' | 'chevron'
  | 'flag' | 'trash' | 'arrowUp' | 'arrowDown' | 'sideways' | 'spark' | 'target' | 'refresh';

export function Icon({ name, size = 22, color = colors.ink, stroke = 1.6 }: { name: IconName; size?: number; color?: string; stroke?: number }) {
  const p = { stroke: color, strokeWidth: stroke, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  let body: React.ReactNode;
  switch (name) {
    case 'camera':
      body = <><Path {...p} d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.4-2h5.8l1.4 2h2.2A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5z" /><Circle {...p} cx="12" cy="12.8" r="3.4" /></>;
      break;
    case 'image':
      body = <><Rect {...p} x="4" y="5" width="16" height="14" rx="2" /><Path {...p} d="M4.5 16.5l4.2-4.2a1 1 0 0 1 1.4 0l3.4 3.4M13 15l2-2a1 1 0 0 1 1.4 0l3.1 3.1" /><Circle {...p} cx="15.5" cy="9" r="1.3" /></>;
      break;
    case 'back':
      body = <Path {...p} d="M14.5 5.5L8 12l6.5 6.5" />;
      break;
    case 'close':
      body = <><Line {...p} x1="6.5" y1="6.5" x2="17.5" y2="17.5" /><Line {...p} x1="17.5" y1="6.5" x2="6.5" y2="17.5" /></>;
      break;
    case 'book':
      body = <><Path {...p} d="M12 7.2C10.4 5.9 8 5.3 5 5.5v12c3-.2 5.4.4 7 1.7 1.6-1.3 4-1.9 7-1.7v-12c-3-.2-5.4.4-7 1.7z" /><Line {...p} x1="12" y1="7.2" x2="12" y2="19" /></>;
      break;
    case 'home':
      body = <><Line {...p} x1="7" y1="6" x2="7" y2="18" /><Rect {...p} x="5.4" y="9" width="3.2" height="6" rx="0.6" /><Line {...p} x1="12" y1="4" x2="12" y2="15" /><Rect {...p} x="10.4" y="6" width="3.2" height="5.5" rx="0.6" /><Line {...p} x1="17" y1="8" x2="17" y2="20" /><Rect {...p} x="15.4" y="10.5" width="3.2" height="6" rx="0.6" /></>;
      break;
    case 'settings':
      body = <><Line {...p} x1="5" y1="8" x2="19" y2="8" /><Line {...p} x1="5" y1="16" x2="19" y2="16" /><Circle {...p} cx="9" cy="8" r="2" fill={colors.paper} /><Circle {...p} cx="15" cy="16" r="2" fill={colors.paper} /></>;
      break;
    case 'lock':
      body = <><Rect {...p} x="6" y="10.5" width="12" height="9" rx="2" /><Path {...p} d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>;
      break;
    case 'check':
      body = <Path {...p} d="M5.5 12.5l4 4 9-9" />;
      break;
    case 'chevron':
      body = <Path {...p} d="M10 6l6 6-6 6" />;
      break;
    case 'flag':
      body = <><Line {...p} x1="6" y1="4.5" x2="6" y2="20" /><Path {...p} d="M6 5h10.5l-2.2 3.5 2.2 3.5H6" /></>;
      break;
    case 'trash':
      body = <><Line {...p} x1="5" y1="7" x2="19" y2="7" /><Path {...p} d="M9.5 7V5.5h5V7M7 7l.8 11.2a1.5 1.5 0 0 0 1.5 1.3h5.4a1.5 1.5 0 0 0 1.5-1.3L17 7" /></>;
      break;
    case 'arrowUp':
      body = <Path {...p} d="M5 16l5-5 3 3 6-6M14 8h5v5" />;
      break;
    case 'arrowDown':
      body = <Path {...p} d="M5 8l5 5 3-3 6 6M14 16h5v-5" />;
      break;
    case 'sideways':
      body = <Path {...p} d="M4 12c2.5-3 4.5-3 7 0s4.5 3 7 0M17 9.5l2 2.5-2.5 1.5" />;
      break;
    case 'spark':
      body = <Path {...p} d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2" />;
      break;
    case 'target':
      body = <><Circle {...p} cx="12" cy="12" r="7" /><Circle {...p} cx="12" cy="12" r="3" /></>;
      break;
    case 'refresh':
      body = <Path {...p} d="M18.5 12a6.5 6.5 0 1 1-2-4.7M18.5 5v3.5H15" />;
      break;
  }
  return <Svg width={size} height={size} viewBox="0 0 24 24">{body}</Svg>;
}

/** The Wickly mark: three candles, the last one taller, drawn in ink. */
export function Mark({ size = 28, color = colors.ink, accent = colors.up }: { size?: number; color?: string; accent?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Line x1="7" y1="9" x2="7" y2="25" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Rect x="4.6" y="13" width="4.8" height="8" rx="1.2" fill={color} />
      <Line x1="16" y1="5" x2="16" y2="22" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Rect x="13.6" y="8.5" width="4.8" height="9" rx="1.2" fill={color} />
      <Line x1="25" y1="3" x2="25" y2="19" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      <Rect x="22.6" y="5" width="4.8" height="10" rx="1.2" fill={accent} />
    </Svg>
  );
}
