import React from 'react';
import { Text, View } from 'react-native';
import { PATTERN_BY_ID } from '../../shared/patterns';
import { useApp } from '../state/AppContext';
import { ChartArt } from '../ui/ChartArt';
import { Card, Chip, Reveal, Screen, SectionTitle, TopBar } from '../ui/kit';
import { space, text } from '../ui/theme';
import { canOpen } from './Learn';
import Paywall from './Paywall';

export default function PatternScreen({ id }: { id: string }) {
  const { back, isPro } = useApp();
  const p = PATTERN_BY_ID[id];
  if (!p) return <Screen><TopBar onBack={back} /><Text style={text.title}>Lesson not found.</Text></Screen>;
  if (!canOpen(p, isPro)) return <Paywall reason="lessons" />;
  const lean = p.lean === 'bullish' ? 'Often read as bullish' : p.lean === 'bearish' ? 'Often read as bearish' : 'Neither bullish nor bearish';
  return (
    <Screen testID="pattern">
      <TopBar onBack={back} title={p.kind === 'candle' ? 'Candlestick' : p.kind === 'chart' ? 'Chart pattern' : 'Basics'} />
      <Reveal>
        <Card style={{ paddingHorizontal: space(3) }}>
          <ChartArt pattern={p} height={190} tone="lean" id={`detail-${p.id}`} testID="pattern-art" />
        </Card>
        <Text style={[text.display, { marginTop: space(7) }]} accessibilityRole="header">{p.name}</Text>
        <View style={{ marginTop: space(3) }}>
          <Chip label={lean} tone={p.lean === 'bullish' ? 'up' : p.lean === 'bearish' ? 'down' : 'neutral'} />
        </View>
        <Text style={[text.bodyInk, { marginTop: space(5), fontSize: 18, lineHeight: 27 }]}>{p.short}.</Text>
      </Reveal>
      <SectionTitle>What it looks like</SectionTitle>
      <Text style={text.body}>{p.looks}</Text>
      <SectionTitle>How traders read it</SectionTitle>
      <Text style={text.body}>{p.meaning}</Text>
      <SectionTitle>When it goes wrong</SectionTitle>
      <Text style={text.body}>{p.fails}</Text>
      <Card style={{ marginTop: space(8) }}>
        <Text style={text.label}>TIP</Text>
        <Text style={[text.bodyInk, { marginTop: space(2) }]}>{p.tip}</Text>
      </Card>
      <Text style={[text.small, { marginTop: space(8) }]}>Lessons describe how traders commonly talk about a shape. They are not a prediction or advice about any market.</Text>
    </Screen>
  );
}
