import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { DISCLAIMER } from '../../shared/analysis';
import { PATTERN_BY_ID } from '../../shared/patterns';
import { reportRead } from '../core/api';
import { relativeDay } from '../core/history';
import { useApp } from '../state/AppContext';
import { Icon } from '../ui/Icon';
import { Button, Card, Divider, IconButton, Reveal, Screen, SectionTitle, Sheet, TopBar } from '../ui/kit';
import { Confidence, ReadImage, TrendChip } from '../ui/parts';
import { colors, fonts, space, text } from '../ui/theme';

const REASONS = ['The levels are in the wrong place', 'The pattern is wrong', 'It sounds like financial advice', 'Something else'];

export default function Result({ id, fresh }: { id: string; fresh?: boolean }) {
  const { history, back, go, tab, isPro, freeLeft, deleteRead, userId, notify, setChooserOpen } = useApp();
  const [reportOpen, setReportOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const read = history.find((r) => r.id === id);
  if (!read) {
    return (
      <Screen testID="result-missing">
        <TopBar onBack={back} />
        <Text style={[text.title, { marginTop: space(10) }]}>This read was deleted.</Text>
      </Screen>
    );
  }
  const a = read.analysis;
  const done = () => (fresh ? tab('home') : back());
  const showNudge = !isPro && freeLeft <= 0 && fresh;
  const showTryOwn = !showNudge && read.sample && fresh;

  return (
    <Screen testID="result">
      <TopBar
        onBack={done}
        back={fresh ? 'close' : 'back'}
        backTestID="result-close"
        title={relativeDay(read.createdAt)}
        right={
          <View style={{ flexDirection: 'row' }}>
            <IconButton name="flag" label="Report a problem with this read" onPress={() => setReportOpen(true)} testID="result-report" color={colors.ink2} />
            <IconButton name="trash" label="Delete this read" onPress={() => setConfirmDelete(true)} testID="result-delete" color={colors.ink2} />
          </View>
        }
      />
      <Reveal>
        <ReadImage uri={read.imageUri} width={read.width} height={read.height} levels={a.levels} testID="result-image" />
      </Reveal>

      <Reveal delay={60}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(2), marginTop: space(6), flexWrap: 'wrap' }}>
          <TrendChip trend={a.trend} testID="result-trend" />
          <Text style={text.small}>{a.trendStrength[0].toUpperCase() + a.trendStrength.slice(1)} strength</Text>
        </View>
        <Text style={[text.label, { marginTop: space(4) }]}>{a.title}</Text>
        <Text style={{ fontFamily: fonts.serif, fontSize: 26, lineHeight: 33, color: colors.ink, marginTop: space(2) }} testID="result-summary">{a.summary}</Text>
        {a.trendNote ? <Text style={[text.body, { marginTop: space(4) }]}>{a.trendNote}</Text> : null}
      </Reveal>

      {a.patterns.length ? (
        <Reveal delay={120}>
          <SectionTitle>Patterns spotted</SectionTitle>
          <View style={{ gap: space(3) }}>
            {a.patterns.map((p, i) => (
              <Card key={i} testID={`pattern-${i}`}>
                <Text style={text.heading}>{p.name}</Text>
                <View style={{ marginTop: space(2) }}><Confidence level={p.confidence} /></View>
                {p.where ? <Text style={[text.small, { marginTop: space(3) }]}>{p.where}</Text> : null}
                <Text style={[text.body, { marginTop: space(2) }]}>{p.explain}</Text>
                {p.lessonId && PATTERN_BY_ID[p.lessonId] ? (
                  <Pressable onPress={() => go({ name: 'pattern', id: p.lessonId! })} testID={`lesson-${p.lessonId}`} hitSlop={8}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: space(4) }}>
                    <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.ink }}>Learn the {PATTERN_BY_ID[p.lessonId].name.toLowerCase()}</Text>
                    <Icon name="chevron" size={16} />
                  </Pressable>
                ) : null}
              </Card>
            ))}
          </View>
        </Reveal>
      ) : null}

      {a.levels.length ? (
        <>
          <SectionTitle>Key levels</SectionTitle>
          {a.levels.map((l, i) => (
            <View key={i}>
              {i > 0 ? <Divider /> : null}
              <View style={{ flexDirection: 'row', gap: space(3), paddingVertical: space(3) }}>
                <View style={{ width: 10, height: 10, borderRadius: 5, marginTop: 7, backgroundColor: l.kind === 'resistance' ? colors.down : colors.up }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>
                    {l.kind === 'resistance' ? 'Resistance' : 'Support'}{l.price ? `  ${l.price}` : ''}
                  </Text>
                  {l.note ? <Text style={[text.body, { fontSize: 15, lineHeight: 22 }]}>{l.note}</Text> : null}
                </View>
              </View>
            </View>
          ))}
        </>
      ) : null}

      {a.indicators.length ? (
        <>
          <SectionTitle>Indicators on the chart</SectionTitle>
          {a.indicators.map((ind, i) => (
            <View key={i} style={{ marginBottom: space(4) }}>
              <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>{ind.name}</Text>
              <Text style={[text.body, { fontSize: 15, lineHeight: 22 }]}>{ind.reading}</Text>
            </View>
          ))}
        </>
      ) : null}

      {a.watch.length ? (
        <>
          <SectionTitle>What traders often watch</SectionTitle>
          <Card style={{ padding: 0 }} testID="result-watch">
            {a.watch.map((w, i) => (
              <View key={i}>
                {i > 0 ? <Divider /> : null}
                <View style={{ padding: space(5) }}>
                  <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>{w.condition}</Text>
                  <Text style={[text.body, { marginTop: 2, fontSize: 15, lineHeight: 22 }]}>{w.reading}</Text>
                </View>
              </View>
            ))}
          </Card>
        </>
      ) : null}

      {a.caveats.length ? (
        <Text style={[text.small, { marginTop: space(6), fontStyle: 'italic' }]}>{a.caveats.join(' ')}</Text>
      ) : null}

      <View style={{ flexDirection: 'row', gap: space(3), marginTop: space(8), paddingTop: space(5), borderTopWidth: 1, borderTopColor: colors.line }} testID="result-disclaimer">
        <Icon name="book" size={18} color={colors.ink3} />
        <Text style={[text.small, { flex: 1 }]}>{DISCLAIMER} Use it to learn, then check the chart yourself.</Text>
      </View>

      {showNudge ? (
        <Card style={{ marginTop: space(8), backgroundColor: colors.ink, borderColor: colors.ink }} testID="result-nudge">
          <Text style={[text.heading, { color: colors.paper }]}>Keep reading charts</Text>
          <Text style={[text.body, { color: '#D9D4C7', marginTop: space(2) }]}>That was your free read. Wickly Pro reads up to 40 charts a day and opens every lesson.</Text>
          <Pressable onPress={() => go({ name: 'paywall', reason: 'after-first' })} testID="result-nudge-cta" accessibilityRole="button"
            style={({ pressed }) => ({ marginTop: space(5), alignSelf: 'flex-start', backgroundColor: colors.paper, borderRadius: 99, paddingHorizontal: space(5), paddingVertical: space(3), opacity: pressed ? 0.8 : 1 })}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.ink }}>See Wickly Pro</Text>
          </Pressable>
        </Card>
      ) : null}

      {showTryOwn ? (
        <Card style={{ marginTop: space(8) }} testID="result-try-own">
          <Text style={text.heading}>Now try one of your own</Text>
          <Text style={[text.body, { marginTop: space(2) }]}>
            {isPro ? 'Snap any chart on a screen, or upload a screenshot.' : 'Your first read of your own chart is free. A screenshot gives the sharpest result.'}
          </Text>
          <Button title="Read a chart" icon="camera" onPress={() => { tab('home'); setTimeout(() => setChooserOpen(true), 250); }} testID="result-try-own-cta" style={{ marginTop: space(5) }} />
        </Card>
      ) : null}

      <Button title="Done" kind="secondary" onPress={done} testID="result-done" style={{ marginTop: space(8) }} />

      <Sheet visible={reportOpen} onClose={() => setReportOpen(false)} testID="report">
        <Text style={text.heading}>What went wrong?</Text>
        <Text style={[text.body, { marginTop: space(2), marginBottom: space(3) }]}>Your report helps us improve reads. The image isn’t sent.</Text>
        {REASONS.map((r, i) => (
          <View key={r}>
            {i > 0 ? <Divider /> : null}
            <Pressable testID={`report-${i}`} accessibilityRole="button" onPress={async () => {
              setReportOpen(false);
              const ok = await reportRead(userId, r, a.title);
              notify(ok ? 'Thanks. We’ll look at this read.' : 'That report didn’t send. Please try again later.');
            }} style={({ pressed }) => ({ paddingVertical: space(4), opacity: pressed ? 0.6 : 1 })}>
              <Text style={text.bodyInk}>{r}</Text>
            </Pressable>
          </View>
        ))}
      </Sheet>

      <Sheet visible={confirmDelete} onClose={() => setConfirmDelete(false)} testID="delete">
        <Text style={text.heading}>Delete this read?</Text>
        <Text style={[text.body, { marginTop: space(2) }]}>It will be removed from this phone. This can’t be undone.</Text>
        <View style={{ gap: space(2), marginTop: space(6) }}>
          <Button title="Delete" onPress={() => { setConfirmDelete(false); deleteRead(id); done(); }} testID="delete-ok" />
          <Button title="Keep it" kind="ghost" onPress={() => setConfirmDelete(false)} />
        </View>
      </Sheet>
    </Screen>
  );
}
