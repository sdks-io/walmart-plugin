import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fcDetailsSchema, type FcDetails } from "./fc-details.js";
import {
  shippingMethodInternalSchema,
  shippingMethodSchema,
  type ShippingMethod,
} from "./shipping-method.js";

export type ShippingTemplate = {
  /** Unique identifier of the shipping template. */
  shippingTemplateId?: string;
  /** Name of the shipping template. */
  name?: string;
  /**
   * Type of shipping template. Known values today: DEFAULT, CUSTOM, DELIVERR, PROMISE_OPTIMIZATION,
   * SHIPBOB.
   */
  type?: string;
  /**
   * Rate model used to calculate shipping charges. Known values today: PER_SHIPMENT_PRICING,
   * TIERED_PRICING.
   */
  rateModelType?: string;
  /** Status of the shipping template. Known values today: ACTIVE, INACTIVE. */
  status?: string;
  /**
   * Shipping type of the template. Known values today: INTERNATIONAL, or an empty string for a
   * domestic template.
   */
  shippingType?: string;
  /**
   * Country the template applies to (international templates). Response only. The fulfillment
   * center IDs that AFS also carries here are deliberately not exposed -- see the OPEN DISCUSSION
   * note above `ShippingTemplate`.
   */
  fcDetails?: FcDetails;
  shippingMethods?: ShippingMethod[];
  /** User that created the template. */
  createdBy?: string;
  /** User that last modified the template. */
  modifiedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shippingTemplateProperties: s.Shape<ShippingTemplate> = {
  shippingTemplateId: s.optional(s.string()),
  name: s.optional(s.string()),
  type: s.optional(s.string()),
  rateModelType: s.optional(s.string()),
  status: s.optional(s.string()),
  shippingType: s.optional(s.string()),
  fcDetails: s.optional(s.lazy(() => fcDetailsSchema)),
  shippingMethods: s.optional(s.array(s.lazy(() => shippingMethodInternalSchema))),
  createdBy: s.optional(s.string()),
  modifiedBy: s.optional(s.string()),
};

export const shippingTemplateInternalSchema: Schema<ShippingTemplate> = s.object<ShippingTemplate>(
  shippingTemplateProperties,
  { additionalProperties: s.json() },
);

export const shippingTemplateSchema: Schema<ShippingTemplate> = s.lazySchema(() =>
  s.object<ShippingTemplate>(
    {
      ...shippingTemplateProperties,
      shippingMethods: s.optional(s.array(s.lazy(() => shippingMethodSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
