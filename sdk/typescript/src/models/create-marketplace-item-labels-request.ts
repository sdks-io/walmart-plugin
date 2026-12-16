import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonItemLabelPageTypeSchema,
  type CommonItemLabelPageType,
} from "./common-item-label-page-type.js";
import { commonLabelPrintTypeSchema, type CommonLabelPrintType } from "./common-label-print-type.js";
import {
  commonMskuQuantityInternalSchema,
  commonMskuQuantitySchema,
  type CommonMskuQuantity,
} from "./common-msku-quantity.js";
import { LocaleCode, localeCodeSchema } from "./locale-code.js";

/** The `createMarketplaceItemLabels` request. */
export type CreateMarketplaceItemLabelsRequest = {
  /**
   * The height of the item label, in millimeters. Optional — Walmart uses pre-configured label
   * templates, so a custom height is accepted for cross-marketplace spec parity but ignored during
   * label generation.
   */
  height?: number;
  /** Indicates the type of print type for a given label. */
  labelType: CommonLabelPrintType;
  /**
   * The locale code constructed from an ISO 639 language code and an ISO 3166-1 alpha-2 country
   * code separated by an underscore. Optional; defaults to `en_US`.
   *
   * @default LocaleCode.EnUs
   */
  localeCode?: LocaleCode;
  /**
   * The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace
   * IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids).
   */
  marketplaceId: string;
  /** Represents the quantity of an MSKU to print item labels for. */
  mskuQuantities: CommonMskuQuantity[];
  /** The page type to use to print the labels. */
  pageType?: CommonItemLabelPageType;
  /**
   * The width of the item label, in millimeters. Optional — Walmart uses pre-configured label
   * templates, so a custom width is accepted for cross-marketplace spec parity but ignored during
   * label generation.
   */
  width?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createMarketplaceItemLabelsRequestProperties: s.Shape<CreateMarketplaceItemLabelsRequest> = {
  height: s.optional(s.float64()),
  labelType: commonLabelPrintTypeSchema,
  localeCode: s.defaulted(localeCodeSchema, LocaleCode.EnUs),
  marketplaceId: s.string(),
  mskuQuantities: s.array(s.lazy(() => commonMskuQuantityInternalSchema)),
  pageType: s.optional(s.lazy(() => commonItemLabelPageTypeSchema)),
  width: s.optional(s.float64()),
};

export const createMarketplaceItemLabelsRequestInternalSchema: Schema<CreateMarketplaceItemLabelsRequest> =
  s.object<CreateMarketplaceItemLabelsRequest>(createMarketplaceItemLabelsRequestProperties, {
    additionalProperties: s.json(),
  });

export const createMarketplaceItemLabelsRequestSchema: Schema<CreateMarketplaceItemLabelsRequest> =
  s.lazySchema(() =>
    s.object<CreateMarketplaceItemLabelsRequest>(
      {
        ...createMarketplaceItemLabelsRequestProperties,
        height: s.optional(s.float64().check(s.gte(25), s.lte(100))),
        marketplaceId: s.string().check(s.minLength(1), s.maxLength(20)),
        mskuQuantities: s
          .array(s.lazy(() => commonMskuQuantitySchema))
          .check(s.minLength(1), s.maxLength(100)),
        width: s.optional(s.float64().check(s.gte(25), s.lte(100))),
      },
      { additionalProperties: s.json() },
    ),
  );
