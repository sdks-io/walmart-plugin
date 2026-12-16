import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkInternalSchema, linkSchema, type Link } from "./link.js";
import { reasonCodeSchema, type ReasonCode } from "./reason-code.js";

export type Reason = {
  /** Localized human-readable message explaining the restriction */
  message: string;
  reasonCode: ReasonCode;
  links?: Link[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reasonProperties: s.Shape<Reason> = {
  message: s.string(),
  reasonCode: reasonCodeSchema,
  links: s.optional(s.array(s.lazy(() => linkInternalSchema))),
};

export const reasonInternalSchema: Schema<Reason> = s.object<Reason>(reasonProperties, {
  additionalProperties: s.json(),
});

export const reasonSchema: Schema<Reason> = s.lazySchema(() =>
  s.object<Reason>(
    {
      ...reasonProperties,
      links: s.optional(s.array(s.lazy(() => linkSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
