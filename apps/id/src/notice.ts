import { BannerSchema, LauncherNoticeSchema, type Notice } from '@bx-team/types/schema/bxid';
import { noticeFlag } from '@bx-team/worker/flags';
import { Hono } from 'hono';

/** What the site and Riven show everyone, such as "sign-in is down"; no session needed. */
export const notice = new Hono<{ Bindings: Env }>();

notice.get('/', async c => {
  const [site, riven] = await Promise.all([
    noticeFlag(c.env.FLAGS, 'site-banner'),
    noticeFlag(c.env.FLAGS, 'launcher-notice'),
  ]);
  const banner = BannerSchema.safeParse(site);
  const launcher = LauncherNoticeSchema.safeParse(riven);
  c.header('Cache-Control', 'public, max-age=60');
  return c.json({
    banner: banner.success ? banner.data : null,
    launcher: launcher.success ? launcher.data : null,
  } satisfies Notice);
});
