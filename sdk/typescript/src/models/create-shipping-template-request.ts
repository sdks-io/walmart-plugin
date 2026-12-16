import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shippingMethodRequestInternalSchema,
  shippingMethodRequestSchema,
  type ShippingMethodRequest,
} from "./shipping-method-request.js";

export type CreateShippingTemplateRequest = {
  /** Name of the shipping template. */
  name: string;
  /**
   * Type of shipping template. Known values today: DEFAULT, CUSTOM, DELIVERR, PROMISE_OPTIMIZATION,
   * SHIPBOB. Sellers cannot create a DEFAULT template (create returns 400): DEFAULT templates are
   * system-created when the first fulfillment center of a country is created. Sellers can modify an
   * existing DEFAULT template through the update operation.
   */
  type: string;
  /**
   * Rate model used to calculate shipping charges. Known values today: PER_SHIPMENT_PRICING,
   * TIERED_PRICING.
   */
  rateModelType: string;
  /** Status of the shipping template. Known values today: ACTIVE, INACTIVE. */
  status: string;
  /**
   * Shipping type of the template. Known values today: INTERNATIONAL, or an empty string for a
   * domestic template.
   */
  shippingType?: string;
  /** Ship methods offered by this template. */
  shippingMethods: ShippingMethodRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createShippingTemplateRequestProperties: s.Shape<CreateShippingTemplateRequest> = {
  name: s.string(),
  type: s.string(),
  rateModelType: s.string(),
  status: s.string(),
  shippingType: s.optional(s.string()),
  shippingMethods: s.array(s.lazy(() => shippingMethodRequestInternalSchema)),
};

export const createShippingTemplateRequestInternalSchema: Schema<CreateShippingTemplateRequest> =
  s.object<CreateShippingTemplateRequest>(createShippingTemplateRequestProperties, {
    additionalProperties: s.json(),
  });

export const createShippingTemplateRequestSchema: Schema<CreateShippingTemplateRequest> = s.lazySchema(() =>
  s.object<CreateShippingTemplateRequest>(
    {
      ...createShippingTemplateRequestProperties,
      shippingMethods: s.array(s.lazy(() => shippingMethodRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
