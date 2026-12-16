import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Link = {
  /** URI to resolve the restriction (e.g. approval request URL) */
  resource: string;
  /** @default "GET" */
  verb?: "GET";
  title?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkProperties: s.Shape<Link> = {
  resource: s.string(),
  verb: s.defaulted(s.literal("GET"), "GET"),
  title: s.optional(s.string()),
  type: s.optional(s.string()),
};

export const linkInternalSchema: Schema<Link> = s.object<Link>(linkProperties, {
  additionalProperties: s.json(),
});

export const linkSchema: Schema<Link> = s.lazySchema(() =>
  s.object<Link>(
    {
      ...linkProperties,
      resource: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
