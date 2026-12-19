import { LauncherNoticeSchema } from '@bx-team/types/schema/bxid';
import { expect, it } from 'vitest';

it('shows no launcher notice for an empty or unsafe flag', () => {
  expect(LauncherNoticeSchema.safeParse({}).success).toBe(false);
  expect(LauncherNoticeSchema.safeParse({ text: { en: 'Down' }, url: 'http://example.com' }).success).toBe(false);
  expect(LauncherNoticeSchema.parse({ minVersion: '1.4.0' })).toEqual({ minVersion: '1.4.0', tone: 'info' });
});
