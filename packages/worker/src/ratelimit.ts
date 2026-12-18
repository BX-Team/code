import type { Context, Env, MiddlewareHandler } from 'hono';
import { tooManyRequests } from './error';

/** The part of a Workers `RateLimit` binding used here; this package has no Workers types of its own. */
interface RateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export function limited<E extends Env>(
  pick: (env: E['Bindings']) => RateLimiter,
  key: (c: Context<E>) => string,
): MiddlewareHandler<E> {
  return async (c, next) => {
    const { success } = await pick(c.env).limit({ key: key(c) });
    if (!success) throw tooManyRequests('Too many requests; wait a minute and try again');
    await next();
  };
}

export function clientNetwork(c: Context): string {
  const ip = c.req.header('cf-connecting-ip');
  return ip ? network(ip) : 'local';
}

/** An IPv6 address cut to its /64, since one subscriber holds all of it; an IPv4 one as it is. */
function network(ip: string): string {
  if (!ip.includes(':')) return ip;
  const [head = '', tail = ''] = ip.split('::');
  const start = head.split(':').filter(Boolean);
  const end = tail.split(':').filter(Boolean);
  const zeros = Array<string>(Math.max(0, 8 - start.length - end.length)).fill('0');
  return [...start, ...zeros, ...end].slice(0, 4).join(':');
}
