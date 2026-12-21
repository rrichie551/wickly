import React, { useMemo } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
// Import each weight on its own so only these five font files ship with the app.
import { InstrumentSerif_400Regular } from '@expo-google-fonts/instrument-serif/400Regular';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif/400Regular_Italic';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { AppProvider, useApp, type InitialState } from './src/state/AppContext';
import Onboarding from './src/screens/Onboarding';
import Home from './src/screens/Home';
import Learn from './src/screens/Learn';
import PatternScreen from './src/screens/Pattern';
import Practice from './src/screens/Practice';
import Reading from './src/screens/Reading';
import Result from './src/screens/Result';
import Paywall from './src/screens/Paywall';
import Settings from './src/screens/Settings';
import History from './src/screens/History';
import { ChooserSheet, ConsentSheet } from './src/screens/Sheets';
import { TabBar } from './src/ui/parts';
import { Reveal } from './src/ui/kit';
import { colors, fonts, MAX_CONTENT, space } from './src/ui/theme';
import { loadDemo } from './src/demo';

function Notice() {
  const { notice } = useApp();
  const insets = useSafeAreaInsets();
  if (!notice) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: insets.top + space(2), alignItems: 'center', paddingHorizontal: space(4) }}>
      <Reveal key={notice.id} style={{ maxWidth: MAX_CONTENT, width: '100%' }}>
        <View testID="notice" style={{ backgroundColor: colors.ink, borderRadius: 18, paddingHorizontal: space(5), paddingVertical: space(4) }}>
          <Text style={{ color: colors.paper, fontFamily: fonts.sansMedium, fontSize: 15, lineHeight: 21 }}>{notice.text}</Text>
        </View>
      </Reveal>
    </View>
  );
}

function Router() {
  const { ready, route, tab } = useApp();
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={colors.ink} /></View>;
  let screen: React.ReactNode;
  switch (route.name) {
    case 'onboarding': screen = <Onboarding />; break;
    case 'home': screen = <Home />; break;
    case 'learn': screen = <Learn />; break;
    case 'pattern': screen = <PatternScreen id={route.id} />; break;
    case 'practice': screen = <Practice />; break;
    case 'reading': screen = <Reading image={route.image} />; break;
    case 'result': screen = <Result id={route.id} fresh={route.fresh} />; break;
    case 'paywall': screen = <Paywall reason={route.reason} />; break;
    case 'settings': screen = <Settings />; break;
    case 'history': screen = <History />; break;
  }
  const tabs = route.name === 'home' || route.name === 'learn';
  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      {screen}
      {tabs ? <TabBar active={route.name as 'home' | 'learn'} onTab={tab} /> : null}
      <ChooserSheet />
      <ConsentSheet />
      <Notice />
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic, Inter_400Regular, Inter_500Medium, Inter_600SemiBold });
  const demo: InitialState | undefined = useMemo(() => loadDemo(), []);
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {loaded ? (
        <AppProvider initial={demo}>
          <Router />
        </AppProvider>
      ) : (
        <View style={{ flex: 1, backgroundColor: colors.paper }} />
      )}
    </SafeAreaProvider>
  );
}
