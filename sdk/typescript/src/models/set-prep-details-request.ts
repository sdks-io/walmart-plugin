import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonMskuPrepDetailInputInternalSchema,
  commonMskuPrepDetailInputSchema,
  type CommonMskuPrepDetailInput,
} from "./common-msku-prep-detail-input.js";

/** The `setPrepDetails` request. */
export type SetPrepDetailsRequest = {
  /**
   * The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace
   * IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids).
   */
  marketplaceId: string;
  /** A list of MSKUs and related prep details. */
  mskuPrepDetails: CommonMskuPrepDetailInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const setPrepDetailsRequestProperties: s.Shape<SetPrepDetailsRequest> = {
  marketplaceId: s.string(),
  mskuPrepDetails: s.array(s.lazy(() => commonMskuPrepDetailInputInternalSchema)),
};

export const setPrepDetailsRequestInternalSchema: Schema<SetPrepDetailsRequest> =
  s.object<SetPrepDetailsRequest>(setPrepDetailsRequestProperties, { additionalProperties: s.json() });

export const setPrepDetailsRequestSchema: Schema<SetPrepDetailsRequest> = s.lazySchema(() =>
  s.object<SetPrepDetailsRequest>(
    {
      ...setPrepDetailsRequestProperties,
      marketplaceId: s.string().check(s.minLength(1), s.maxLength(20)),
      mskuPrepDetails: s
        .array(s.lazy(() => commonMskuPrepDetailInputSchema))
        .check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
