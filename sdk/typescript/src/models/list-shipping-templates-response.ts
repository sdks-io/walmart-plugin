import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadShippingManagementInternalSchema,
  payloadShippingManagementSchema,
  type PayloadShippingManagement,
} from "./payload-shipping-management.js";

export type ListShippingTemplatesResponse = {
  /** Page of shipping templates and a continuation token. */
  payload?: PayloadShippingManagement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listShippingTemplatesResponseProperties: s.Shape<ListShippingTemplatesResponse> = {
  payload: s.optional(s.lazy(() => payloadShippingManagementInternalSchema)),
};

export const listShippingTemplatesResponseInternalSchema: Schema<ListShippingTemplatesResponse> =
  s.object<ListShippingTemplatesResponse>(listShippingTemplatesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listShippingTemplatesResponseSchema: Schema<ListShippingTemplatesResponse> = s.lazySchema(() =>
  s.object<ListShippingTemplatesResponse>(
    {
      ...listShippingTemplatesResponseProperties,
      payload: s.optional(s.lazy(() => payloadShippingManagementSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
