import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliveryWindow = {
  start?: Date;
  end?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryWindowSchema: Schema<DeliveryWindow> = s.object<DeliveryWindow>(
  {
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
