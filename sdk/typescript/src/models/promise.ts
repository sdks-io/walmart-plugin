import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryWindowSchema, type DeliveryWindow } from "./delivery-window.js";
import { pickupWindowSchema, type PickupWindow } from "./pickup-window.js";

export type Promise = {
  deliveryWindow?: DeliveryWindow;
  pickupWindow?: PickupWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promiseSchema: Schema<Promise> = s.object<Promise>(
  {
    deliveryWindow: s.optional(s.lazy(() => deliveryWindowSchema)),
    pickupWindow: s.optional(s.lazy(() => pickupWindowSchema)),
  },
  { additionalProperties: s.json() },
);
