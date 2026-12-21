import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Confidence, Level, Trend } from '../../shared/analysis';
import { TREND_WORD } from '../../shared/analysis';
import type { Read } from '../core/history';
import { relativeDay } from '../core/history';
import { Chip } from './kit';
import { imageSource } from './imageSource';
import { Icon, type IconName } from './Icon';
import { colors, fonts, radius, space, text } from './theme';

export const trendTone = (t: Trend) => (t === 'up' ? 'up' : t === 'down' ? 'down' : 'neutral') as 'up' | 'down' | 'neutral';
export const trendIcon = (t: Trend): IconName => (t === 'up' ? 'arrowUp' : t === 'down' ? 'arrowDown' : 'sideways');

export function TrendChip({ trend, testID }: { trend: Trend; testID?: string }) {
  return <Chip label={TREND_WORD[trend]} tone={trendTone(trend)} icon={trendIcon(trend)} testID={testID} />;
}

/** Three small dots, filled to show how sure the read is. */
export function Confidence({ level }: { level: Confidence }) {
  const n = level === 'high' ? 3 : level === 'medium' ? 2 : 1;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} accessibilityLabel={`${level} confidence`}>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {[0, 1, 2].map((i) => <View key={i} style={[ps.dot, { backgroundColor: i < n ? colors.ink : colors.lineStrong }]} />)}
      </View>
      <Text style={text.small}>{level[0].toUpperCase() + level.slice(1)} confidence</Text>
    </View>
  );
}

/** The user's chart with the levels the read found drawn across it. */
/** Keeps level tags from sitting on top of each other: each tag is at least `gap` below the last. */
export function spreadTags(ys: number[], gap: number, max: number): number[] {
  const out: number[] = [];
  ys.forEach((y, i) => out.push(i === 0 ? Math.max(0, y) : Math.max(y, out[i - 1] + gap)));
  // If the last tags ran off the bottom, push the stack back up.
  for (let i = out.length - 1; i >= 0; i--) {
    const limit = i === out.length - 1 ? max : out[i + 1] - gap;
    if (out[i] > limit) out[i] = limit;
  }
  return out;
}

export function ReadImage({ uri, width, height, levels, testID }: { uri: string; width: number; height: number; levels: Level[]; testID?: string }) {
  const ratio = width && height ? width / height : 4 / 3;
  const [h, setH] = React.useState(0);
  const sorted = [...levels].sort((a, b) => a.y - b.y);
  const tagTops = spreadTags(sorted.map((l) => l.y * h - 11), 24, Math.max(0, h - 24));
  return (
    <View style={[ps.frame, { aspectRatio: Math.max(0.5, Math.min(2.4, ratio)) }]} testID={testID} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      <Image source={imageSource(uri)} style={StyleSheet.absoluteFill} resizeMode="cover" accessibilityLabel="Your chart" />
      {h > 0 && sorted.map((l, i) => {
        const col = l.kind === 'resistance' ? colors.down : colors.up;
        return (
          <React.Fragment key={i}>
            <View pointerEvents="none" style={[ps.levelLine, { top: l.y * h, borderColor: col }]} />
            <View pointerEvents="none" style={[ps.levelTag, { top: tagTops[i], backgroundColor: col }]}>
              <Text style={ps.levelText} numberOfLines={1}>{l.price || (l.kind === 'resistance' ? 'Resistance' : 'Support')}</Text>
            </View>
          </React.Fragment>
        );
      })}
    </View>
  );
}

export function ReadRow({ read, onPress, testID }: { read: Read; onPress: () => void; testID?: string }) {
  const a = read.analysis;
  return (
    <Pressable onPress={onPress} testID={testID} accessibilityRole="button" accessibilityLabel={`${a.title}, ${relativeDay(read.createdAt)}`}
      style={({ pressed }) => [ps.readRow, pressed && { opacity: 0.7 }]}>
      <Image source={imageSource(read.imageUri)} style={ps.thumb} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={ps.readTitle} numberOfLines={1}>{a.title || 'Chart'}</Text>
        <Text style={text.small} numberOfLines={1}>{TREND_WORD[a.trend]}{a.patterns[0] ? ` · ${a.patterns[0].name}` : ''} · {relativeDay(read.createdAt)}</Text>
      </View>
      <Icon name="chevron" size={18} color={colors.ink3} />
    </Pressable>
  );
}

export function TabBar({ active, onTab }: { active: 'home' | 'learn'; onTab: (t: 'home' | 'learn') => void }) {
  const insets = useSafeAreaInsets();
  const item = (key: 'home' | 'learn', label: string, icon: IconName) => {
    const on = active === key;
    return (
      <Pressable key={key} testID={`tab-${key}`} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => onTab(key)}
        style={[ps.tab, on && { backgroundColor: colors.ink }]}>
        <Icon name={icon} size={19} color={on ? colors.paper : colors.ink2} />
        <Text style={[ps.tabText, { color: on ? colors.paper : colors.ink2 }]}>{label}</Text>
      </Pressable>
    );
  };
  return (
    <View style={[ps.tabWrap, { paddingBottom: Math.max(insets.bottom, space(3)) }]} pointerEvents="box-none">
      <View style={ps.tabBar}>
        {item('home', 'Read', 'home')}
        {item('learn', 'Learn', 'book')}
      </View>
    </View>
  );
}

export function Bullet({ icon = 'check', children }: { icon?: IconName; children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', gap: space(3), alignItems: 'flex-start', marginBottom: space(3) }}>
      <View style={ps.bulletIcon}><Icon name={icon} size={15} color={colors.ink} stroke={2} /></View>
      <Text style={[text.bodyInk, { flex: 1 }]}>{children}</Text>
    </View>
  );
}

export const ps = StyleSheet.create({
  dot: { width: 6, height: 6, borderRadius: 3 },
  frame: { width: '100%', borderRadius: radius.lg, overflow: 'hidden', backgroundColor: '#131722', borderWidth: 1, borderColor: colors.line },
  levelLine: { position: 'absolute', left: 0, right: 0, height: 0, borderTopWidth: 1.5, borderStyle: 'dashed' },
  levelTag: { position: 'absolute', right: 8, height: 22, justifyContent: 'center', paddingHorizontal: 7, borderRadius: 6 },
  levelText: { color: colors.white, fontFamily: fonts.sansSemi, fontSize: 12, lineHeight: 16 },
  readRow: { flexDirection: 'row', alignItems: 'center', gap: space(4), paddingVertical: space(3) },
  thumb: { width: 56, height: 56, borderRadius: 14, backgroundColor: colors.paper2 },
  readTitle: { fontFamily: fonts.serif, fontSize: 20, lineHeight: 24, color: colors.ink },
  tabWrap: { position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center' },
  tabBar: { flexDirection: 'row', gap: 4, padding: 5, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line,
    shadowColor: '#3A3020', shadowOpacity: 0.12, shadowRadius: 18, shadowOffset: { width: 0, height: 6 }, elevation: 6 },
  tab: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: space(5), height: 44, borderRadius: radius.pill },
  tabText: { fontFamily: fonts.sansSemi, fontSize: 14 },
  bulletIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.sand, alignItems: 'center', justifyContent: 'center', marginTop: 0 },
});
