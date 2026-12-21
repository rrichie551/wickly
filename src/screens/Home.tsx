import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { PATTERN_BY_ID } from '../../shared/patterns';
import { useApp } from '../state/AppContext';
import { ChartArt } from '../ui/ChartArt';
import { Icon, Mark } from '../ui/Icon';
import { Button, Chip, Divider, IconButton, Reveal, Screen, SectionTitle } from '../ui/kit';
import { ReadRow } from '../ui/parts';
import { colors, fonts, radius, space, text } from '../ui/theme';

function Corner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const s = 22;
  const style = {
    position: 'absolute' as const, width: s, height: s, borderColor: colors.ink,
    ...(pos[0] === 't' ? { top: 14, borderTopWidth: 2 } : { bottom: 14, borderBottomWidth: 2 }),
    ...(pos[1] === 'l' ? { left: 14, borderLeftWidth: 2, borderTopLeftRadius: pos === 'tl' ? 8 : 0, borderBottomLeftRadius: pos === 'bl' ? 8 : 0 }
      : { right: 14, borderRightWidth: 2, borderTopRightRadius: pos === 'tr' ? 8 : 0, borderBottomRightRadius: pos === 'br' ? 8 : 0 }),
  };
  return <View style={style} />;
}

export default function Home() {
  const { history, go, setChooserOpen, isPro, freeLeft } = useApp();
  const recent = history.slice(0, 5);
  const status = isPro ? 'Wickly Pro' : freeLeft > 0 ? `${freeLeft} free read` + (freeLeft === 1 ? '' : 's') : 'Free read used';
  return (
    <Screen testID="home">
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: space(3) }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(2) }}>
          <Mark size={26} />
          <Text style={{ fontFamily: fonts.serif, fontSize: 26, color: colors.ink }}>Wickly</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(1) }}>
          <Pressable onPress={() => go(isPro ? { name: 'settings' } : { name: 'paywall', reason: 'upgrade' })} testID="home-status" accessibilityRole="button">
            <Chip label={status} tone={isPro ? 'gold' : 'neutral'} />
          </Pressable>
          <IconButton name="settings" label="Settings" onPress={() => go({ name: 'settings' })} testID="home-settings" />
        </View>
      </View>

      <Reveal>
        <Text style={[text.display, { marginTop: space(10) }]} accessibilityRole="header">Read a chart</Text>
        <Text style={[text.body, { marginTop: space(2), fontSize: 17 }]}>Point your camera at any price chart, or upload a screenshot. You’ll get a plain-English read in seconds.</Text>
      </Reveal>

      <Reveal delay={80}>
        <Pressable onPress={() => setChooserOpen(true)} testID="home-frame" accessibilityRole="button" accessibilityLabel="Read a chart"
          style={({ pressed }) => ({ marginTop: space(7), borderRadius: radius.xl, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, paddingHorizontal: space(8), paddingVertical: space(9), opacity: pressed ? 0.85 : 1 })}>
          <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />
          <ChartArt pattern={PATTERN_BY_ID['bull-flag']} height={130} id="home-art" />
        </Pressable>
        <Button title="Read a chart" icon="camera" onPress={() => setChooserOpen(true)} testID="home-read" style={{ marginTop: space(5) }} />
      </Reveal>

      {recent.length ? (
        <Reveal delay={140}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <SectionTitle>Recent reads</SectionTitle>
            {history.length > recent.length ? (
              <Pressable onPress={() => go({ name: 'history' })} testID="home-all" hitSlop={10}>
                <Text style={[text.label, { color: colors.ink, marginTop: space(9) }]}>See all</Text>
              </Pressable>
            ) : null}
          </View>
          <View testID="recent-list">
            {recent.map((r, i) => (
              <View key={r.id}>
                {i > 0 ? <Divider /> : null}
                <ReadRow read={r} onPress={() => go({ name: 'result', id: r.id })} testID={`recent-${i}`} />
              </View>
            ))}
          </View>
        </Reveal>
      ) : (
        <Reveal delay={140} style={{ marginTop: space(9), flexDirection: 'row', gap: space(3), alignItems: 'flex-start' }}>
          <Icon name="book" size={20} color={colors.ink3} />
          <Text style={[text.small, { flex: 1, fontSize: 14, lineHeight: 21 }]}>Your reads stay on this phone. New to charts? The Learn tab walks you through the patterns one at a time.</Text>
        </Reveal>
      )}
      <View style={{ height: 90 }} />
    </Screen>
  );
}
