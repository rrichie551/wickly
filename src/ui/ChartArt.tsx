// Small, calm illustrations for the lesson library and the practice quiz, drawn from the
// numbers in shared/patterns.ts so every pattern has a consistent, hand-made feel.
import React from 'react';
import Svg, { Defs, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import type { Pattern } from '../../shared/patterns';
import { colors } from './theme';

const VW = 320, VH = 200, PAD = 18;

function smooth(points: [number, number][]): string {
  if (points.length < 2) return '';
  let d = `M${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx.toFixed(1)},${y0.toFixed(1)} ${cx.toFixed(1)},${y1.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  return d;
}

export function ChartArt({ pattern, height = 160, tone = 'ink', id, testID }: {
  pattern: Pattern; height?: number; tone?: 'ink' | 'lean'; id?: string; testID?: string;
}) {
  const color = tone === 'lean' ? (pattern.lean === 'bullish' ? colors.up : pattern.lean === 'bearish' ? colors.down : colors.ink) : colors.ink;
  // Fit the drawing to its own range so small shapes (a few candles) fill the frame.
  const vals = [
    ...(pattern.path ?? []),
    ...(pattern.candles ?? []).flatMap((c) => [c[1], c[2]]),
    ...(pattern.guides ?? []),
    ...(pattern.slopes ?? []).flatMap((sl) => [sl[1], sl[3]]),
  ];
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const span = Math.max(10, hi - lo);
  const yOf = (v: number) => PAD + ((hi - v) / span) * (VH - PAD * 2);
  const gid = `g-${id ?? pattern.id}`;
  const parts: React.ReactNode[] = [];

  (pattern.guides ?? []).forEach((g, i) => {
    parts.push(<Line key={`g${i}`} x1={PAD / 2} x2={VW - PAD / 2} y1={yOf(g)} y2={yOf(g)} stroke={colors.gold} strokeWidth={1.4} strokeDasharray="5 6" />);
  });

  if (pattern.path) {
    const n = pattern.path.length;
    const xOf = (i: number) => PAD + (i / (n - 1)) * (VW - PAD * 2);
    const pts = pattern.path.map((v, i) => [xOf(i), yOf(v)] as [number, number]);
    const d = smooth(pts);
    parts.push(<Path key="area" d={`${d} L${xOf(n - 1)},${VH} L${xOf(0)},${VH} Z`} fill={`url(#${gid})`} />);
    parts.push(<Path key="line" d={d} stroke={color} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    (pattern.slopes ?? []).forEach(([i0, v0, i1, v1], k) => {
      parts.push(<Line key={`s${k}`} x1={xOf(i0)} y1={yOf(v0)} x2={xOf(i1)} y2={yOf(v1)} stroke={colors.gold} strokeWidth={1.4} strokeDasharray="5 6" />);
    });
  }

  if (pattern.candles) {
    const n = pattern.candles.length;
    const slot = (VW - PAD * 2) / n;
    const bw = Math.min(30, slot * 0.46);
    pattern.candles.forEach(([o, h, l, c], i) => {
      const x = PAD + slot * i + slot / 2;
      const up = c >= o;
      const col = up ? colors.up : colors.down;
      const top = yOf(Math.max(o, c));
      const bh = Math.max(2.5, Math.abs(yOf(o) - yOf(c)));
      parts.push(<Line key={`w${i}`} x1={x} x2={x} y1={yOf(h)} y2={yOf(l)} stroke={col} strokeWidth={2} strokeLinecap="round" />);
      parts.push(<Rect key={`b${i}`} x={x - bw / 2} y={top} width={bw} height={bh} rx={2.5} fill={up ? colors.card : col} stroke={col} strokeWidth={2} />);
    });
  }

  return (
    <Svg width="100%" height={height} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet" testID={testID}>
      <Defs>
        <LinearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.14} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      {parts}
    </Svg>
  );
}
