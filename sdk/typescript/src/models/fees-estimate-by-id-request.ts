import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feesEstimateRequestSchema, type FeesEstimateRequest } from "./fees-estimate-request.js";
import { idTypeSchema, type IdType } from "./id-type.js";

/**
 * Item identifier, pricing information, and fulfillment information for one fee estimate in a batch
 * request.
 */
export type FeesEstimateByIdRequest = {
  /** Type of item identifier provided in `IdValue`. */
  idType: IdType;
  /** Item identifier corresponding to `IdType`. */
  idValue: string;
  /** Pricing and fulfillment information used to estimate fees for an item. */
  feesEstimateRequest: FeesEstimateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesEstimateByIdRequestSchema: Schema<FeesEstimateByIdRequest> =
  s.object<FeesEstimateByIdRequest>(
    {
      idType: idTypeSchema,
      idValue: s.string(),
      feesEstimateRequest: feesEstimateRequestSchema,
      _keysMap: {
        idType: "IdType",
        idValue: "IdValue",
        feesEstimateRequest: "FeesEstimateRequest",
      },
    },
    { additionalProperties: s.json() },
  );
