import { type Skin, type SkinModel, SkinModelSchema } from '@bx-team/types/schema/skins';

export const PATH = '/v1/skins';

export function key(userId: string, model: SkinModel, hash: string) {
  return `${userId}/${model}/${hash}.png`;
}

export function textureUrl(env: Env, userId: string, model: SkinModel, hash: string): string {
  return `${env.BASE_URL}${PATH}/textures/${key(userId, model, hash)}`;
}

export function skin(env: Env, userId: string, model: SkinModel, hash: string): Skin {
  return { model, hash, url: textureUrl(env, userId, model, hash) };
}

export async function stored(env: Env, userId: string): Promise<R2Object[]> {
  const objects: R2Object[] = [];
  let cursor: string | undefined;
  do {
    const listed = await env.TEXTURES.list({ prefix: `${userId}/`, cursor });
    objects.push(...listed.objects);
    cursor = listed.truncated ? listed.cursor : undefined;
  } while (cursor);
  return objects;
}

export async function library(env: Env, userId: string): Promise<Skin[]> {
  const seen = new Set<string>();
  return (await stored(env, userId))
    .sort((a, b) => b.uploaded.getTime() - a.uploaded.getTime())
    .flatMap(object => {
      const [, model, file] = object.key.split('/');
      const hash = file?.replace(/\.png$/, '');
      const parsed = SkinModelSchema.safeParse(model);
      if (!hash || !parsed.success || seen.has(hash)) return [];
      seen.add(hash);
      return [skin(env, userId, parsed.data, hash)];
    });
}
