import React, { useState } from 'react';
import { Linking, Platform, Pressable, Text, View } from 'react-native';
import * as Application from 'expo-application';
import * as StoreReview from 'expo-store-review';
import { DISCLAIMER } from '../../shared/analysis';
import { AI_PROVIDER_NAME, LINKS } from '../config';
import { manageUrl, restore } from '../purchases';
import { useApp } from '../state/AppContext';
import { Icon, type IconName } from '../ui/Icon';
import { Button, Card, Divider, Screen, SectionTitle, Sheet, TopBar } from '../ui/kit';
import { colors, fonts, space, text } from '../ui/theme';

function Row({ icon, title, detail, onPress, testID }: { icon: IconName; title: string; detail?: string; onPress?: () => void; testID?: string }) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} testID={testID} accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space(4), paddingVertical: space(4), opacity: pressed ? 0.6 : 1 })}>
      <Icon name={icon} size={20} color={colors.ink2} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.sansMedium, fontSize: 16, color: colors.ink }}>{title}</Text>
        {detail ? <Text style={text.small}>{detail}</Text> : null}
      </View>
      {onPress ? <Icon name="chevron" size={16} color={colors.ink3} /> : null}
    </Pressable>
  );
}

export default function Settings() {
  const { back, go, isPro, clearHistory, history, notify } = useApp();
  const [confirm, setConfirm] = useState(false);
  const version = `${Application.nativeApplicationVersion ?? '1.0.0'} (${Application.nativeBuildVersion ?? '1'})`;
  return (
    <Screen testID="settings">
      <TopBar onBack={back} title="Settings" />
      <Card style={{ backgroundColor: isPro ? colors.card : colors.ink, borderColor: isPro ? colors.line : colors.ink }} testID="settings-pro">
        <Text style={[text.heading, { color: isPro ? colors.ink : colors.paper }]}>{isPro ? 'You have Wickly Pro' : 'Wickly Pro'}</Text>
        <Text style={[text.body, { marginTop: space(1), color: isPro ? colors.ink2 : '#D9D4C7' }]}>
          {isPro ? 'Up to 40 reads a day, every lesson and unlimited practice.' : 'Up to 40 reads a day, every lesson and unlimited practice.'}
        </Text>
        {!isPro ? (
          <Pressable onPress={() => go({ name: 'paywall', reason: 'upgrade' })} testID="settings-upgrade" accessibilityRole="button"
            style={({ pressed }) => ({ marginTop: space(4), alignSelf: 'flex-start', backgroundColor: colors.paper, borderRadius: 99, paddingHorizontal: space(5), paddingVertical: space(3), opacity: pressed ? 0.8 : 1 })}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.ink }}>See plans</Text>
          </Pressable>
        ) : null}
      </Card>

      <SectionTitle>Purchases</SectionTitle>
      <Row icon="refresh" title="Restore purchases" testID="settings-restore" onPress={async () => notify((await restore()) ? 'Your Pro is back.' : 'No purchase to restore on this account.')} />
      <Divider />
      <Row icon="settings" title="Manage subscription" detail={Platform.OS === 'ios' ? 'In your App Store account' : 'In Google Play'} onPress={async () => {
        const url = (await manageUrl()) ?? (Platform.OS === 'ios' ? 'https://apps.apple.com/account/subscriptions' : 'https://play.google.com/store/account/subscriptions');
        Linking.openURL(url);
      }} />

      <SectionTitle>How reads work</SectionTitle>
      <Text style={text.body}>
        When you read a chart, the image is sent to {AI_PROVIDER_NAME} to be read and isn’t kept afterwards. Your reads are saved only on this phone. Wickly has no accounts, no ads and no tracking.
      </Text>
      <Text style={[text.body, { marginTop: space(3) }]}>{DISCLAIMER} It describes what a chart shows and how traders often read it. It doesn’t know the future, and it doesn’t know your situation.</Text>

      <SectionTitle>Wickly</SectionTitle>
      <Row icon="spark" title="Rate Wickly" onPress={async () => { if (await StoreReview.isAvailableAsync()) StoreReview.requestReview(); }} />
      <Divider />
      <Row icon="flag" title="Contact support" onPress={() => Linking.openURL(LINKS.support)} />
      <Divider />
      <Row icon="lock" title="Privacy policy" onPress={() => Linking.openURL(LINKS.privacy)} />
      <Divider />
      <Row icon="book" title="Terms of use" onPress={() => Linking.openURL(LINKS.terms)} />
      <Divider />
      <Row icon="trash" title="Delete all reads" detail={`${history.length} saved on this phone`} onPress={() => setConfirm(true)} testID="settings-clear" />

      <Text style={[text.small, { marginTop: space(8), textAlign: 'center' }]}>Wickly {version}</Text>

      <Sheet visible={confirm} onClose={() => setConfirm(false)} testID="clear">
        <Text style={text.heading}>Delete all reads?</Text>
        <Text style={[text.body, { marginTop: space(2) }]}>Every saved read and its image will be removed from this phone.</Text>
        <View style={{ gap: space(2), marginTop: space(6) }}>
          <Button title="Delete all" onPress={() => { clearHistory(); setConfirm(false); notify('All reads deleted.'); }} testID="clear-ok" />
          <Button title="Keep them" kind="ghost" onPress={() => setConfirm(false)} />
        </View>
      </Sheet>
    </Screen>
  );
}
