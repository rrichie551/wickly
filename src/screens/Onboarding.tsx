import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { PATTERN_BY_ID } from '../../shared/patterns';
import { useApp } from '../state/AppContext';
import { ChartArt } from '../ui/ChartArt';
import { Mark } from '../ui/Icon';
import { Button, Card, Reveal, Screen } from '../ui/kit';
import { colors, space, text } from '../ui/theme';

const STEPS = [
  {
    title: 'Understand any chart in seconds.',
    body: 'Snap a photo of a price chart, or upload a screenshot. Wickly explains the trend, the patterns and the key levels in plain English.',
    art: 'read',
  },
  {
    title: 'Learn the patterns traders watch.',
    body: 'Every read links to a short lesson, and quick practice rounds help you spot the shapes yourself.',
    art: 'learn',
  },
  {
    title: 'Wickly explains. You decide.',
    body: 'Wickly is for learning. It describes what a chart shows and how traders often read it. It never tells you to buy or sell, and like any AI it can be wrong.',
    art: 'mark',
  },
] as const;

function Art({ kind }: { kind: (typeof STEPS)[number]['art'] }) {
  if (kind === 'mark') {
    return <View style={{ alignItems: 'center', justifyContent: 'center', height: 220 }}><Mark size={96} /></View>;
  }
  if (kind === 'learn') {
    return (
      <View style={{ height: 220, justifyContent: 'center' }}>
        {(['double-bottom', 'hammer', 'ascending-triangle'] as const).map((id, i) => (
          <Card key={id} style={{ position: 'absolute', left: `${4 + i * 12}%`, right: `${28 - i * 12}%`, top: 10 + i * 46, padding: space(3), transform: [{ rotate: `${(i - 1) * 2.5}deg` }] }}>
            <Text style={[text.label, { marginBottom: 2 }]}>{PATTERN_BY_ID[id].name}</Text>
            <ChartArt pattern={PATTERN_BY_ID[id]} height={74} tone="lean" id={`ob-${id}`} />
          </Card>
        ))}
      </View>
    );
  }
  return (
    <Card style={{ padding: space(4), height: 220, justifyContent: 'center' }}>
      <ChartArt pattern={PATTERN_BY_ID['bull-flag']} height={150} id="ob-read" />
      <View style={{ position: 'absolute', left: space(4), top: space(4), flexDirection: 'row', gap: 6 }}>
        <View style={{ backgroundColor: colors.upSoft, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
          <Text style={[text.small, { color: colors.up }]}>Uptrend · Bull flag</Text>
        </View>
      </View>
    </Card>
  );
}

export default function Onboarding() {
  const { setPrefs, replace } = useApp();
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;
  return (
    <Screen
      testID="onboarding"
      footer={
        <View style={{ gap: space(4) }}>
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }} accessibilityLabel={`Step ${i + 1} of ${STEPS.length}`}>
            {STEPS.map((_, k) => <View key={k} style={{ width: k === i ? 20 : 6, height: 6, borderRadius: 3, backgroundColor: k === i ? colors.ink : colors.lineStrong }} />)}
          </View>
          <Button
            testID="onboarding-next"
            title={last ? 'Get started' : 'Continue'}
            onPress={() => {
              if (!last) return setI(i + 1);
              setPrefs({ onboarded: true });
              replace({ name: 'home' });
            }}
          />
        </View>
      }
    >
      <Reveal key={i} style={{ paddingTop: space(10) }}>
        <Art kind={step.art} />
        <Text style={[text.display, { marginTop: space(10) }]} accessibilityRole="header">{step.title}</Text>
        <Text style={[text.body, { marginTop: space(4), fontSize: 17, lineHeight: 26 }]}>{step.body}</Text>
      </Reveal>
    </Screen>
  );
}
