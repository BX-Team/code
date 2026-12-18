import { WorkerEntrypoint } from 'cloudflare:workers';
import type { BxIdProduct } from '@bx-team/worker/bxid';
import { db } from './app';
import { stored } from './library';

/** Skins as a BX ID product: BX ID's `PRODUCT_SKINS` binding. */
export class SkinsService extends WorkerEntrypoint<Env> implements BxIdProduct {
  /** Drops everything kept for a deleted BX ID: its nicks, held ones too, so they are free at once, and every PNG. */
  async forget(userId: string): Promise<void> {
    await db(this.env).deleteFrom('profile').where('userId', '=', userId).execute();
    const keys = (await stored(this.env, userId)).map(object => object.key);
    // R2 deletes at most 1000 keys at once.
    for (let i = 0; i < keys.length; i += 1000) await this.env.TEXTURES.delete(keys.slice(i, i + 1000));
  }
}
