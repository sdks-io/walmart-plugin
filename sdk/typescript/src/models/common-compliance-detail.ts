import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonTaxDetailsInternalSchema,
  commonTaxDetailsSchema,
  type CommonTaxDetails,
} from "./common-tax-details.js";

/** Contains item identifiers and related tax information. */
export type CommonComplianceDetail = {
  /** The merchant SKU, a merchant-supplied identifier for a specific SKU. */
  msku?: string;
  /** Information used to determine the tax compliance. */
  taxDetails?: CommonTaxDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonComplianceDetailProperties: s.Shape<CommonComplianceDetail> = {
  msku: s.optional(s.string()),
  taxDetails: s.optional(s.lazy(() => commonTaxDetailsInternalSchema)),
};

export const commonComplianceDetailInternalSchema: Schema<CommonComplianceDetail> =
  s.object<CommonComplianceDetail>(commonComplianceDetailProperties, { additionalProperties: s.json() });

export const commonComplianceDetailSchema: Schema<CommonComplianceDetail> = s.lazySchema(() =>
  s.object<CommonComplianceDetail>(
    {
      ...commonComplianceDetailProperties,
      msku: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      taxDetails: s.optional(s.lazy(() => commonTaxDetailsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
