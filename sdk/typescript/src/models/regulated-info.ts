import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regulatedCategorySchema, type RegulatedCategory } from "./regulated-category.js";
import {
  requiredVerificationMethodSchema,
  type RequiredVerificationMethod,
} from "./required-verification-method.js";
import { valueAddedServiceSchema, type ValueAddedService } from "./value-added-service.js";

/** Age and identity verification requirements associated with an order. */
export type RegulatedInfo = {
  /**
   * Category of regulation associated with the order. `NOT_REGULATED` indicates that no regulated
   * category has been identified.
   */
  regulatedCategory: RegulatedCategory;
  /** Identification method required at delivery. `NONE` indicates no verification method. */
  requiredVerificationMethod: RequiredVerificationMethod;
  /**
   * Minimum buyer age, in years, required for the order. For example, 21 for alcohol. Zero
   * indicates no age requirement.
   */
  requiredAgeMinimum?: number;
  /** Indicates whether a signature is required at delivery. */
  signatureRequired?: boolean;
  /** Indicates whether the buyer’s date of birth must be collected or verified. */
  buyerDateOfBirthRequired?: boolean;
  /**
   * Value-added services associated with an order containing regulated items, such as
   * adult-signature delivery. Empty when no additional services apply.
   */
  valueAddedServices?: ValueAddedService[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const regulatedInfoProperties: s.Shape<RegulatedInfo> = {
  regulatedCategory: regulatedCategorySchema,
  requiredVerificationMethod: requiredVerificationMethodSchema,
  requiredAgeMinimum: s.optional(s.int()),
  signatureRequired: s.optional(s.boolean()),
  buyerDateOfBirthRequired: s.optional(s.boolean()),
  valueAddedServices: s.optional(s.array(s.lazy(() => valueAddedServiceSchema))),
};

export const regulatedInfoInternalSchema: Schema<RegulatedInfo> = s.object<RegulatedInfo>(
  regulatedInfoProperties,
  { additionalProperties: s.json() },
);

export const regulatedInfoSchema: Schema<RegulatedInfo> = s.lazySchema(() =>
  s.object<RegulatedInfo>(
    {
      ...regulatedInfoProperties,
      requiredAgeMinimum: s.optional(s.int().check(s.gte(0), s.lte(120))),
    },
    { additionalProperties: s.json() },
  ),
);
