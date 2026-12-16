import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** State and country from which the item ships. */
export type ShipsFromType = {
  /** State from which the item ships. */
  state?: string;
  /** Country from which the item ships. */
  country?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipsFromTypeSchema: Schema<ShipsFromType> = s.object<ShipsFromType>(
  {
    state: s.optional(s.string()),
    country: s.optional(s.string()),
    _keysMap: {
      state: "State",
      country: "Country",
    },
  },
  { additionalProperties: s.json() },
);
