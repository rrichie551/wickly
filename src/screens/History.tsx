import React from 'react';
import { Text, View } from 'react-native';
import { useApp } from '../state/AppContext';
import { Divider, Screen, TopBar } from '../ui/kit';
import { ReadRow } from '../ui/parts';
import { space, text } from '../ui/theme';

export default function History() {
  const { history, back, go } = useApp();
  return (
    <Screen testID="history">
      <TopBar onBack={back} title="All reads" />
      <Text style={[text.title, { marginBottom: space(3) }]}>{history.length} {history.length === 1 ? 'read' : 'reads'}</Text>
      {history.map((r, i) => (
        <View key={r.id}>
          {i > 0 ? <Divider /> : null}
          <ReadRow read={r} onPress={() => go({ name: 'result', id: r.id })} testID={`history-${i}`} />
        </View>
      ))}
    </Screen>
  );
}
