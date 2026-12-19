import { z } from 'zod';

/** An app this BX ID has signed in to through the device flow, such as `riven`. */
export const ConnectedAppSchema = z.object({ clientId: z.string(), connectedAt: z.string() });

export const ConnectedAppsSchema = z.object({ apps: z.array(ConnectedAppSchema) });

export type ConnectedApp = z.infer<typeof ConnectedAppSchema>;

/** Where the account picture comes from; `initial` clears it. */
export const PictureChoiceSchema = z.object({ source: z.enum(['discord', 'github', 'initial']) });

export type PictureSource = z.infer<typeof PictureChoiceSchema>['source'];

/** What can happen to a BX ID; `detail` holds the names involved, per kind. */
export const ActivityKindSchema = z.enum([
  'created',
  'signed-in',
  'signed-out',
  'device-removed',
  'name',
  'username',
  'email',
  'picture',
  'linked',
  'unlinked',
  'skin',
  'nick-added',
  'nick-removed',
  'app',
  'app-removed',
]);

export const ActivityEventSchema = z.object({
  id: z.string(),
  kind: ActivityKindSchema,
  detail: z.record(z.string(), z.string().nullable()).nullable(),
  ipAddress: z.string().nullable(),
  /** The device the event is about: the one signed in or out, else the one that made the change. */
  userAgent: z.string().nullable(),
  /** Where Cloudflare placed the request; older events and local dev have none. */
  city: z.string().nullable().optional(),
  /** ISO 3166-1 alpha-2. */
  country: z.string().nullable().optional(),
  createdAt: z.string(),
});

export const ActivityPageSchema = z.object({ events: z.array(ActivityEventSchema), next: z.string().nullable() });

export type ActivityEvent = z.infer<typeof ActivityEventSchema>;
export type ActivityPage = z.infer<typeof ActivityPageSchema>;

/** A city and an ISO country code, as Cloudflare places a request; either may be unknown. */
export const PlaceSchema = z.object({ city: z.string().nullable(), country: z.string().nullable() });

/** Who asked for a device code, and where the person approving it is, for the approval page. */
export const DeviceOriginSchema = z.object({
  request: PlaceSchema.extend({
    ipAddress: z.string().nullable(),
    userAgent: z.string().nullable(),
    createdAt: z.string(),
  }).nullable(),
  here: PlaceSchema,
});

export type Place = z.infer<typeof PlaceSchema>;
export type DeviceOrigin = z.infer<typeof DeviceOriginSchema>;

/** A line the site shows above every page, set from a Flagship flag; `null` shows nothing. */
export const BannerSchema = z.object({ text: z.string().min(1).max(300), tone: z.enum(['info', 'warning']) });

/** What Riven shows under its title bar, set from a Flagship flag; below `minVersion` it asks to update. */
export const LauncherNoticeSchema = z
  .object({
    text: z.object({ en: z.string().min(1).max(300), ru: z.string().min(1).max(300).optional() }).optional(),
    tone: z.enum(['info', 'warning']).default('info'),
    url: z.url({ protocol: /^https$/ }).optional(),
    minVersion: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/)
      .optional(),
  })
  .refine(notice => notice.text || notice.minVersion);

export const NoticeSchema = z.object({
  banner: BannerSchema.nullable(),
  launcher: LauncherNoticeSchema.nullable().default(null),
});

export type Banner = z.infer<typeof BannerSchema>;
export type LauncherNotice = z.infer<typeof LauncherNoticeSchema>;
export type Notice = z.infer<typeof NoticeSchema>;
