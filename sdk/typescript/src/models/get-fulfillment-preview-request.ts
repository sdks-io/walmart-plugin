import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressFulfillmentOutboundWfsInternalSchema,
  addressFulfillmentOutboundWfsSchema,
  type AddressFulfillmentOutboundWfs,
} from "./address-fulfillment-outbound-wfs.js";
import {
  getFulfillmentPreviewItemInternalSchema,
  getFulfillmentPreviewItemSchema,
  type GetFulfillmentPreviewItem,
} from "./get-fulfillment-preview-item.js";
import { shippingSpeedCategorySchema, type ShippingSpeedCategory } from "./shipping-speed-category.js";

export type GetFulfillmentPreviewRequest = {
  marketplaceId?: string;
  address: AddressFulfillmentOutboundWfs;
  items: GetFulfillmentPreviewItem[];
  shippingSpeedCategories?: ShippingSpeedCategory[];
  /** @default false */
  includeCodFulfillmentPreview?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getFulfillmentPreviewRequestProperties: s.Shape<GetFulfillmentPreviewRequest> = {
  marketplaceId: s.optional(s.string()),
  address: addressFulfillmentOutboundWfsInternalSchema,
  items: s.array(s.lazy(() => getFulfillmentPreviewItemInternalSchema)),
  shippingSpeedCategories: s.optional(s.array(s.lazy(() => shippingSpeedCategorySchema))),
  includeCodFulfillmentPreview: s.defaulted(s.boolean(), false),
  _keysMap: {
    includeCodFulfillmentPreview: "includeCODFulfillmentPreview",
  },
};

export const getFulfillmentPreviewRequestInternalSchema: Schema<GetFulfillmentPreviewRequest> =
  s.object<GetFulfillmentPreviewRequest>(getFulfillmentPreviewRequestProperties, {
    additionalProperties: s.json(),
  });

export const getFulfillmentPreviewRequestSchema: Schema<GetFulfillmentPreviewRequest> = s.lazySchema(() =>
  s.object<GetFulfillmentPreviewRequest>(
    {
      ...getFulfillmentPreviewRequestProperties,
      address: addressFulfillmentOutboundWfsSchema,
      items: s.array(s.lazy(() => getFulfillmentPreviewItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
