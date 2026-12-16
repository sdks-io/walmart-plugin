import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buyerInfoInternalSchema, buyerInfoSchema, type BuyerInfo } from "./buyer-info.js";

/** Response containing the requested order's buyer information. */
export type GetOrderBuyerInfoResponse = {
  /** Buyer name, email address, and anonymized phone number. */
  payload?: BuyerInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getOrderBuyerInfoResponseProperties: s.Shape<GetOrderBuyerInfoResponse> = {
  payload: s.optional(s.lazy(() => buyerInfoInternalSchema)),
};

export const getOrderBuyerInfoResponseInternalSchema: Schema<GetOrderBuyerInfoResponse> =
  s.object<GetOrderBuyerInfoResponse>(getOrderBuyerInfoResponseProperties, {
    additionalProperties: s.json(),
  });

export const getOrderBuyerInfoResponseSchema: Schema<GetOrderBuyerInfoResponse> = s.lazySchema(() =>
  s.object<GetOrderBuyerInfoResponse>(
    {
      ...getOrderBuyerInfoResponseProperties,
      payload: s.optional(s.lazy(() => buyerInfoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
