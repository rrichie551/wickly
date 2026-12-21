// Getting a chart into the app: camera, photo library or the built-in sample. Every image is
// cropped by the user (the picker's editor), then shrunk to a JPEG the AI reads well.
import { Asset } from 'expo-asset';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as FS from 'expo-file-system/legacy';

export type Picked = { uri: string; base64: string; width: number; height: number; mime: 'image/jpeg' };
export type Source = 'camera' | 'library' | 'sample';
export type PickResult = { ok: true; image: Picked } | { ok: false; reason: 'cancelled' | 'denied' | 'failed' };

const MAX_SIDE = 1280;

export async function prepare(uri: string, w: number, h: number): Promise<Picked> {
  const scale = Math.min(1, MAX_SIDE / Math.max(w || MAX_SIDE, h || MAX_SIDE));
  const ctx = ImageManipulator.manipulate(uri);
  if (scale < 1) ctx.resize({ width: Math.round(w * scale) });
  const img = await ctx.renderAsync();
  const out = await img.saveAsync({ format: SaveFormat.JPEG, compress: 0.82, base64: true });
  return { uri: out.uri, base64: out.base64 ?? '', width: out.width, height: out.height, mime: 'image/jpeg' };
}

export async function pickChart(source: Source): Promise<PickResult> {
  try {
    if (source === 'sample') {
      const a = Asset.fromModule(require('../../assets/sample-chart.png'));
      await a.downloadAsync();
      return { ok: true, image: await prepare(a.localUri ?? a.uri, a.width ?? 1200, a.height ?? 900) };
    }
    // The photo library opens the system picker, which needs no permission. The camera does.
    if (source === 'camera') {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) return { ok: false, reason: 'denied' };
    }
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], allowsEditing: true, quality: 1 };
    const res = source === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    if (res.canceled || !res.assets?.[0]) return { ok: false, reason: 'cancelled' };
    const a = res.assets[0];
    return { ok: true, image: await prepare(a.uri, a.width, a.height) };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}

const DIR = `${FS.documentDirectory ?? ''}reads/`;

/** Copies a read's image into the app's own folder so history survives cache clean-ups. */
export async function keepImage(id: string, image: Picked): Promise<string> {
  try {
    await FS.makeDirectoryAsync(DIR, { intermediates: true }).catch(() => undefined);
    const to = `${DIR}${id}.jpg`;
    await FS.copyAsync({ from: image.uri, to });
    return to;
  } catch {
    return image.uri;
  }
}

export async function forgetImage(uri: string) {
  if (uri.startsWith(DIR)) await FS.deleteAsync(uri, { idempotent: true }).catch(() => undefined);
}
