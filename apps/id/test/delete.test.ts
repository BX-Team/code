import { env } from 'cloudflare:workers';
import { expect, it } from 'vitest';
import { createAuth } from '../src/auth';
import { db } from '../src/db';
import worker from '../src/worker';

const waiting: Promise<unknown>[] = [];
const ctx = {
  waitUntil: (work: Promise<unknown>) => void waiting.push(work),
  passThroughOnException() {},
  props: {},
} as unknown as ExecutionContext;

async function signedIn(email: string) {
  const auth = await createAuth(env, ctx).$context;
  const user = await auth.internalAdapter.createUser({ email, emailVerified: true, name: email }, {
    method: 'email-otp',
  } as never);
  const { token } = await auth.internalAdapter.createSession(user.id);
  return { id: user.id, headers: { Authorization: `Bearer ${token}` } };
}

it('tells friends of a deleted BX ID, and asks a product that was down to forget it again', async () => {
  const me = await signedIn('leaving@example.test');
  const friend = await signedIn('staying@example.test');
  await db(env)
    .insertInto('friendship')
    .values({ userId: friend.id, friendId: me.id, status: 'accepted', createdAt: new Date().toISOString() })
    .execute();

  const connected = await worker.fetch(
    new Request('https://api.example.test/v1/play/connect', { headers: { ...friend.headers, Upgrade: 'websocket' } }),
    env,
    ctx,
  );
  const socket = connected.webSocket!;
  const told = new Promise(resolve => {
    socket.addEventListener('message', ({ data }) => {
      const event = JSON.parse(data as string);
      if (event.type === 'friend_removed') resolve(event.userId);
    });
  });
  socket.accept();

  const forgotten: string[] = [];
  const product = (forget: (userId: string) => Promise<void>) => ({ ...env, PRODUCT_SKINS: { forget } }) as never;
  const down = product(async () => {
    throw new Error('down');
  });
  const up = product(async userId => void forgotten.push(userId));

  const deleted = await worker.fetch(
    new Request('https://api.example.test/v1/auth/delete-user', {
      method: 'POST',
      headers: { ...me.headers, 'Content-Type': 'application/json', Origin: 'https://example.test' },
      body: '{}',
    }),
    down,
    ctx,
  );
  expect(deleted.status).toBe(200);
  await Promise.all(waiting);
  expect(await told).toBe(me.id);

  // A deletion that stopped half-way leaves a row for a BX ID still in use, whose data must stay.
  await db(env)
    .insertInto('pendingForget')
    .values({ userId: friend.id, createdAt: new Date().toISOString() })
    .execute();
  await worker.scheduled({} as never, up);
  expect(forgotten).toEqual([me.id]);
  const left = await db(env).selectFrom('pendingForget').select('userId').execute();
  expect(left).toEqual([{ userId: friend.id }]);
  socket.close();
});
