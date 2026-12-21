// Browser preview: the picker opens a file chooser; images are kept as data URIs.
import { SAMPLE_URI } from '../ui/imageSource';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

export type Picked = { uri: string; base64: string; width: number; height: number; mime: 'image/jpeg' };
export type Source = 'camera' | 'library' | 'sample';
export type PickResult = { ok: true; image: Picked } | { ok: false; reason: 'cancelled' | 'denied' | 'failed' };

export async function prepare(uri: string, w: number, h: number): Promise<Picked> {
  const scale = Math.min(1, 1280 / Math.max(w || 1280, h || 1280));
  const ctx = ImageManipulator.manipulate(uri);
  if (scale < 1) ctx.resize({ width: Math.round(w * scale) });
  const img = await ctx.renderAsync();
  const out = await img.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
  const base64 = out.base64 ?? out.uri.replace(/^data:[^,]+,/, '');
  return { uri: `data:image/jpeg;base64,${base64}`, base64, width: out.width, height: out.height, mime: 'image/jpeg' };
}

export async function pickChart(source: Source): Promise<PickResult> {
  try {
    if (source === 'sample') return { ok: true, image: { uri: SAMPLE_URI, base64: '', width: 1200, height: 900, mime: 'image/jpeg' } };
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 });
    if (res.canceled || !res.assets?.[0]) return { ok: false, reason: 'cancelled' };
    const a = res.assets[0];
    return { ok: true, image: await prepare(a.uri, a.width, a.height) };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}

export async function keepImage(_id: string, image: Picked): Promise<string> {
  if (image.uri === SAMPLE_URI) return SAMPLE_URI;
  // A small copy keeps browser storage from filling up.
  try {
    const small = await prepare(image.uri, image.width, image.height);
    return small.uri;
  } catch {
    return image.uri;
  }
}

export async function forgetImage(_uri: string) {}
