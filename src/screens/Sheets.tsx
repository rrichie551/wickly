// The two small sheets on the way into a read: where the chart comes from, and (once) what
// happens to the image.
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { AI_PROVIDER_NAME } from '../config';
import { useApp } from '../state/AppContext';
import { Icon, type IconName } from '../ui/Icon';
import { Button, Divider, Sheet } from '../ui/kit';
import { colors, fonts, space, text } from '../ui/theme';

function Option({ icon, title, detail, onPress, testID }: { icon: IconName; title: string; detail: string; onPress: () => void; testID: string }) {
  return (
    <Pressable onPress={onPress} testID={testID} accessibilityRole="button" accessibilityLabel={title}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space(4), paddingVertical: space(4), opacity: pressed ? 0.6 : 1 })}>
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={21} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink }}>{title}</Text>
        <Text style={text.small}>{detail}</Text>
      </View>
    </Pressable>
  );
}

export function ChooserSheet() {
  const { chooserOpen, setChooserOpen, startRead } = useApp();
  return (
    <Sheet visible={chooserOpen} onClose={() => setChooserOpen(false)} testID="chooser">
      <Text style={text.heading}>Read a chart</Text>
      <View style={{ marginTop: space(2) }}>
        <Option icon="camera" title="Take a photo" detail="Of a chart on a screen" onPress={() => startRead('camera')} testID="choose-camera" />
        <Divider />
        <Option icon="image" title="Upload a screenshot" detail="Sharpest results, crop to the chart" onPress={() => startRead('library')} testID="choose-library" />
        <Divider />
        <Option icon="spark" title="Try the sample chart" detail="See a full read. Free, nothing is sent" onPress={() => startRead('sample')} testID="choose-sample" />
      </View>
    </Sheet>
  );
}

export function ConsentSheet() {
  const { consentOpen, closeConsent } = useApp();
  return (
    <Sheet visible={consentOpen} onClose={() => closeConsent(false)} testID="consent">
      <Text style={text.heading}>Before your first read</Text>
      <Text style={[text.body, { marginTop: space(3) }]}>
        To read a chart, Wickly sends the image to its AI provider ({AI_PROVIDER_NAME}). The image isn’t kept after it’s read, and your history stays on this phone.
      </Text>
      <Text style={[text.body, { marginTop: space(3) }]}>Crop out anything private, like account numbers or balances.</Text>
      <View style={{ gap: space(2), marginTop: space(6) }}>
        <Button title="Continue" onPress={() => closeConsent(true)} testID="consent-ok" />
        <Button title="Not now" kind="ghost" onPress={() => closeConsent(false)} testID="consent-no" />
      </View>
    </Sheet>
  );
}
