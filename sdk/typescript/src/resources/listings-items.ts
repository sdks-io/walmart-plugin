import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import {
  identifierTypeListingsItemsSchema,
  type IdentifierTypeListingsItems,
} from "../models/identifier-type-listings-items.js";
import {
  includedDatumListingsItemsSchema,
  type IncludedDatumListingsItems,
} from "../models/included-datum-listings-items.js";
import {
  includedDatumSearchListingsItemsSchema,
  type IncludedDatumSearchListingsItems,
} from "../models/included-datum-search-listings-items.js";
import { itemListingsItemsInternalSchema, type ItemListingsItems } from "../models/item-listings-items.js";
import {
  itemSearchResultsListingsItemsInternalSchema,
  type ItemSearchResultsListingsItems,
} from "../models/item-search-results-listings-items.js";
import {
  listingsItemPatchRequestSchema,
  type ListingsItemPatchRequest,
} from "../models/listings-item-patch-request.js";
import {
  listingsItemPutRequestSchema,
  type ListingsItemPutRequest,
} from "../models/listings-item-put-request.js";
import {
  listingsItemSubmissionResponseSchema,
  type ListingsItemSubmissionResponse,
} from "../models/listings-item-submission-response.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import type { Servers } from "../servers.js";

export class ListingsItems {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a listings item
   *
   * @remarks
   * Submits a request to delete a seller's listing, identified by the seller ID and seller SKU, for
   * the specified marketplaces.
   *
   * @returns Successfully submitted
   *
   * @throws {@link ListingsItems.DeleteListingsItemError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteListingsItem(
    request: ListingsItems.DeleteListingsItemRequest,
    options?: RequestOptions,
  ): ApiPromise<ListingsItemSubmissionResponse, ListingsItems.DeleteListingsItemError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "seller-id", value: request.sellerId, schema: s.string() },
          { name: "sku", value: request.sku, schema: s.string() },
        ],
        query: [
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          { name: "issueLocale", value: request.issueLocale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listingsItemSubmissionResponseSchema },
        errorFactory: ListingsItems.DeleteListingsItemError,
      },
      options,
    );
  }

  /**
   * Get a listings item for a seller
   *
   * @remarks
   * Retrieves details about a seller's listings item, identified by the seller ID and seller SKU,
   * for the specified marketplaces.
   *
   * @returns Success
   *
   * @throws {@link ListingsItems.GetListingsItemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListingsItem(
    request: ListingsItems.GetListingsItemRequest,
    options?: RequestOptions,
  ): ApiPromise<ItemListingsItems, ListingsItems.GetListingsItemError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "seller-id", value: request.sellerId, schema: s.string() },
          { name: "sku", value: request.sku, schema: s.string() },
        ],
        query: [
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          { name: "issueLocale", value: request.issueLocale, schema: s.defaulted(s.string(), "en_US") },
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.array(s.lazy(() => includedDatumListingsItemsSchema))),
            style: "csv",
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: itemListingsItemsInternalSchema },
        errorFactory: ListingsItems.GetListingsItemError,
      },
      options,
    );
  }

  /**
   * Partially update a listings item
   *
   * @remarks
   * Submits a request to partially update an existing seller's listing, identified by the seller ID
   * and seller SKU, for the specified marketplaces.
   *
   * @returns Successfully submitted
   *
   * @throws {@link ListingsItems.PatchListingsItemError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchListingsItem(
    request: ListingsItems.PatchListingsItemRequest,
    options?: RequestOptions,
  ): ApiPromise<ListingsItemSubmissionResponse, ListingsItems.PatchListingsItemError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "seller-id", value: request.sellerId, schema: s.string() },
          { name: "sku", value: request.sku, schema: s.string() },
        ],
        query: [
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          { name: "issueLocale", value: request.issueLocale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: listingsItemPatchRequestSchema },
      },
      {
        success: { kind: "json", schema: listingsItemSubmissionResponseSchema },
        errorFactory: ListingsItems.PatchListingsItemError,
      },
      options,
    );
  }

  /**
   * Create or fully update a listings item
   *
   * @remarks
   * Submits a request to create or fully update the listing identified by the seller ID and seller
   * SKU for the specified marketplaces.
   *
   * @returns Successfully submitted
   *
   * @throws {@link ListingsItems.PutListingsItemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putListingsItem(
    request: ListingsItems.PutListingsItemRequest,
    options?: RequestOptions,
  ): ApiPromise<ListingsItemSubmissionResponse, ListingsItems.PutListingsItemError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
        auth: this.#auth.sellerAuth,
        pathParams: [
          { name: "seller-id", value: request.sellerId, schema: s.string() },
          { name: "sku", value: request.sku, schema: s.string() },
        ],
        query: [
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          { name: "issueLocale", value: request.issueLocale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: listingsItemPutRequestSchema },
      },
      {
        success: { kind: "json", schema: listingsItemSubmissionResponseSchema },
        errorFactory: ListingsItems.PutListingsItemError,
      },
      options,
    );
  }

  /**
   * Search listings items
   *
   * @remarks
   * Retrieves a paginated list of a seller's listings items for the specified marketplaces.
   * Supports filtering and sorting to narrow and organize search results.
   *
   * @returns Success
   *
   * @throws {@link ListingsItems.SearchListingsItemsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchListingsItems(
    request: ListingsItems.SearchListingsItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<ItemSearchResultsListingsItems, ListingsItems.SearchListingsItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/items/listings/{seller-id}"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "seller-id", value: request.sellerId, schema: s.string() }],
        query: [
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.array(s.lazy(() => includedDatumSearchListingsItemsSchema))),
            style: "csv",
          },
          {
            name: "identifierType",
            value: request.identifierType,
            schema: s.optional(s.lazy(() => identifierTypeListingsItemsSchema)),
          },
          { name: "identifierValue", value: request.identifierValue, schema: s.optional(s.string()) },
          {
            name: "lifecycleStatus",
            value: request.lifecycleStatus,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "publishedStatus",
            value: request.publishedStatus,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "unpublishedReasons",
            value: request.unpublishedReasons,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "inventoryStatus",
            value: request.inventoryStatus,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "fulfillmentType",
            value: request.fulfillmentType,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          { name: "minCustomerRating", value: request.minCustomerRating, schema: s.optional(s.float64()) },
          { name: "maxCustomerRating", value: request.maxCustomerRating, schema: s.optional(s.float64()) },
          { name: "minPrice", value: request.minPrice, schema: s.optional(s.float64()) },
          { name: "maxPrice", value: request.maxPrice, schema: s.optional(s.float64()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          {
            name: "sortOrder",
            value: request.sortOrder,
            schema: s.defaulted(sortOrderSchema, SortOrder.Asc),
          },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "pageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: itemSearchResultsListingsItemsInternalSchema },
        errorFactory: ListingsItems.SearchListingsItemsError,
      },
      options,
    );
  }
}

export namespace ListingsItems {
  export type DeleteListingsItemRequest = {
    /** Unique identifier of the seller. */
    sellerId: string;
    /** Seller SKU that identifies the listing. */
    sku: string;
    marketplaceIds: string[];
    /** Locale used for issue messages. Defaults to `en_US`. @default "en_US" */
    issueLocale?: string;
  };

  export class DeleteListingsItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteListingsItemError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetListingsItemRequest = {
    /** Unique identifier of the seller. */
    sellerId: string;
    /** Seller SKU that identifies the listing. */
    sku: string;
    marketplaceIds: string[];
    /** Locale used for issue messages. Defaults to `en_US`. @default "en_US" */
    issueLocale?: string;
    /** Listing details to include in the response. */
    includedData?: IncludedDatumListingsItems[];
  };

  export class GetListingsItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListingsItemError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type PatchListingsItemRequest = {
    /** Unique identifier of the seller. */
    sellerId: string;
    /** Seller SKU that identifies the listing. */
    sku: string;
    marketplaceIds: string[];
    /** Locale used for issue messages. Defaults to `en_US`. @default "en_US" */
    issueLocale?: string;
    /** Information required to partially update a listing. */
    body: ListingsItemPatchRequest;
  };

  export class PatchListingsItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchListingsItemError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type PutListingsItemRequest = {
    /** Unique identifier of the seller. */
    sellerId: string;
    /** Seller SKU that identifies the listing. */
    sku: string;
    marketplaceIds: string[];
    /** Locale used for issue messages. Defaults to `en_US`. @default "en_US" */
    issueLocale?: string;
    body: ListingsItemPutRequest;
  };

  export class PutListingsItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutListingsItemError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type SearchListingsItemsRequest = {
    /** Unique identifier of the seller. */
    sellerId: string;
    marketplaceIds: string[];
    /**
     * Listing details to include in the response, such as summaries, attributes, issues, and
     * offers.
     */
    includedData?: IncludedDatumSearchListingsItems[];
    /**
     * Listing field to search by, such as product name, seller SKU, GTIN, or Walmart item ID.
     * Specify the value to search for in `identifierValue`.
     */
    identifierType?: IdentifierTypeListingsItems;
    /**
     * Value to search for in the field selected by `identifierType`. For example, if
     * `identifierType` is `sku`, enter the seller SKU you want to find. This parameter is ignored
     * if `identifierType` is omitted.
     */
    identifierValue?: string;
    /**
     * Filter listings by their stage in the listing lifecycle. You can specify multiple statuses;
     * the response includes listings that match at least one of them.
     */
    lifecycleStatus?: string[];
    /**
     * Filter listings by publication status. You can specify multiple statuses; the response
     * includes listings that match at least one of them.
     */
    publishedStatus?: string[];
    /**
     * Filter listings by the reason they are unpublished. You can specify multiple reasons; the
     * response includes listings that match at least one of them.
     */
    unpublishedReasons?: string[];
    /**
     * Filter listings by inventory status. If you provide multiple statuses, a listing is returned
     * if it matches at least one status.
     */
    inventoryStatus?: string[];
    /**
     * Filter listings by fulfillment type. If you provide multiple types, a listing is returned if
     * it matches at least one type.
     */
    fulfillmentType?: string[];
    /**
     * Minimum customer rating for listings in the results. Listings with this rating or higher are
     * included.
     */
    minCustomerRating?: number;
    /**
     * Maximum customer rating for listings in the results. Listings with this rating or lower are
     * included.
     */
    maxCustomerRating?: number;
    /**
     * Minimum price for listings in the results. Listings with this price or higher are included.
     */
    minPrice?: number;
    /**
     * Maximum price for listings in the results. Listings with this price or lower are included.
     */
    maxPrice?: number;
    /**
     * Field used to sort the results. For example, use `customerRating` to sort listings by
     * customer rating.
     */
    sortBy?: SortBy;
    /**
     * Order in which to sort the results. Use `ASC` for ascending or `DESC` for descending. This
     * parameter is ignored if `sortBy` is omitted.
     *
     * @default SortOrder.Asc
     */
    sortOrder?: SortOrder;
    /** Maximum number of listings to return per page. @default 10 */
    pageSize?: number;
    /**
     * Token used to retrieve the next page of results. Pass the `nextToken` returned in the
     * previous response.
     */
    pageToken?: string;
  };

  export const searchListingsItemsRequestSchema: Schema<SearchListingsItemsRequest> = s.lazySchema(() =>
    s.object<SearchListingsItemsRequest>({
      sellerId: s.string(),
      marketplaceIds: s.array(s.string()),
      includedData: s.optional(s.array(s.lazy(() => includedDatumSearchListingsItemsSchema))),
      identifierType: s.optional(s.lazy(() => identifierTypeListingsItemsSchema)),
      identifierValue: s.optional(s.string()),
      lifecycleStatus: s.optional(s.array(s.string())),
      publishedStatus: s.optional(s.array(s.string())),
      unpublishedReasons: s.optional(s.array(s.string())),
      inventoryStatus: s.optional(s.array(s.string())),
      fulfillmentType: s.optional(s.array(s.string())),
      minCustomerRating: s.optional(s.float64()),
      maxCustomerRating: s.optional(s.float64()),
      minPrice: s.optional(s.float64()),
      maxPrice: s.optional(s.float64()),
      sortBy: s.optional(s.lazy(() => sortBySchema)),
      sortOrder: s.defaulted(sortOrderSchema, SortOrder.Asc),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 10),
      pageToken: s.optional(s.string()),
    }),
  );

  export class SearchListingsItemsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchListingsItemsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
