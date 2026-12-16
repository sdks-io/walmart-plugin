import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonTaxDetailsInternalSchema,
  commonTaxDetailsSchema,
  type CommonTaxDetails,
} from "./common-tax-details.js";

/** The `updateItemComplianceDetails` request. */
export type UpdateItemComplianceDetailsRequest = {
  /** The merchant SKU, a merchant-supplied identifier for a specific SKU. */
  msku: string;
  /** Information used to determine the tax compliance. */
  taxDetails: CommonTaxDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateItemComplianceDetailsRequestProperties: s.Shape<UpdateItemComplianceDetailsRequest> = {
  msku: s.string(),
  taxDetails: commonTaxDetailsInternalSchema,
};

export const updateItemComplianceDetailsRequestInternalSchema: Schema<UpdateItemComplianceDetailsRequest> =
  s.object<UpdateItemComplianceDetailsRequest>(updateItemComplianceDetailsRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateItemComplianceDetailsRequestSchema: Schema<UpdateItemComplianceDetailsRequest> =
  s.lazySchema(() =>
    s.object<UpdateItemComplianceDetailsRequest>(
      {
        ...updateItemComplianceDetailsRequestProperties,
        msku: s.string().check(s.minLength(1), s.maxLength(255)),
        taxDetails: commonTaxDetailsSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
