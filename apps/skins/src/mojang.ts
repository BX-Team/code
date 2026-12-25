import { PlayerDbResponseSchema, SessionProfileSchema } from '@bx-team/types/schema/mojang';
import { unavailable } from '@bx-team/worker/error';

const TIMEOUT_MS = 5000;

/** Whether a Microsoft account has this name; no answer is an error, so the claim waits. */
export async function mojangHas(name: string): Promise<boolean> {
  // Mojang 403s Workers, so its mirrors answer for it.
  const found = (await crafthead(name)) ?? (await playerDb(name));
  if (found === null)
    throw unavailable('Cannot check the name with Mojang right now; try again later', 'MOJANG_UNAVAILABLE');
  return found;
}

async function crafthead(name: string): Promise<boolean | null> {
  try {
    const response = await ask(`https://crafthead.net/profile/${encodeURIComponent(name)}`);
    if (response.status === 404) return false;
    return response.ok && SessionProfileSchema.safeParse(await response.json()).success ? true : null;
  } catch {
    return null;
  }
}

async function playerDb(name: string): Promise<boolean | null> {
  try {
    const response = await ask(`https://playerdb.co/api/player/minecraft/${encodeURIComponent(name)}`);
    const { success, code, data } = PlayerDbResponseSchema.parse(await response.json());
    if (success && data.player) return true;
    return code === 'minecraft.invalid_username' ? false : null;
  } catch {
    return null;
  }
}

function ask(url: string) {
  return fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
}
