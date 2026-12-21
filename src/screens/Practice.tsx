import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { PATTERNS } from '../../shared/patterns';
import { makeRound } from '../core/practice';
import { useApp } from '../state/AppContext';
import { ChartArt } from '../ui/ChartArt';
import { Icon } from '../ui/Icon';
import { Button, Card, Reveal, Screen, TopBar } from '../ui/kit';
import { colors, fonts, radius, space, text } from '../ui/theme';
import { canOpen } from './Learn';

export default function Practice({ seed }: { seed?: number }) {
  const { back, isPro, finishPractice, go } = useApp();
  const round = useMemo(() => {
    let s = seed ?? Math.floor(Math.random() * 1e9);
    const rnd = seed === undefined ? Math.random : () => ((s = (s * 16807) % 2147483647) / 2147483647);
    // Free users practise on every shape, so the quiz also shows what Pro unlocks.
    return makeRound(PATTERNS, rnd);
  }, [seed]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const done = i >= round.length;

  if (done) {
    return (
      <Screen testID="practice-done" footer={<Button title="Done" onPress={back} testID="practice-finish" />}>
        <TopBar onBack={back} back="close" />
        <Reveal style={{ marginTop: space(10) }}>
          <Text style={text.label}>ROUND COMPLETE</Text>
          <Text style={[text.display, { marginTop: space(2), fontSize: 56, lineHeight: 60 }]} testID="practice-score">{score} of {round.length}</Text>
          <Text style={[text.body, { marginTop: space(3), fontSize: 17 }]}>
            {score === round.length ? 'A clean round. Your eye is getting sharp.' : score >= 3 ? 'Nicely done. A few more rounds and these will feel obvious.' : 'Every round trains your eye. The lessons below are a good next step.'}
          </Text>
          {missed.length ? (
            <View style={{ marginTop: space(8), gap: space(2) }}>
              <Text style={text.label}>WORTH A SECOND LOOK</Text>
              {missed.map((id) => {
                const p = PATTERNS.find((x) => x.id === id)!;
                return (
                  <Pressable key={id} onPress={() => go(canOpen(p, isPro) ? { name: 'pattern', id } : { name: 'paywall', reason: 'lessons' })}
                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: space(3) }}>
                    <Text style={{ fontFamily: fonts.serif, fontSize: 20, color: colors.ink }}>{p.name}</Text>
                    <Icon name={canOpen(p, isPro) ? 'chevron' : 'lock'} size={18} color={colors.ink3} />
                  </Pressable>
                );
              })}
            </View>
          ) : null}
        </Reveal>
      </Screen>
    );
  }

  const q = round[i];
  const answered = picked !== null;
  const next = () => {
    const last = i + 1 >= round.length;
    if (last) finishPractice(score);
    setPicked(null);
    setI(i + 1);
  };
  return (
    <Screen
      testID="practice"
      footer={answered ? <Button title={i + 1 >= round.length ? 'See my score' : 'Next'} onPress={next} testID="practice-next" /> : undefined}
    >
      <TopBar onBack={back} back="close" title={`${i + 1} of ${round.length}`} />
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {round.map((_, k) => <View key={k} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: k <= i ? colors.ink : colors.line }} />)}
      </View>
      <Reveal key={i}>
        <Text style={[text.title, { marginTop: space(7) }]} accessibilityRole="header">Which pattern is this?</Text>
        <Card style={{ marginTop: space(5), paddingHorizontal: space(3) }}>
          <ChartArt pattern={q.answer} height={170} id={`q-${i}`} testID="practice-art" />
        </Card>
        <View style={{ gap: space(2), marginTop: space(5) }}>
          {q.options.map((o, k) => {
            const isAnswer = o.id === q.answer.id;
            const chosen = picked === o.id;
            const bg = answered && isAnswer ? colors.upSoft : answered && chosen ? colors.downSoft : colors.card;
            const border = answered && isAnswer ? colors.up : answered && chosen ? colors.down : colors.line;
            return (
              <Pressable key={o.id} disabled={answered} testID={`option-${k}`} accessibilityRole="button" accessibilityLabel={o.name}
                onPress={() => {
                  setPicked(o.id);
                  if (isAnswer) setScore((s) => s + 1);
                  else setMissed((m) => [...m, q.answer.id]);
                }}
                style={({ pressed }) => ({ minHeight: 54, borderRadius: radius.md, borderWidth: 1, borderColor: border, backgroundColor: bg, paddingHorizontal: space(4), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', opacity: pressed ? 0.7 : 1 })}>
                <Text style={{ fontFamily: fonts.sansMedium, fontSize: 16, color: colors.ink }}>{o.name}</Text>
                {answered && isAnswer ? <Icon name="check" size={18} color={colors.up} stroke={2} /> : null}
              </Pressable>
            );
          })}
        </View>
        {answered ? (
          <Text style={[text.body, { marginTop: space(4) }]} testID="practice-feedback">
            {picked === q.answer.id ? 'Correct. ' : `It’s a ${q.answer.name.toLowerCase()}. `}{q.answer.looks}
          </Text>
        ) : null}
      </Reveal>
    </Screen>
  );
}
