import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonMskuPrepDetailInternalSchema,
  commonMskuPrepDetailSchema,
  type CommonMskuPrepDetail,
} from "./common-msku-prep-detail.js";

/** The `listPrepDetails` response. */
export type ListPrepDetailsResponse = {
  /** A list of MSKUs and related prep details. */
  mskuPrepDetails: CommonMskuPrepDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPrepDetailsResponseProperties: s.Shape<ListPrepDetailsResponse> = {
  mskuPrepDetails: s.array(s.lazy(() => commonMskuPrepDetailInternalSchema)),
};

export const listPrepDetailsResponseInternalSchema: Schema<ListPrepDetailsResponse> =
  s.object<ListPrepDetailsResponse>(listPrepDetailsResponseProperties, { additionalProperties: s.json() });

export const listPrepDetailsResponseSchema: Schema<ListPrepDetailsResponse> = s.lazySchema(() =>
  s.object<ListPrepDetailsResponse>(
    {
      ...listPrepDetailsResponseProperties,
      mskuPrepDetails: s.array(s.lazy(() => commonMskuPrepDetailSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
