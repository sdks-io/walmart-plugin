import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payloadShippingSchema, type PayloadShipping } from "./payload-shipping.js";

export type GetRatesResponse = {
  payload?: PayloadShipping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRatesResponseSchema: Schema<GetRatesResponse> = s.object<GetRatesResponse>(
  {
    payload: s.optional(s.lazy(() => payloadShippingSchema)),
  },
  { additionalProperties: s.json() },
);
