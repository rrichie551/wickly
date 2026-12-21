import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Root } from '../src/Root';
import { SAMPLE_ANALYSIS } from '../shared/sample';

jest.mock('../src/platform/images', () => ({
  pickChart: jest.fn(async () => ({ ok: true, image: { uri: 'file:///chart.jpg', base64: 'AAAA', width: 1200, height: 900, mime: 'image/jpeg' } })),
  keepImage: jest.fn(async (_id: string, img: { uri: string }) => img.uri),
  forgetImage: jest.fn(async () => undefined),
}));
jest.mock('expo-application', () => ({ nativeApplicationVersion: '1.0.0', nativeBuildVersion: '1' }));
jest.mock('expo-store-review', () => ({ isAvailableAsync: jest.fn(async () => false), requestReview: jest.fn() }));

const metrics = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 47, left: 0, right: 0, bottom: 34 } };
const ui = async (initial?: Parameters<typeof Root>[0]['initial']) => render(<SafeAreaProvider initialMetrics={metrics}><Root initial={initial} /></SafeAreaProvider>);
const prefs = { onboarded: true, aiConsent: false, freeUsed: 0, lastPracticeDay: null, bestStreak: 0, localId: 'wk_test_user_00000001' };

jest.setTimeout(20000);

describe('the main flow', () => {
  it('starts with onboarding and lands on Read', async () => {
    await ui({ stack: [{ name: 'onboarding' }], prefs: { ...prefs, onboarded: false } });
    for (let i = 0; i < 3; i++) await fireEvent.press(await screen.findByTestId('onboarding-next'));
    await screen.findByTestId('home');
  });

  it('locks Pro lessons for free users and opens free ones', async () => {
    await ui({ stack: [{ name: 'learn' }], prefs });
    await fireEvent.press(await screen.findByTestId('learn-gap'));
    await screen.findByTestId('paywall');
    expect(screen.getByText('Every pattern, explained.')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('paywall-close'));
    await fireEvent.press(await screen.findByTestId('learn-double-top'));
    await screen.findByTestId('pattern');
    expect(screen.getByText('Often read as bearish')).toBeTruthy();
  });

  it('runs a practice round and counts the score', async () => {
    await ui({ stack: [{ name: 'learn' }, { name: 'practice' }], prefs });
    for (let i = 0; i < 5; i++) {
      await fireEvent.press(await screen.findByTestId('option-0'));
      await fireEvent.press(await screen.findByTestId('practice-next'));
    }
    const score = await screen.findByTestId('practice-score');
    expect(String(score.props.children.join(''))).toMatch(/^[0-5] of 5$/);
  });

  it('lets anyone try the sample chart for free, with no notice and no read used', async () => {
    await ui({ stack: [{ name: 'home' }], prefs, history: [] });
    await fireEvent.press(await screen.findByTestId('home-read'));
    await fireEvent.press(await screen.findByTestId('choose-sample'));
    await screen.findByTestId('result-summary', {}, { timeout: 6000 });
    expect(screen.queryByTestId('consent')).toBeNull();
    expect(screen.queryByTestId('result-nudge')).toBeNull();
    expect(screen.getByTestId('result-try-own')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('result-close'));
    await screen.findByTestId('home');
    expect(screen.getByText('1 free read')).toBeTruthy();
  });

  it('cancelled consent does nothing', async () => {
    await ui({ stack: [{ name: 'home' }], prefs });
    await fireEvent.press(await screen.findByTestId('home-read'));
    await fireEvent.press(await screen.findByTestId('choose-library'));
    await fireEvent.press(await screen.findByTestId('consent-no'));
    await waitFor(() => expect(screen.queryByTestId('reading')).toBeNull());
    expect(screen.getByTestId('home')).toBeTruthy();
  });

  it('deletes all reads from settings', async () => {
    const history = [{ id: 'a', createdAt: Date.now(), imageUri: 'x', width: 1, height: 1, analysis: SAMPLE_ANALYSIS }];
    await ui({ stack: [{ name: 'home' }, { name: 'settings' }], prefs, history });
    expect(await screen.findByText('1 saved on this phone')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('settings-clear'));
    await fireEvent.press(await screen.findByTestId('clear-ok'));
    expect(await screen.findByText('0 saved on this phone')).toBeTruthy();
  });
  // Runs last: the simulated purchase stays on for the rest of this file.
  it('reads the first chart free, then offers Pro gently and lets you buy it', async () => {
    await ui({ stack: [{ name: 'home' }], prefs, history: [] });
    await screen.findByTestId('home');
    expect(screen.getByText('1 free read')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('home-read'));
    await fireEvent.press(await screen.findByTestId('choose-library'));
    // First read: a one-time note about the AI provider.
    await fireEvent.press(await screen.findByTestId('consent-ok'));
    await screen.findByTestId('reading', {}, { timeout: 3000 });
    const summary = await screen.findByTestId('result-summary', {}, { timeout: 8000 });
    expect(summary.props.children).toBe(SAMPLE_ANALYSIS.summary);
    expect(screen.getByText(/Educational only\. Not financial advice/)).toBeTruthy();

    // The offer sits at the end of the read, not in front of it.
    await fireEvent.press(screen.getByTestId('result-nudge-cta'));
    await screen.findByTestId('paywall');
    expect(screen.getByText(/No free trial/)).toBeTruthy();
    expect(screen.getByText('Save 81%')).toBeTruthy();

    // Closing is always one tap.
    await fireEvent.press(screen.getByTestId('paywall-close'));
    await screen.findByTestId('result');
    await fireEvent.press(screen.getByTestId('result-close'));
    await screen.findByTestId('home');
    expect(screen.getByText('Free read used')).toBeTruthy();
    expect(screen.getByTestId('recent-0')).toBeTruthy();

    // A second read goes straight to the paywall, without opening the camera.
    await fireEvent.press(screen.getByTestId('home-read'));
    await fireEvent.press(await screen.findByTestId('choose-camera'));
    await screen.findByTestId('paywall');
    await fireEvent.press(screen.getByTestId('plan-weekly'));
    await fireEvent.press(screen.getByTestId('paywall-buy'));
    // Development builds simulate the purchase; the paywall closes by itself.
    await screen.findByTestId('home');
    expect(screen.getByText('Wickly Pro')).toBeTruthy();
  });

});
