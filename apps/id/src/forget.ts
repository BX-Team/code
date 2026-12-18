import { products } from '@bx-team/worker/bxid';
import { db } from './db';

const PER_RUN = 50;

/** Noted before the BX ID is deleted, so a failure after that cannot lose track of its data. */
export async function expectForget(env: Env, userId: string) {
  await db(env)
    .insertInto('pendingForget')
    .values({ userId, createdAt: new Date().toISOString() })
    .onConflict(oc => oc.doNothing())
    .execute();
}

export async function forgetAccount(env: Env, userId: string) {
  const results = await Promise.allSettled([
    ...products(env).map(product => product.forget(userId)),
    env.HUB.get(env.HUB.idFromName(userId)).erase(),
  ]);
  const failed = results.filter(result => result.status === 'rejected');
  if (failed.length) {
    console.error('deleted BX ID not forgotten yet', userId, ...failed.map(result => result.reason));
    return;
  }
  await db(env).deleteFrom('pendingForget').where('userId', '=', userId).execute();
}

export async function retryForgets(env: Env) {
  const rows = await db(env)
    .selectFrom('pendingForget')
    .select('userId')
    // A deletion that itself failed leaves a row too, and that BX ID is still in use.
    .where(eb =>
      eb.not(eb.exists(eb.selectFrom('user').select('user.id').whereRef('user.id', '=', 'pendingForget.userId'))),
    )
    .orderBy('createdAt')
    .limit(PER_RUN)
    .execute();
  for (const { userId } of rows) await forgetAccount(env, userId);
}
