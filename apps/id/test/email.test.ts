import { env } from 'cloudflare:workers';
import { afterEach, expect, it, vi } from 'vitest';
import { WorkerMailer } from 'worker-mailer';
import { createAuth } from '../src/auth';
import { db } from '../src/db';
import worker from '../src/worker';

const send = vi.spyOn(WorkerMailer, 'send').mockResolvedValue(undefined);

const waiting: Promise<unknown>[] = [];
const ctx = {
  waitUntil: (work: Promise<unknown>) => void waiting.push(work),
  passThroughOnException() {},
  props: {},
} as unknown as ExecutionContext;

afterEach(() => send.mockClear());

async function mails() {
  await Promise.all(waiting.splice(0));
  return send.mock.calls.map(([, mail]) => mail as { to: { email: string }; subject: string; text: string });
}

function post(path: string, body: unknown, headers: Record<string, string> = {}, cf?: unknown) {
  return worker.fetch(
    new Request(`https://api.example.test/v1/auth${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://example.test', ...headers },
      body: JSON.stringify(body),
      cf,
    } as RequestInit),
    env,
    ctx,
  );
}

async function account(email: string) {
  const auth = await createAuth(env, ctx).$context;
  const user = await auth.internalAdapter.createUser({ email, emailVerified: true, name: 'Someone' }, {
    method: 'email-otp',
  } as never);
  const { token } = await auth.internalAdapter.createSession(user.id);
  await mails();
  send.mockClear();
  return { id: user.id, headers: { Authorization: `Bearer ${token}` } };
}

/** Sent through the API, as Turnstile guards the route. */
async function code(email: string, type: 'sign-in' | 'email-verification') {
  await createAuth(env, ctx).api.sendVerificationOTP({ body: { email, type } });
  return lastCode(email);
}

async function lastCode(email: string) {
  const mail = (await mails()).findLast(m => m.to.email === email);
  return mail?.subject.slice(0, 6) ?? '';
}

it('changes the email only with a code from each address, and tells the old one', async () => {
  const me = await account('old@example.com');
  const taken = await account('taken@example.com');
  const change = (newEmail: string, otp: string) => post('/email-otp/change-email', { newEmail, otp }, me.headers);

  const unproven = await post('/email-otp/request-email-change', { newEmail: 'new@example.com' }, me.headers);
  expect(unproven.status).toBe(400);
  expect(await mails()).toEqual([]);

  const current = await code('old@example.com', 'email-verification');
  const asked = await post(
    '/email-otp/request-email-change',
    { newEmail: 'new@example.com', otp: current },
    me.headers,
  );
  expect(asked.status).toBe(200);
  expect((await change('taken@example.com', await lastCode('new@example.com'))).status).toBe(400);
  expect((await change('new@example.com', await lastCode('new@example.com'))).status).toBe(200);

  const rows = await db(env).selectFrom('user').select(['id', 'email']).where('id', 'in', [me.id, taken.id]).execute();
  expect(rows).toContainEqual({ id: me.id, email: 'new@example.com' });
  expect(rows).toContainEqual({ id: taken.id, email: 'taken@example.com' });
  expect((await mails()).at(-1)).toMatchObject({
    to: { email: 'old@example.com' },
    subject: 'The email of your BX ID was changed',
  });
  const logged = await db(env)
    .selectFrom('activity')
    .select('detail')
    .where('userId', '=', me.id)
    .where('kind', '=', 'email')
    .execute();
  expect(logged).toEqual([{ detail: '{"to":"new@example.com"}' }]);
});
