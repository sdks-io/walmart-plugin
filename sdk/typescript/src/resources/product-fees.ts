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
  feesEstimateByIdRequestSchema,
  type FeesEstimateByIdRequest,
} from "../models/fees-estimate-by-id-request.js";
import { feesEstimateResultSchema, type FeesEstimateResult } from "../models/fees-estimate-result.js";
import {
  getMyFeesEstimateRequestSchema,
  type GetMyFeesEstimateRequest,
} from "../models/get-my-fees-estimate-request.js";
import {
  getMyFeesEstimateResponseInternalSchema,
  type GetMyFeesEstimateResponse,
} from "../models/get-my-fees-estimate-response.js";
import type { Servers } from "../servers.js";

/**
 * Estimate Walmart Marketplace fees for seller items.
 */
export class ProductFees {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Estimate fees for an item by Walmart Item ID
   *
   * @remarks
   * Returns the estimated fees for an item identified by Walmart Item ID, based on the pricing and
   * fulfillment information provided in the request.
   *
   * @returns Returns the fee estimate result for the requested item.
   *
   * @throws {@link ProductFees.GetMyFeesEstimateForItemError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMyFeesEstimateForItem(
    request: ProductFees.GetMyFeesEstimateForItemRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMyFeesEstimateResponse, ProductFees.GetMyFeesEstimateForItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/products/fees/v4/items/{WalmartItemId}/feesEstimate",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "WalmartItemId", value: request.walmartItemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: getMyFeesEstimateRequestSchema },
      },
      {
        success: { kind: "json", schema: getMyFeesEstimateResponseInternalSchema },
        errorFactory: ProductFees.GetMyFeesEstimateForItemError,
      },
      options,
    );
  }

  /**
   * Estimate fees for a single item by seller SKU
   *
   * @remarks
   * Returns the estimated fees for a seller listing identified by seller SKU using the pricing and
   * fulfillment information provided in the request.
   *
   * @returns Returns the fee estimate result for the specified listing.
   *
   * @throws {@link ProductFees.GetMyFeesEstimateForSkuError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMyFeesEstimateForSku(
    request: ProductFees.GetMyFeesEstimateForSkuRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMyFeesEstimateResponse, ProductFees.GetMyFeesEstimateForSkuError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/products/fees/v4/listings/{SellerSKU}/feesEstimate"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "SellerSKU", value: request.sellerSku, schema: s.string() }],
        query: [{ name: "MarketplaceId", value: request.marketplaceId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: getMyFeesEstimateRequestSchema },
      },
      {
        success: { kind: "json", schema: getMyFeesEstimateResponseInternalSchema },
        errorFactory: ProductFees.GetMyFeesEstimateForSkuError,
      },
      options,
    );
  }

  /**
   * Estimate fees for multiple items
   *
   * @remarks
   * Returns estimated Walmart fees for multiple items identified by Walmart Item ID or seller SKU.
   *
   * @returns Returns fee estimate results for the requested items.
   *
   * @throws {@link ProductFees.GetMyFeesEstimatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMyFeesEstimates(
    request: ProductFees.GetMyFeesEstimatesRequest,
    options?: RequestOptions,
  ): ApiPromise<FeesEstimateResult[], ProductFees.GetMyFeesEstimatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems("/products/fees/v4/feesEstimate"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.array(s.lazy(() => feesEstimateByIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => feesEstimateResultSchema)) },
        errorFactory: ProductFees.GetMyFeesEstimatesError,
      },
      options,
    );
  }
}

export namespace ProductFees {
  export type GetMyFeesEstimateForItemRequest = {
    /** Walmart Item ID of the item. */
    walmartItemId: string;
    /** Pricing and fulfillment information used to estimate fees for the item. */
    body: GetMyFeesEstimateRequest;
  };

  export class GetMyFeesEstimateForItemError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMyFeesEstimateForItemError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetMyFeesEstimateForSkuRequest = {
    /** Seller SKU for the listing. Scoped to the authenticated seller. */
    sellerSku: string;
    /** Marketplace identifier. */
    marketplaceId: string;
    /** Pricing and fulfillment information used to estimate fees for the listing. */
    body: GetMyFeesEstimateRequest;
  };

  export class GetMyFeesEstimateForSkuError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMyFeesEstimateForSkuError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetMyFeesEstimatesRequest = {
    /**
     * Fee estimate requests for items identified by Walmart Item ID or seller SKU, including
     * pricing and fulfillment information.
     */
    body: FeesEstimateByIdRequest[];
  };

  export const getMyFeesEstimatesRequestSchema: Schema<GetMyFeesEstimatesRequest> = s.lazySchema(() =>
    s.object<GetMyFeesEstimatesRequest>({
      body: s.array(s.lazy(() => feesEstimateByIdRequestSchema)).check(s.maxLength(20)),
    }),
  );

  export class GetMyFeesEstimatesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMyFeesEstimatesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
