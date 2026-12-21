// One calm page, shown only at natural moments: after the free read, at a locked lesson, after
// the day's practice round, or when someone taps Upgrade. Always closable from the first second.
import React, { useEffect, useState } from 'react';
import { Linking, Platform, Pressable, Text, View } from 'react-native';
import { LINKS } from '../config';
import { getPlans, purchase, restore, perWeek, saving, FALLBACK_PLANS, type Plan } from '../purchases';
import { useApp, type PaywallReason } from '../state/AppContext';
import { Mark } from '../ui/Icon';
import { Button, Reveal, Screen, TopBar } from '../ui/kit';
import { Bullet } from '../ui/parts';
import { colors, fonts, radius, space, text } from '../ui/theme';

const HEAD: Record<PaywallReason, [string, string]> = {
  reads: ['Read every chart you see.', 'Your free read is used. Pro keeps the reads coming.'],
  'after-first': ['Read every chart you see.', 'Pro keeps the reads coming, and opens every lesson.'],
  lessons: ['Every pattern, explained.', 'This lesson is part of Wickly Pro.'],
  practice: ['Practise as much as you like.', 'Free practice is one round a day.'],
  upgrade: ['Read every chart you see.', 'Everything in Wickly, for as long as you like.'],
};

export default function Paywall({ reason }: { reason: PaywallReason }) {
  const { back, notify, isPro } = useApp();
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS);
  const [sel, setSel] = useState<'sixMonth' | 'weekly'>('sixMonth');
  const [busy, setBusy] = useState(false);
  useEffect(() => { getPlans().then(setPlans); }, []);
  useEffect(() => { if (isPro) back(); }, [isPro, back]);

  const save = saving(plans);
  const chosen = plans.find((p) => p.kind === sel) ?? plans[0];
  const store = Platform.OS === 'ios' ? 'App Store' : Platform.OS === 'android' ? 'Google Play' : 'store';
  const [title, sub] = HEAD[reason];

  const buy = async () => {
    setBusy(true);
    const r = await purchase(chosen);
    setBusy(false);
    if (r === 'purchased') notify('Welcome to Wickly Pro.');
    else if (r === 'unavailable') notify('Purchases aren’t available right now. Please try again later.');
    else if (r === 'error') notify('The purchase didn’t go through. You haven’t been charged.');
  };

  return (
    <Screen
      center
      testID="paywall"
      footer={
        <View>
          <Button title="Continue" onPress={buy} busy={busy} testID="paywall-buy" />
          <Text style={[text.small, { textAlign: 'center', marginTop: space(3) }]}>
            {chosen.kind === 'sixMonth' ? `${chosen.price} every 6 months` : `${chosen.price} every week`}. Renews until you cancel in {store} settings. No free trial.
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: space(5), marginTop: space(2) }}>
            <Pressable testID="paywall-restore" hitSlop={8} onPress={async () => { setBusy(true); const ok = await restore(); setBusy(false); notify(ok ? 'Your Pro is back.' : 'No purchase to restore on this account.'); }}>
              <Text style={st.link}>Restore</Text>
            </Pressable>
            <Pressable hitSlop={8} onPress={() => Linking.openURL(Platform.OS === 'ios' ? LINKS.appleEula : LINKS.terms)}><Text style={st.link}>Terms</Text></Pressable>
            <Pressable hitSlop={8} onPress={() => Linking.openURL(LINKS.privacy)}><Text style={st.link}>Privacy</Text></Pressable>
          </View>
        </View>
      }
    >
      <TopBar onBack={back} back="close" backTestID="paywall-close" />
      <Reveal>
        <Mark size={40} />
        <Text style={[text.display, { marginTop: space(6) }]} accessibilityRole="header">{title}</Text>
        <Text style={[text.body, { marginTop: space(2), fontSize: 17 }]}>{sub}</Text>
        <View style={{ marginTop: space(7) }}>
          <Bullet>Up to 40 chart reads a day</Bullet>
          <Bullet>All 24 lessons, from double tops to doji</Bullet>
          <Bullet>Unlimited practice rounds</Bullet>
          <Bullet>Levels drawn on every chart you read</Bullet>
        </View>
      </Reveal>
      <View style={{ gap: space(3), marginTop: space(5) }} accessibilityRole="radiogroup">
        {plans.map((p) => {
          const on = p.kind === sel;
          const pw = perWeek(p);
          return (
            <Pressable key={p.kind} onPress={() => setSel(p.kind)} testID={`plan-${p.kind}`} accessibilityRole="radio" accessibilityState={{ checked: on }}
              style={[st.plan, on && { borderColor: colors.ink, borderWidth: 2, padding: space(4) - 1 }]}>
              <View style={[st.radio, on && { borderColor: colors.ink }]}>{on ? <View style={st.radioDot} /> : null}</View>
              <View style={{ flex: 1 }}>
                <Text style={st.planName}>{p.kind === 'sixMonth' ? '6 months' : 'Weekly'}</Text>
                <Text style={text.small}>{p.kind === 'sixMonth' ? `${p.price}${pw ? `, about ${pw} a week` : ''}` : `${p.price} a week`}</Text>
              </View>
              {p.kind === 'sixMonth' && save ? <View style={st.badge}><Text style={st.badgeText}>Save {save}%</Text></View> : null}
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const st = {
  link: { fontFamily: fonts.sansMedium, fontSize: 13, color: colors.ink2, textDecorationLine: 'underline' as const },
  plan: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space(3), padding: space(4), borderRadius: radius.md, borderWidth: 1, borderColor: colors.lineStrong, backgroundColor: colors.card },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: colors.lineStrong, alignItems: 'center' as const, justifyContent: 'center' as const },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.ink },
  planName: { fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink },
  badge: { backgroundColor: colors.goldSoft, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontFamily: fonts.sansSemi, fontSize: 12, color: colors.gold },
};
