import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadGetFulfillmentOrderShipmentsResponseSchema,
  type PayloadGetFulfillmentOrderShipmentsResponse,
} from "./payload-get-fulfillment-order-shipments-response.js";

export type GetFulfillmentOrderShipmentsResponse = {
  payload?: PayloadGetFulfillmentOrderShipmentsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFulfillmentOrderShipmentsResponseSchema: Schema<GetFulfillmentOrderShipmentsResponse> =
  s.object<GetFulfillmentOrderShipmentsResponse>(
    {
      payload: s.optional(s.lazy(() => payloadGetFulfillmentOrderShipmentsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
