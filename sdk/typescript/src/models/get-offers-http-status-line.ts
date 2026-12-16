import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** HTTP status information associated with the response. */
export type GetOffersHttpStatusLine = {
  /** HTTP status code returned for the response. */
  statusCode?: number;
  /** HTTP reason phrase returned for the response. */
  reasonPhrase?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getOffersHttpStatusLineProperties: s.Shape<GetOffersHttpStatusLine> = {
  statusCode: s.optional(s.int()),
  reasonPhrase: s.optional(s.string()),
};

export const getOffersHttpStatusLineInternalSchema: Schema<GetOffersHttpStatusLine> =
  s.object<GetOffersHttpStatusLine>(getOffersHttpStatusLineProperties, { additionalProperties: s.json() });

export const getOffersHttpStatusLineSchema: Schema<GetOffersHttpStatusLine> = s.lazySchema(() =>
  s.object<GetOffersHttpStatusLine>(
    {
      ...getOffersHttpStatusLineProperties,
      statusCode: s.optional(s.int().check(s.gte(100), s.lte(599))),
    },
    { additionalProperties: s.json() },
  ),
);
