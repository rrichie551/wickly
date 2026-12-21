import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator, Animated, Easing, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View,
  type StyleProp, type TextStyle, type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius, space, text, MAX_CONTENT } from './theme';
import { Icon, type IconName } from './Icon';

/** A full screen with the paper background and a centred reading column. */
export function Screen({ children, scroll = true, testID, footer, max = MAX_CONTENT, bg = colors.paper, center }: {
  children: React.ReactNode; scroll?: boolean; testID?: string; footer?: React.ReactNode; max?: number; bg?: string;
  /** Centre short content vertically on tall screens (tablets). */
  center?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const column = { width: '100%' as const, maxWidth: max, alignSelf: 'center' as const, paddingHorizontal: space(5) };
  return (
    <View style={[st.screen, { backgroundColor: bg, paddingTop: insets.top }]} testID={testID}>
      {scroll ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={[{ paddingBottom: footer ? space(6) : insets.bottom + space(10) }, center && { flexGrow: 1, justifyContent: 'center' }]} showsVerticalScrollIndicator={false}>
          <View style={column}>{children}</View>
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, column]}>{children}</View>
      )}
      {footer ? <View style={[column, { paddingBottom: Math.max(insets.bottom, space(4)), paddingTop: space(3) }]}>{footer}</View> : null}
    </View>
  );
}

export function Button({ title, onPress, kind = 'primary', icon, busy, disabled, testID, style }: {
  title: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'ghost'; icon?: IconName; busy?: boolean;
  disabled?: boolean; testID?: string; style?: StyleProp<ViewStyle>;
}) {
  const fg = kind === 'primary' ? colors.paper : colors.ink;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled || busy}
      onPress={onPress}
      style={({ pressed }) => [
        st.btn,
        kind === 'primary' && { backgroundColor: colors.ink },
        kind === 'secondary' && { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.lineStrong },
        kind === 'ghost' && { minHeight: 44, backgroundColor: 'transparent' },
        { opacity: disabled ? 0.4 : pressed ? 0.82 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] },
        style,
      ]}
    >
      {busy ? <ActivityIndicator color={fg} /> : (
        <View style={st.row}>
          {icon ? <Icon name={icon} color={fg} size={20} /> : null}
          <Text style={[text.button, { color: fg }, kind === 'ghost' && { color: colors.ink2, fontFamily: fonts.sansMedium }]} numberOfLines={1}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

export function IconButton({ name, onPress, label, testID, color = colors.ink }: { name: IconName; onPress: () => void; label: string; testID?: string; color?: string }) {
  return (
    <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={12}
      style={({ pressed }) => [st.iconBtn, pressed && { backgroundColor: colors.paper2 }]}>
      <Icon name={name} color={color} />
    </Pressable>
  );
}

/** Slim top bar: a back or close button on the left, an optional action on the right. */
export function TopBar({ onBack, back = 'back', title, right, backTestID }: { onBack?: () => void; back?: 'back' | 'close'; title?: string; right?: React.ReactNode; backTestID?: string }) {
  return (
    <View style={st.topbar}>
      <View style={st.topSide}>{onBack ? <IconButton name={back} label={back === 'back' ? 'Back' : 'Close'} onPress={onBack} testID={backTestID ?? `${back}-button`} /> : null}</View>
      <Text style={[text.label, { flex: 1, textAlign: 'center', color: colors.ink2 }]} numberOfLines={1}>{title}</Text>
      <View style={[st.topSide, { alignItems: 'flex-end' }]}>{right}</View>
    </View>
  );
}

export function Chip({ label, tone = 'neutral', icon, testID }: { label: string; tone?: 'neutral' | 'up' | 'down' | 'gold' | 'ink'; icon?: IconName; testID?: string }) {
  const map = {
    neutral: [colors.paper2, colors.ink2],
    up: [colors.upSoft, colors.up],
    down: [colors.downSoft, colors.down],
    gold: [colors.goldSoft, colors.gold],
    ink: [colors.ink, colors.paper],
  } as const;
  const [bg, fg] = map[tone];
  return (
    <View style={[st.chip, { backgroundColor: bg }]} testID={testID}>
      {icon ? <Icon name={icon} size={15} color={fg} stroke={1.8} /> : null}
      <Text style={[st.chipText, { color: fg }]}>{label}</Text>
    </View>
  );
}

export function Card({ children, style, testID }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; testID?: string }) {
  return <View style={[st.card, style]} testID={testID}>{children}</View>;
}

export function SectionTitle({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[st.section, style]} accessibilityRole="header">{children}</Text>;
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: StyleSheet.hairlineWidth * 2, backgroundColor: colors.line }, style]} />;
}

/** Fades and lifts its children in once, for a calm sense of arrival. */
export function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 420, delay, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }).start();
  }, [v, delay]);
  return (
    <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}

/** A bottom sheet over a soft backdrop. Tapping outside closes it. */
export function Sheet({ visible, onClose, children, testID }: { visible: boolean; onClose: () => void; children: React.ReactNode; testID?: string }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={st.backdrop} onPress={onClose} accessibilityLabel="Close" testID={testID ? `${testID}-backdrop` : undefined} />
      <View style={st.sheetWrap} pointerEvents="box-none">
        <View style={[st.sheet, { paddingBottom: Math.max(insets.bottom, space(5)) }]} testID={testID}>
          <View style={st.grabber} />
          {children}
        </View>
      </View>
    </Modal>
  );
}

export const st = StyleSheet.create({
  screen: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  btn: { minHeight: 54, borderRadius: radius.pill, paddingHorizontal: space(6), alignItems: 'center', justifyContent: 'center' },
  iconBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  topbar: { flexDirection: 'row', alignItems: 'center', minHeight: 56, marginHorizontal: -space(2) },
  topSide: { width: 72, flexDirection: 'row', alignItems: 'center' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill },
  chipText: { fontFamily: fonts.sansMedium, fontSize: 13, lineHeight: 17 },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, padding: space(5) },
  section: { ...text.label, textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 12, marginTop: space(9), marginBottom: space(3) },
  backdrop: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(22,21,19,0.32)' },
  sheetWrap: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  sheet: { width: '100%', maxWidth: MAX_CONTENT, backgroundColor: colors.paper, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, paddingHorizontal: space(6), paddingTop: space(3) },
  grabber: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.lineStrong, marginBottom: space(5) },
});
