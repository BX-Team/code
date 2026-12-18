import { env, exports } from 'cloudflare:workers';
import { expect, it } from 'vitest';

const headers = { authorization: 'Bearer librarian' };

function call(path: string, init: RequestInit = {}) {
  return exports.default.fetch(new Request(`https://api.example.test/v1/skins${path}`, { headers, ...init }));
}

/** A PNG header is all the Worker reads; `seed` makes each file its own. */
function png(seed: number) {
  const bytes = new Uint8Array(32);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  bytes.set(new TextEncoder().encode('IHDR'), 12);
  new DataView(bytes.buffer).setUint32(16, 64);
  new DataView(bytes.buffer).setUint32(20, 64);
  new DataView(bytes.buffer).setUint32(28, seed);
  return bytes;
}

async function claim(name: string) {
  await call('/profiles', {
    method: 'POST',
    headers: { ...headers, 'content-type': 'application/json' },
    body: JSON.stringify({ name }),
  });
}

const upload = (name: string, seed: number) => call(`/profiles/${name}/skin`, { method: 'PUT', body: png(seed) });

it('keeps a bounded library: full until a skin no nick wears is deleted', async () => {
  await claim('Librarian');
  const { limit } = (await (await call('/me')).json()) as { limit: number };
  for (let seed = 0; seed < limit; seed++) expect((await upload('Librarian', seed)).status).toBe(200);

  const full = await upload('Librarian', limit);
  expect(full.status).toBe(400);
  expect(await full.json()).toMatchObject({ code: 'SKIN_LIMIT', params: { max: limit } });
  expect((await upload('Librarian', 0)).status).toBe(200);

  const { recent } = (await (await call('/me')).json()) as { recent: { hash: string }[] };
  expect(recent).toHaveLength(limit);
  const { profiles } = (await (await call('/profiles')).json()) as { profiles: { skin: { hash: string } }[] };
  const worn = profiles[0]!.skin.hash;
  const spare = recent.find(skin => skin.hash !== worn)!.hash;

  const refused = await call(`/me/${worn}`, { method: 'DELETE' });
  expect(refused.status).toBe(409);
  expect(await refused.json()).toMatchObject({ code: 'SKIN_WORN', params: { name: 'Librarian' } });

  expect((await call(`/me/${spare}`, { method: 'DELETE' })).status).toBe(204);
  expect(await env.TEXTURES.head(`librarian/classic/${spare}.png`)).toBeNull();
  expect((await upload('Librarian', limit)).status).toBe(200);
});

it('limits game servers by network, so one cannot use up what Mojang allows us', async () => {
  // Over twice the limit, as the limiter's minute may turn over in the middle.
  const asks = Array.from({ length: 1201 }, (_, i) =>
    call('/session/minecraft/hasJoined', { headers: { 'cf-connecting-ip': `2001:db8::${(i + 1).toString(16)}` } }),
  );
  const statuses = (await Promise.all(asks)).map(answer => answer.status);
  expect(statuses).toContain(429);
  const other = await call('/session/minecraft/hasJoined', { headers: { 'cf-connecting-ip': '2001:db8:0:1::1' } });
  expect(other.status).toBe(400);
});
