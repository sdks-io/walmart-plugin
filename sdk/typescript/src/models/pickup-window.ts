import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PickupWindow = {
  start?: Date;
  end?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pickupWindowSchema: Schema<PickupWindow> = s.object<PickupWindow>(
  {
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
