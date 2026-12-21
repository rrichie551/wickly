import React, { useMemo } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
// Import each weight on its own so only these five font files ship with the app.
import { InstrumentSerif_400Regular } from '@expo-google-fonts/instrument-serif/400Regular';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif/400Regular_Italic';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import type { InitialState } from './src/state/AppContext';
import { Root } from './src/Root';
import { colors } from './src/ui/theme';
import { loadDemo } from './src/demo';

export default function App() {
  const [loaded] = useFonts({ InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic, Inter_400Regular, Inter_500Medium, Inter_600SemiBold });
  const demo: InitialState | undefined = useMemo(() => loadDemo(), []);
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {loaded ? <Root initial={demo} /> : <View style={{ flex: 1, backgroundColor: colors.paper }} />}
    </SafeAreaProvider>
  );
}
