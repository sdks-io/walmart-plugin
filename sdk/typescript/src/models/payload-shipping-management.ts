import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shippingTemplateInternalSchema,
  shippingTemplateSchema,
  type ShippingTemplate,
} from "./shipping-template.js";

/** Page of shipping templates and a continuation token. */
export type PayloadShippingManagement = {
  /** Token for retrieving the next page. Absent when there are no more pages. */
  nextToken?: string;
  /** Shipping templates returned for the current page. */
  items?: ShippingTemplate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payloadShippingManagementProperties: s.Shape<PayloadShippingManagement> = {
  nextToken: s.optional(s.string()),
  items: s.optional(s.array(s.lazy(() => shippingTemplateInternalSchema))),
};

export const payloadShippingManagementInternalSchema: Schema<PayloadShippingManagement> =
  s.object<PayloadShippingManagement>(payloadShippingManagementProperties, {
    additionalProperties: s.json(),
  });

export const payloadShippingManagementSchema: Schema<PayloadShippingManagement> = s.lazySchema(() =>
  s.object<PayloadShippingManagement>(
    {
      ...payloadShippingManagementProperties,
      items: s.optional(s.array(s.lazy(() => shippingTemplateSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
