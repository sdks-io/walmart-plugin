import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Points associated with a listing offer. */
export type Points = {
  /** Number of points associated with the listing offer. */
  pointsNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointsSchema: Schema<Points> = s.object<Points>(
  {
    pointsNumber: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
