import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regulatedInfoInternalSchema, regulatedInfoSchema, type RegulatedInfo } from "./regulated-info.js";

/** Verification requirements for an order containing regulated items. */
export type GetOrderRegulatedInfoResponse = {
  /** Age and identity verification requirements associated with an order. */
  payload?: RegulatedInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getOrderRegulatedInfoResponseProperties: s.Shape<GetOrderRegulatedInfoResponse> = {
  payload: s.optional(s.lazy(() => regulatedInfoInternalSchema)),
};

export const getOrderRegulatedInfoResponseInternalSchema: Schema<GetOrderRegulatedInfoResponse> =
  s.object<GetOrderRegulatedInfoResponse>(getOrderRegulatedInfoResponseProperties, {
    additionalProperties: s.json(),
  });

export const getOrderRegulatedInfoResponseSchema: Schema<GetOrderRegulatedInfoResponse> = s.lazySchema(() =>
  s.object<GetOrderRegulatedInfoResponse>(
    {
      ...getOrderRegulatedInfoResponseProperties,
      payload: s.optional(s.lazy(() => regulatedInfoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
