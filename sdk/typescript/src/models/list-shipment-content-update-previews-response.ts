import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonContentUpdatePreviewInternalSchema,
  commonContentUpdatePreviewSchema,
  type CommonContentUpdatePreview,
} from "./common-content-update-preview.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listShipmentContentUpdatePreviews` response. */
export type ListShipmentContentUpdatePreviewsResponse = {
  /** A list of content update previews in a shipment. */
  contentUpdatePreviews: CommonContentUpdatePreview[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listShipmentContentUpdatePreviewsResponseProperties: s.Shape<ListShipmentContentUpdatePreviewsResponse> =
  {
    contentUpdatePreviews: s.array(s.lazy(() => commonContentUpdatePreviewInternalSchema)),
    pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
  };

export const listShipmentContentUpdatePreviewsResponseInternalSchema: Schema<ListShipmentContentUpdatePreviewsResponse> =
  s.object<ListShipmentContentUpdatePreviewsResponse>(listShipmentContentUpdatePreviewsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listShipmentContentUpdatePreviewsResponseSchema: Schema<ListShipmentContentUpdatePreviewsResponse> =
  s.lazySchema(() =>
    s.object<ListShipmentContentUpdatePreviewsResponse>(
      {
        ...listShipmentContentUpdatePreviewsResponseProperties,
        contentUpdatePreviews: s.array(s.lazy(() => commonContentUpdatePreviewSchema)),
        pagination: s.optional(s.lazy(() => commonPaginationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
