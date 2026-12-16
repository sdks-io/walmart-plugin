import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  competitiveSummaryBatchRequestInternalSchema,
  type CompetitiveSummaryBatchRequest,
} from "../models/competitive-summary-batch-request.js";
import {
  competitiveSummaryBatchResponseInternalSchema,
  type CompetitiveSummaryBatchResponse,
} from "../models/competitive-summary-batch-response.js";
import {
  conditionTypeProductPricingSchema,
  type ConditionTypeProductPricing,
} from "../models/condition-type-product-pricing.js";
import { customerTypeSchema, type CustomerType } from "../models/customer-type.js";
import { errorCatalogItemsSchema, type ErrorCatalogItems } from "../models/error-catalog-items.js";
import {
  getBuyboxOfferExpectedPriceBatchRequestInternalSchema,
  type GetBuyboxOfferExpectedPriceBatchRequest,
} from "../models/get-buybox-offer-expected-price-batch-request.js";
import {
  getBuyboxOfferExpectedPriceBatchResponseInternalSchema,
  type GetBuyboxOfferExpectedPriceBatchResponse,
} from "../models/get-buybox-offer-expected-price-batch-response.js";
import {
  getItemOffersBatchRequestInternalSchema,
  type GetItemOffersBatchRequest,
} from "../models/get-item-offers-batch-request.js";
import {
  getItemOffersBatchResponseInternalSchema,
  type GetItemOffersBatchResponse,
} from "../models/get-item-offers-batch-response.js";
import {
  getListingOffersBatchRequestInternalSchema,
  type GetListingOffersBatchRequest,
} from "../models/get-listing-offers-batch-request.js";
import {
  getListingOffersBatchResponseInternalSchema,
  type GetListingOffersBatchResponse,
} from "../models/get-listing-offers-batch-response.js";
import { getOffersResponseInternalSchema, type GetOffersResponse } from "../models/get-offers-response.js";
import { getPricingResponseInternalSchema, type GetPricingResponse } from "../models/get-pricing-response.js";
import { ItemType, itemTypeSchema } from "../models/item-type.js";
import { offerCustomerTypeSchema, type OfferCustomerType } from "../models/offer-customer-type.js";
import type { Servers } from "../servers.js";

/**
 * Retrieve seller pricing, offer, and competitive pricing information.
 */
export class ProductPricing {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get buybox offer expected prices
   *
   * @remarks
   * **Planned — not yet available in production.** Returns the Buybox Offer Expected Price (BOEP)
   * for a batch of seller SKUs.
   *
   * @returns Success
   *
   * @throws {@link ProductPricing.GetBuyboxOfferExpectedPriceBatchError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBuyboxOfferExpectedPriceBatch(
    request: ProductPricing.GetBuyboxOfferExpectedPriceBatchRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    GetBuyboxOfferExpectedPriceBatchResponse,
    ProductPricing.GetBuyboxOfferExpectedPriceBatchError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/pricing/product-batches/offer/buybox-offer-expected-price",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: getBuyboxOfferExpectedPriceBatchRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: getBuyboxOfferExpectedPriceBatchResponseInternalSchema },
        errorFactory: ProductPricing.GetBuyboxOfferExpectedPriceBatchError,
      },
      options,
    );
  }

  /**
   * Get competitive pricing
   *
   * @remarks
   * Returns competitive pricing information for seller offer listings identified by seller SKU or
   * Walmart Item ID.
   *
   * @returns Returns competitive pricing information for the requested seller items.
   *
   * @throws {@link ProductPricing.GetCompetitivePricingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompetitivePricing(
    request: ProductPricing.GetCompetitivePricingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPricingResponse, ProductPricing.GetCompetitivePricingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/pricing/products/competitive-price"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "ItemType", value: request.itemType, schema: s.defaulted(itemTypeSchema, ItemType.Sku) },
          { name: "Skus", value: request.skus, schema: s.optional(s.array(s.string())), style: "csv" },
          {
            name: "walmartItemIds",
            value: request.walmartItemIds,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "CustomerType",
            value: request.customerType,
            schema: s.optional(s.lazy(() => customerTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPricingResponseInternalSchema },
        errorFactory: ProductPricing.GetCompetitivePricingError,
      },
      options,
    );
  }

  /**
   * Get competitive summaries
   *
   * @remarks
   * **Planned — not yet available in production.** Returns competitive summary information,
   * including featured buying options and lowest-priced offers, for a batch of Walmart Item IDs.
   *
   * @returns Returns competitive summary results for the requested Walmart items.
   *
   * @throws {@link ProductPricing.GetCompetitiveSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCompetitiveSummary(
    request: ProductPricing.GetCompetitiveSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<CompetitiveSummaryBatchResponse, ProductPricing.GetCompetitiveSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/pricing/product-batches/items/competitive-summary",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: competitiveSummaryBatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: competitiveSummaryBatchResponseInternalSchema },
        errorFactory: ProductPricing.GetCompetitiveSummaryError,
      },
      options,
    );
  }

  /**
   * Get item offers
   *
   * @remarks
   * Returns the lowest-priced offers for a Walmart item with the specified item condition.
   *
   * @returns Returns the lowest-priced offers for the requested Walmart item.
   *
   * @throws {@link ProductPricing.GetItemOffersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getItemOffers(
    request: ProductPricing.GetItemOffersRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOffersResponse, ProductPricing.GetItemOffersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/pricing/products/items/{item-id}/offers"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "item-id", value: request.itemId, schema: s.string() }],
        query: [
          { name: "ItemCondition", value: request.itemCondition, schema: conditionTypeProductPricingSchema },
          {
            name: "CustomerType",
            value: request.customerType,
            schema: s.optional(s.lazy(() => customerTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOffersResponseInternalSchema },
        errorFactory: ProductPricing.GetItemOffersError,
      },
      options,
    );
  }

  /**
   * Get item offers in batch
   *
   * @remarks
   * Returns offer information for up to 20 Walmart Item ID requests. Each response entry contains
   * an HTTP status for its corresponding item request.
   *
   * @returns Returns the results for the requested Walmart items.
   *
   * @throws {@link ProductPricing.GetItemOffersBatchError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getItemOffersBatch(
    request: ProductPricing.GetItemOffersBatchRequestParams,
    options?: RequestOptions,
  ): ApiPromise<GetItemOffersBatchResponse, ProductPricing.GetItemOffersBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/pricing/product-batches/item-offers"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: getItemOffersBatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: getItemOffersBatchResponseInternalSchema },
        errorFactory: ProductPricing.GetItemOffersBatchError,
      },
      options,
    );
  }

  /**
   * Get listing offers
   *
   * @remarks
   * Returns the lowest-priced offers for a single SKU listing, based on SKU and item condition.
   *
   * @returns Returns the lowest-priced offers for the requested seller SKU.
   *
   * @throws {@link ProductPricing.GetListingOffersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListingOffers(
    request: ProductPricing.GetListingOffersRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOffersResponse, ProductPricing.GetListingOffersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/pricing/products/listings/{seller-sku}/offers"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "seller-sku", value: request.sellerSku, schema: s.string() }],
        query: [
          { name: "ItemCondition", value: request.itemCondition, schema: conditionTypeProductPricingSchema },
          {
            name: "CustomerType",
            value: request.customerType,
            schema: s.optional(s.lazy(() => customerTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOffersResponseInternalSchema },
        errorFactory: ProductPricing.GetListingOffersError,
      },
      options,
    );
  }

  /**
   * Get listing offers in batch
   *
   * @remarks
   * Returns offer information for up to 20 seller SKU requests. Each response entry contains an
   * HTTP status for its corresponding seller SKU request.
   *
   * @returns Returns the results for the requested seller SKUs.
   *
   * @throws {@link ProductPricing.GetListingOffersBatchError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListingOffersBatch(
    request: ProductPricing.GetListingOffersBatchRequestParams,
    options?: RequestOptions,
  ): ApiPromise<GetListingOffersBatchResponse, ProductPricing.GetListingOffersBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/pricing/product-batches/listing-offers"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: getListingOffersBatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: getListingOffersBatchResponseInternalSchema },
        errorFactory: ProductPricing.GetListingOffersBatchError,
      },
      options,
    );
  }

  /**
   * Get pricing for seller listings
   *
   * @remarks
   * Returns pricing information for the seller's listings, identified by seller SKU or Walmart Item
   * ID.
   *
   * @returns Returns pricing information for the requested seller items.
   *
   * @throws {@link ProductPricing.GetPricingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPricing(
    request: ProductPricing.GetPricingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPricingResponse, ProductPricing.GetPricingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/pricing/products/price"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "ItemType", value: request.itemType, schema: s.defaulted(itemTypeSchema, ItemType.Sku) },
          { name: "Skus", value: request.skus, schema: s.optional(s.array(s.string())), style: "csv" },
          {
            name: "walmartItemIds",
            value: request.walmartItemIds,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "ItemCondition",
            value: request.itemCondition,
            schema: s.optional(s.lazy(() => conditionTypeProductPricingSchema)),
          },
          {
            name: "OfferType",
            value: request.offerType,
            schema: s.optional(s.lazy(() => offerCustomerTypeSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPricingResponseInternalSchema },
        errorFactory: ProductPricing.GetPricingError,
      },
      options,
    );
  }
}

export namespace ProductPricing {
  export type GetBuyboxOfferExpectedPriceBatchRequestParams = {
    body: GetBuyboxOfferExpectedPriceBatchRequest;
  };

  export class GetBuyboxOfferExpectedPriceBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBuyboxOfferExpectedPriceBatchError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetCompetitivePricingRequest = {
    /**
     * Indicates whether Walmart Item ID values or seller SKU values are used to identify the
     * requested items. Defaults to `Sku` when omitted.
     *
     * @default ItemType.Sku
     */
    itemType?: ItemType;
    /** Seller SKUs that identify the items to return. Supports up to 20 values. */
    skus?: string[];
    /** Walmart Item IDs that identify the items to return. Supports up to 20 values. */
    walmartItemIds?: string[];
    /** Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. */
    customerType?: CustomerType;
  };

  export const getCompetitivePricingRequestSchema: Schema<GetCompetitivePricingRequest> = s.lazySchema(() =>
    s.object<GetCompetitivePricingRequest>({
      itemType: s.defaulted(itemTypeSchema, ItemType.Sku),
      skus: s.optional(s.array(s.string()).check(s.maxLength(20))),
      walmartItemIds: s.optional(s.array(s.string()).check(s.maxLength(20))),
      customerType: s.optional(s.lazy(() => customerTypeSchema)),
    }),
  );

  export class GetCompetitivePricingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompetitivePricingError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetCompetitiveSummaryRequest = {
    body: CompetitiveSummaryBatchRequest;
  };

  export class GetCompetitiveSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompetitiveSummaryError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetItemOffersRequest = {
    /** Walmart Item ID that identifies the item. */
    itemId: string;
    /**
     * Filters the offer listings based on item condition. Possible values are `New`, `Restored`,
     * and `Pre-Owned`.
     */
    itemCondition: ConditionTypeProductPricing;
    /** Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. */
    customerType?: CustomerType;
  };

  export class GetItemOffersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetItemOffersError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetItemOffersBatchRequestParams = {
    body: GetItemOffersBatchRequest;
  };

  export class GetItemOffersBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetItemOffersBatchError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetListingOffersRequest = {
    /**
     * Seller SKU that identifies the item in the specified marketplace. The `SellerSKU` value is
     * qualified by the seller's `SellerId`.
     */
    sellerSku: string;
    /**
     * Filters the offer listings based on item condition. Possible values are `New`, `Restored`,
     * and `Pre-Owned`.
     */
    itemCondition: ConditionTypeProductPricing;
    /** Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. */
    customerType?: CustomerType;
  };

  export class GetListingOffersError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListingOffersError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetListingOffersBatchRequestParams = {
    body: GetListingOffersBatchRequest;
  };

  export class GetListingOffersBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListingOffersBatchError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }

  export type GetPricingRequest = {
    /**
     * Indicates whether Walmart Item ID values or seller SKU values are used to identify the
     * requested items. Defaults to `Sku` when omitted.
     *
     * @default ItemType.Sku
     */
    itemType?: ItemType;
    /** Seller SKUs that identify the items to return. Supports up to 20 values. */
    skus?: string[];
    /** Walmart Item IDs that identify the items to return. Supports up to 20 values. */
    walmartItemIds?: string[];
    /**
     * Filters the offer listings based on item condition. Possible values are `New`, `Restored`,
     * and `Pre-Owned`.
     */
    itemCondition?: ConditionTypeProductPricing;
    /**
     * Filters pricing information by business-to-consumer (`B2C`) or business-to-business (`B2B`)
     * offer type. Default is `B2C`.
     */
    offerType?: OfferCustomerType;
  };

  export const getPricingRequestSchema: Schema<GetPricingRequest> = s.lazySchema(() =>
    s.object<GetPricingRequest>({
      itemType: s.defaulted(itemTypeSchema, ItemType.Sku),
      skus: s.optional(s.array(s.string()).check(s.maxLength(20))),
      walmartItemIds: s.optional(s.array(s.string()).check(s.maxLength(20))),
      itemCondition: s.optional(s.lazy(() => conditionTypeProductPricingSchema)),
      offerType: s.optional(s.lazy(() => offerCustomerTypeSchema)),
    }),
  );

  export class GetPricingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", ErrorCatalogItems[]>
      | Declared<"error403", ErrorCatalogItems[]>
      | Declared<"error404", ErrorCatalogItems[]>
      | Declared<"error429", ErrorCatalogItems[]>
      | Declared<"error500", ErrorCatalogItems[]>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPricingError> = [
      {
        on: 400,
        kind: "error400",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 403,
        kind: "error403",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 404,
        kind: "error404",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 429,
        kind: "error429",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
      {
        on: 500,
        kind: "error500",
        decode: { kind: "json", schema: s.array(s.lazy(() => errorCatalogItemsSchema)) },
      },
    ];
  }
}
