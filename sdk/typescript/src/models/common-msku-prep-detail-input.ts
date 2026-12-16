import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonPrepCategorySchema, type CommonPrepCategory } from "./common-prep-category.js";
import { commonPrepTypeSchema, type CommonPrepType } from "./common-prep-type.js";

/** An MSKU and its related prep details (input). */
export type CommonMskuPrepDetailInput = {
  /** The merchant SKU, a merchant-supplied identifier for a specific SKU. */
  msku: string;
  /** The preparation category for shipping an item to Walmart's fulfillment network. */
  prepCategory: CommonPrepCategory;
  /** A list of preparation types associated with a preparation category. */
  prepTypes: CommonPrepType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonMskuPrepDetailInputProperties: s.Shape<CommonMskuPrepDetailInput> = {
  msku: s.string(),
  prepCategory: commonPrepCategorySchema,
  prepTypes: s.array(s.lazy(() => commonPrepTypeSchema)),
};

export const commonMskuPrepDetailInputInternalSchema: Schema<CommonMskuPrepDetailInput> =
  s.object<CommonMskuPrepDetailInput>(commonMskuPrepDetailInputProperties, {
    additionalProperties: s.json(),
  });

export const commonMskuPrepDetailInputSchema: Schema<CommonMskuPrepDetailInput> = s.lazySchema(() =>
  s.object<CommonMskuPrepDetailInput>(
    {
      ...commonMskuPrepDetailInputProperties,
      msku: s.string().check(s.minLength(1), s.maxLength(255)),
    },
    { additionalProperties: s.json() },
  ),
);
