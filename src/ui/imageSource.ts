// The built-in sample chart is stored in history as this marker and drawn straight from the
// app bundle, so trying it touches no files, no picker and no network.
import type { ImageSourcePropType } from 'react-native';

export const SAMPLE_URI = 'wickly-sample';

export function imageSource(uri: string): ImageSourcePropType {
  return uri === SAMPLE_URI ? require('../../assets/sample-chart.png') : { uri };
}
