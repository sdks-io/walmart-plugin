import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import { includedDatumSchema, type IncludedDatum } from "../models/included-datum.js";
import { itemSearchResultsInternalSchema, type ItemSearchResults } from "../models/item-search-results.js";
import { itemInternalSchema, type Item } from "../models/item.js";
import type { Servers } from "../servers.js";

export class Catalog {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get a catalog item
   *
   * @remarks
   * Retrieves information about an item in the Walmart Marketplace catalog using its Walmart Item
   * ID. Returns available product information for the specified marketplace. Use `includedData` to
   * select specific data sections, such as attributes, identifiers, images, and product types.
   *
   * @returns Success
   *
   * @throws {@link Catalog.GetCatalogItemError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCatalogItem(
    request: Catalog.GetCatalogItemRequest,
    options?: RequestOptions,
  ): ApiPromise<Item, Catalog.GetCatalogItemError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/catalog/items/{gtin}"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "gtin", value: request.gtin, schema: s.string() }],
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
            schema: s.optional(s.array(s.lazy(() => includedDatumSchema))),
            style: "csv",
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: itemInternalSchema },
        errorFactory: Catalog.GetCatalogItemError,
      },
      options,
    );
  }

  /**
   * Search catalog items
   *
   * @remarks
   * Searches the Walmart Marketplace catalog using keywords or item identifiers, including Walmart
   * Item IDs, Global Trade Item Numbers (GTINs), Universal Product Codes (UPCs), and seller SKUs.
   * Returns matching catalog items and requested product information for the specified marketplace.
   *
   * @returns Success
   *
   * @throws {@link Catalog.SearchCatalogItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchCatalogItems(
    request: Catalog.SearchCatalogItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<ItemSearchResults, Catalog.SearchCatalogItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/catalog/items"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          { name: "keywords", value: request.keywords, schema: s.optional(s.string()) },
          { name: "walmartItemIds", value: request.walmartItemIds, schema: s.optional(s.string()) },
          { name: "sellerSku", value: request.sellerSku, schema: s.optional(s.string()) },
          { name: "gtin", value: request.gtin, schema: s.optional(s.string()) },
          { name: "upc", value: request.upc, schema: s.optional(s.string()) },
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.array(s.lazy(() => includedDatumSchema))),
            style: "csv",
          },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "pageToken", value: request.pageToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: itemSearchResultsInternalSchema },
        errorFactory: Catalog.SearchCatalogItemsError,
      },
      options,
    );
  }
}

export namespace Catalog {
  export type GetCatalogItemRequest = {
    /** Specifies the 14-digit GTIN to retrieve. */
    gtin: string;
    /**
     * Walmart Marketplace identifiers that scope the request. Use `WALMART_US` for the US
     * marketplace.
     */
    marketplaceIds: string[];
    /** Product information sections to include in the response. */
    includedData?: IncludedDatum[];
  };

  export const getCatalogItemRequestSchema: Schema<GetCatalogItemRequest> = s.lazySchema(() =>
    s.object<GetCatalogItemRequest>({
      gtin: s.string().check(s.pattern("^\\d{14}$")),
      marketplaceIds: s.array(s.string()).check(s.maxLength(1)),
      includedData: s.optional(s.array(s.lazy(() => includedDatumSchema))),
    }),
  );

  export class GetCatalogItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCatalogItemError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type SearchCatalogItemsRequest = {
    /**
     * Walmart Marketplace identifiers that scope the request. Use `WALMART_US` for the US
     * marketplace.
     */
    marketplaceIds: string[];
    /** Keywords used to search for matching catalog items. */
    keywords?: string;
    /** Comma-separated Walmart Item IDs to search for, with a maximum of 20 IDs. */
    walmartItemIds?: string;
    /** Seller-defined stock keeping unit (SKU) used to search for catalog items. */
    sellerSku?: string;
    /** Global Trade Item Number (GTIN) used to search for catalog items. Must contain 14 digits. */
    gtin?: string;
    /** Universal Product Code (UPC) used to search for catalog items. Must contain 12 digits. */
    upc?: string;
    /** Product information sections to include in the response. */
    includedData?: IncludedDatum[];
    /** Maximum number of results requested per page (1–20). Defaults to 10. @default 10 */
    pageSize?: number;
    /** Token for requesting another page, when cursor-based pagination is supported. */
    pageToken?: string;
  };

  export const searchCatalogItemsRequestSchema: Schema<SearchCatalogItemsRequest> = s.lazySchema(() =>
    s.object<SearchCatalogItemsRequest>({
      marketplaceIds: s.array(s.string()).check(s.maxLength(1)),
      keywords: s.optional(s.string().check(s.maxLength(500))),
      walmartItemIds: s.optional(s.string()),
      sellerSku: s.optional(s.string().check(s.maxLength(50))),
      gtin: s.optional(s.string().check(s.pattern("^\\d{14}$"))),
      upc: s.optional(s.string().check(s.pattern("^\\d{12}$"))),
      includedData: s.optional(s.array(s.lazy(() => includedDatumSchema))),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 10),
      pageToken: s.optional(s.string()),
    }),
  );

  export class SearchCatalogItemsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchCatalogItemsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
