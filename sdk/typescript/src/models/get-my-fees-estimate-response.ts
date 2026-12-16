import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorListInternalSchema, errorListSchema, type ErrorList } from "./error-list.js";
import {
  getMyFeesEstimateResultSchema,
  type GetMyFeesEstimateResult,
} from "./get-my-fees-estimate-result.js";

/** Fee estimate result and any errors returned for a single-item request. */
export type GetMyFeesEstimateResponse = {
  /** Fee estimate result returned for a single-item request. */
  payload?: GetMyFeesEstimateResult;
  /**
   * RFC 9457 problem details object returned by a failed request. Carries the RFC 9457 standard
   * members plus an `errors` extension member listing each individual error. Clients must ignore
   * members they don't recognise (RFC 9457 section 3.2).
   */
  errors?: ErrorList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getMyFeesEstimateResponseProperties: s.Shape<GetMyFeesEstimateResponse> = {
  payload: s.optional(s.lazy(() => getMyFeesEstimateResultSchema)),
  errors: s.optional(s.lazy(() => errorListInternalSchema)),
};

export const getMyFeesEstimateResponseInternalSchema: Schema<GetMyFeesEstimateResponse> =
  s.object<GetMyFeesEstimateResponse>(getMyFeesEstimateResponseProperties, {
    additionalProperties: s.json(),
  });

export const getMyFeesEstimateResponseSchema: Schema<GetMyFeesEstimateResponse> = s.lazySchema(() =>
  s.object<GetMyFeesEstimateResponse>(
    {
      ...getMyFeesEstimateResponseProperties,
      errors: s.optional(s.lazy(() => errorListSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
