import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  carrierWillPickUpOptionSchema,
  type CarrierWillPickUpOption,
} from "./carrier-will-pick-up-option.js";
import { deliveryExperienceSchema, type DeliveryExperience } from "./delivery-experience.js";
import { moneySchema, type Money } from "./money.js";

export type ShippingServiceOptions = {
  deliveryExperience?: DeliveryExperience;
  carrierWillPickUp?: boolean;
  carrierWillPickUpOption?: CarrierWillPickUpOption;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  declaredValue?: Money;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shippingServiceOptionsSchema: Schema<ShippingServiceOptions> = s.object<ShippingServiceOptions>(
  {
    deliveryExperience: s.optional(s.lazy(() => deliveryExperienceSchema)),
    carrierWillPickUp: s.optional(s.boolean()),
    carrierWillPickUpOption: s.optional(s.lazy(() => carrierWillPickUpOptionSchema)),
    declaredValue: s.optional(s.lazy(() => moneySchema)),
  },
  { additionalProperties: s.json() },
);
