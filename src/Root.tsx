import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppProvider, useApp, type InitialState } from './state/AppContext';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Learn from './screens/Learn';
import PatternScreen from './screens/Pattern';
import Practice from './screens/Practice';
import Reading from './screens/Reading';
import Result from './screens/Result';
import Paywall from './screens/Paywall';
import Settings from './screens/Settings';
import History from './screens/History';
import { ChooserSheet, ConsentSheet } from './screens/Sheets';
import { TabBar } from './ui/parts';
import { Reveal } from './ui/kit';
import { colors, fonts, MAX_CONTENT, space } from './ui/theme';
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

export function Root({ initial }: { initial?: InitialState }) {
  return (
    <AppProvider initial={initial}>
      <Router />
    </AppProvider>
  );
}
