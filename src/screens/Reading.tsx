import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Platform, StyleSheet, Text, View } from 'react-native';
import type { Picked } from '../platform/images';
import { Reveal, Screen } from '../ui/kit';
import { imageSource } from '../ui/imageSource';
import { colors, radius, space, text } from '../ui/theme';

const STEPS = ['Finding the trend', 'Looking for patterns', 'Marking support and resistance', 'Writing it up in plain English'];

export default function Reading({ image }: { image: Picked }) {
  const sweep = useRef(new Animated.Value(0)).current;
  const [h, setH] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(sweep, { toValue: 1, duration: 1600, easing: Easing.inOut(Easing.quad), useNativeDriver: Platform.OS !== 'web' }),
        Animated.timing(sweep, { toValue: 0, duration: 1600, easing: Easing.inOut(Easing.quad), useNativeDriver: Platform.OS !== 'web' }),
      ]),
    );
    loop.start();
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 1500);
    return () => { loop.stop(); clearInterval(t); };
  }, [sweep]);

  const ratio = image.width && image.height ? Math.max(0.5, Math.min(2.4, image.width / image.height)) : 4 / 3;
  return (
    <Screen testID="reading" scroll={false}>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <View style={[s.frame, { aspectRatio: ratio }]} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
          <Image source={imageSource(image.uri)} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(245,242,234,0.10)' }]} />
          <Animated.View style={[s.sweep, { transform: [{ translateY: sweep.interpolate({ inputRange: [0, 1], outputRange: [0, Math.max(0, h - 2)] }) }] }]} />
        </View>
        <Text style={[text.title, { marginTop: space(9), textAlign: 'center' }]} accessibilityRole="header">Reading your chart</Text>
        <Reveal key={step}>
          <Text style={[text.body, { textAlign: 'center', marginTop: space(2) }]} testID="reading-step">{STEPS[step]}…</Text>
        </Reveal>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  frame: { width: '100%', maxHeight: 420, alignSelf: 'center', borderRadius: radius.lg, overflow: 'hidden', backgroundColor: '#131722' },
  sweep: { position: 'absolute', left: 0, right: 0, top: 0, height: 2, backgroundColor: colors.paper, shadowColor: colors.paper, shadowOpacity: 0.9, shadowRadius: 12, opacity: 0.9 },
});
