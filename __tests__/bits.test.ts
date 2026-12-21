import { addRead, HISTORY_MAX, relativeDay, type Read } from '../src/core/history';
import { FALLBACK_PLANS, perWeek, saving } from '../src/purchases/types';
import { spreadTags } from '../src/ui/parts';
import { SAMPLE_ANALYSIS } from '../shared/sample';

const read = (id: string): Read => ({ id, createdAt: 0, imageUri: 'x', width: 1, height: 1, analysis: SAMPLE_ANALYSIS });

describe('history', () => {
  it('puts new reads first, replaces duplicates and caps the list', () => {
    let list: Read[] = [];
    for (let i = 0; i < HISTORY_MAX + 3; i++) list = addRead(list, read(`r${i}`)).list;
    expect(list).toHaveLength(HISTORY_MAX);
    expect(list[0].id).toBe(`r${HISTORY_MAX + 2}`);
    const { list: again, dropped } = addRead(list, read('r60'));
    expect(again[0].id).toBe('r60');
    expect(again.filter((r) => r.id === 'r60')).toHaveLength(1);
    expect(dropped).toHaveLength(0);
  });

  it('labels days in plain words', () => {
    const now = new Date(2026, 11, 21, 10).getTime();
    expect(relativeDay(now - 3600_000, now)).toBe('Today');
    expect(relativeDay(new Date(2026, 11, 20, 23).getTime(), now)).toBe('Yesterday');
    expect(relativeDay(new Date(2026, 10, 2).getTime(), now)).toBe('Nov 2');
  });
});

describe('pricing copy', () => {
  it('works out the weekly price and saving of the 6-month plan', () => {
    expect(perWeek(FALLBACK_PLANS[0])).toBe('$1.92');
    expect(perWeek(FALLBACK_PLANS[1])).toBeNull();
    expect(saving(FALLBACK_PLANS)).toBe(81);
    expect(saving([{ ...FALLBACK_PLANS[0], currency: 'EUR' }, FALLBACK_PLANS[1]])).toBeNull();
  });
});

describe('level tags', () => {
  it('spaces tags that would overlap and keeps them on the image', () => {
    expect(spreadTags([20, 30, 200], 24, 300)).toEqual([20, 44, 200]);
    expect(spreadTags([280, 285, 290], 24, 276)).toEqual([228, 252, 276]);
    expect(spreadTags([-5], 24, 300)).toEqual([0]);
  });
});
