import { generateKeyPairSync, randomBytes } from 'node:crypto';
import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

/** Mojang's mirrors as the tests see them: one taken name; crafthead.net fails for names in `Down`, playerdb.co for `AllDown`. */
async function mirrors(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const name = url.pathname.split('/').pop() ?? '';
  if (url.host === 'crafthead.net') {
    if (name.endsWith('Down')) return new Response('error', { status: 502 });
    if (name === 'Notch') return Response.json({ id: '069a79f444e94726a5befca90e38aaf5', name, properties: [] });
    return Response.json({ error: 'User does not exist' }, { status: 404 });
  }
  if (url.host === 'playerdb.co') {
    if (name.endsWith('AllDown')) return new Response('error', { status: 502 });
    if (name === 'TakenDown') {
      const player = { username: name, raw_id: '069a79f444e94726a5befca90e38aaf5' };
      return Response.json({ success: true, code: 'player.found', data: { player } });
    }
    return Response.json({ success: false, code: 'minecraft.invalid_username', data: {} }, { status: 400 });
  }
  return new Response('unexpected request', { status: 500 });
}

export default defineConfig(async () => ({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: './wrangler.jsonc' },
      miniflare: {
        bindings: {
          TEST_MIGRATIONS: await readD1Migrations('./migrations'),
          BASE_URL: 'https://api.example.test',
          TEXTURES_SIGNING_KEY: generateKeyPairSync('rsa', { modulusLength: 2048 })
            .privateKey.export({ type: 'pkcs8', format: 'der' })
            .toString('base64'),
          GAME_TOKEN_SECRET: randomBytes(32).toString('hex'),
        },
        outboundService: mirrors,
        workers: [
          {
            // BX ID, reduced to what skins asks of it: `Bearer <userId>` is that user.
            name: 'id',
            modules: true,
            compatibilityDate: '2026-03-12',
            script: `
              import { WorkerEntrypoint } from 'cloudflare:workers';
              export class IdService extends WorkerEntrypoint {
                async userId({ authorization }) { return authorization?.startsWith('Bearer ') ? authorization.slice(7) : null; }
                async profilesChanged() {}
              }
              export default { fetch: () => new Response(null, { status: 404 }) };
            `,
          },
        ],
      },
    }),
  ],
  test: { setupFiles: ['./test/setup.ts'] },
}));
