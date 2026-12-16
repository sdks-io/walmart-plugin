import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import { commonPalletInternalSchema, commonPalletSchema, type CommonPallet } from "./common-pallet.js";

/** The `listShipmentPallets` response. */
export type ListShipmentPalletsResponse = {
  /** The pallets in a shipment. */
  pallets: CommonPallet[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listShipmentPalletsResponseProperties: s.Shape<ListShipmentPalletsResponse> = {
  pallets: s.array(s.lazy(() => commonPalletInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listShipmentPalletsResponseInternalSchema: Schema<ListShipmentPalletsResponse> =
  s.object<ListShipmentPalletsResponse>(listShipmentPalletsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listShipmentPalletsResponseSchema: Schema<ListShipmentPalletsResponse> = s.lazySchema(() =>
  s.object<ListShipmentPalletsResponse>(
    {
      ...listShipmentPalletsResponseProperties,
      pallets: s.array(s.lazy(() => commonPalletSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
