import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { PATTERNS, PATTERN_BY_ID, type Pattern } from '../../shared/patterns';
import { useApp } from '../state/AppContext';
import { ChartArt } from '../ui/ChartArt';
import { Icon } from '../ui/Icon';
import { Button, Card, Divider, Reveal, Screen, SectionTitle, TopBar } from '../ui/kit';
import { colors, fonts, space, text } from '../ui/theme';

export const canOpen = (p: Pattern, isPro: boolean) => isPro || Boolean(p.free);

function LessonRow({ p, locked, onPress }: { p: Pattern; locked: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} testID={`learn-${p.id}`} accessibilityRole="button" accessibilityLabel={`${p.name}${locked ? ', Pro lesson' : ''}`}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space(4), paddingVertical: space(3), opacity: pressed ? 0.65 : 1 })}>
      <View style={{ width: 76, height: 52, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', justifyContent: 'center', opacity: locked ? 0.55 : 1 }}>
        <ChartArt pattern={p} height={48} id={`row-${p.id}`} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ fontFamily: fonts.serif, fontSize: 20, lineHeight: 24, color: colors.ink }} numberOfLines={1}>{p.name}</Text>
        <Text style={text.small} numberOfLines={2}>{p.short}</Text>
      </View>
      {locked ? <Icon name="lock" size={18} color={colors.ink3} /> : <Icon name="chevron" size={18} color={colors.ink3} />}
    </Pressable>
  );
}

export default function Learn() {
  const { go, isPro, practiceAllowed } = useApp();
  const groups: [string, Pattern[]][] = [
    ['Basics', PATTERNS.filter((p) => p.kind === 'concept')],
    ['Chart patterns', PATTERNS.filter((p) => p.kind === 'chart')],
    ['Candlesticks', PATTERNS.filter((p) => p.kind === 'candle')],
  ];
  const open = (p: Pattern) => (canOpen(p, isPro) ? go({ name: 'pattern', id: p.id }) : go({ name: 'paywall', reason: 'lessons' }));
  return (
    <Screen testID="learn">
      <TopBar />
      <Reveal>
        <Text style={text.display} accessibilityRole="header">Learn</Text>
        <Text style={[text.body, { marginTop: space(2), fontSize: 17 }]}>Short lessons on the shapes traders talk about, and how often they go wrong.</Text>
      </Reveal>

      <Reveal delay={60}>
        <Card style={{ marginTop: space(7), flexDirection: 'row', gap: space(4), alignItems: 'center' }} testID="practice-card">
          <View style={{ flex: 1 }}>
            <Text style={text.heading}>Spot the pattern</Text>
            <Text style={[text.body, { marginTop: space(1), fontSize: 15, lineHeight: 22 }]}>
              {practiceAllowed ? 'Five quick questions to train your eye.' : 'Today’s round is done. Pro has unlimited rounds.'}
            </Text>
            <Button
              title={practiceAllowed ? 'Start practice' : 'Practise more'}
              kind={practiceAllowed ? 'primary' : 'secondary'}
              onPress={() => (practiceAllowed ? go({ name: 'practice' }) : go({ name: 'paywall', reason: 'practice' }))}
              testID="practice-start"
              style={{ marginTop: space(4), alignSelf: 'flex-start', minHeight: 46 }}
            />
          </View>
          <View style={{ width: 96 }}><ChartArt pattern={PATTERN_BY_ID['head-and-shoulders']} height={80} id="practice-art" /></View>
        </Card>
      </Reveal>

      {groups.map(([title, list]) => (
        <View key={title}>
          <SectionTitle>{title}</SectionTitle>
          {list.map((p, i) => (
            <View key={p.id}>
              {i > 0 ? <Divider /> : null}
              <LessonRow p={p} locked={!canOpen(p, isPro)} onPress={() => open(p)} />
            </View>
          ))}
        </View>
      ))}
      <View style={{ height: 90 }} />
    </Screen>
  );
}
