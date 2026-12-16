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
  createSupplySourceRequestInternalSchema,
  type CreateSupplySourceRequest,
} from "../models/create-supply-source-request.js";
import {
  createSupplySourceResponseSchema,
  type CreateSupplySourceResponse,
} from "../models/create-supply-source-response.js";
import {
  errorListShippingManagementInternalSchema,
  type ErrorListShippingManagement,
} from "../models/error-list-shipping-management.js";
import { supplySourceInternalSchema, type SupplySource } from "../models/supply-source.js";
import {
  updateSupplySourceRequestInternalSchema,
  type UpdateSupplySourceRequest,
} from "../models/update-supply-source-request.js";
import {
  updateSupplySourceStatusRequestSchema,
  type UpdateSupplySourceStatusRequest,
} from "../models/update-supply-source-status-request.js";
import type { Servers } from "../servers.js";

/**
 * CRUD operations for seller supply sources (fulfillment centers).
 */
export class SupplySourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a new supply source
   *
   * @remarks
   * Creates a new supply source (fulfillment center). Returns only the `supplySourceId` and
   * `supplySourceCode` of the newly created resource.
   *
   * @returns Supply source created successfully
   *
   * @throws {@link SupplySourceApi.CreateSupplySourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSupplySource(
    request: SupplySourceApi.CreateSupplySourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateSupplySourceResponse, SupplySourceApi.CreateSupplySourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/supply-sources",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createSupplySourceRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: createSupplySourceResponseSchema },
        errorFactory: SupplySourceApi.CreateSupplySourceError,
      },
      options,
    );
  }

  /**
   * Get a single supply source by ID
   *
   * @remarks
   * Returns the supply source (fulfillment center) identified by `supplySourceId`.
   *
   * @returns Supply source returned successfully
   *
   * @throws {@link SupplySourceApi.GetSupplySourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSupplySource(
    request: SupplySourceApi.GetSupplySourceRequest,
    options?: RequestOptions,
  ): ApiPromise<SupplySource, SupplySourceApi.GetSupplySourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "supply-source-id", value: request.supplySourceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: supplySourceInternalSchema },
        errorFactory: SupplySourceApi.GetSupplySourceError,
      },
      options,
    );
  }

  /**
   * List all supply sources for the seller
   *
   * @remarks
   * Returns every supply source (fulfillment center) registered to the seller (the V4 equivalent of
   * V3's `getAllFulfillmentCenters`).
   *
   * No pagination today. Planned enhancements for this operation, including pagination, are tracked
   * and documented in the [Shipping Settings APIs - V4
   * Integration](https://confluence.walmart.com/spaces/MTMKTP/pages/3700253502/Shipping+Settings+APIs+-+V4+Integration)
   * reference doc.
   *
   * @returns Supply sources returned successfully
   *
   * @throws {@link SupplySourceApi.ListSupplySourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSupplySources(
    options?: RequestOptions,
  ): ApiPromise<SupplySource[], SupplySourceApi.ListSupplySourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/supply-sources",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => supplySourceInternalSchema)) },
        errorFactory: SupplySourceApi.ListSupplySourcesError,
      },
      options,
    );
  }

  /**
   * Update a supply source
   *
   * @remarks
   * Updates the supply source (fulfillment center) identified by `supplySourceId`. Returns 204 on
   * success with no body. On error, returns the standard error envelope.
   *
   * @returns Supply source updated successfully (no content)
   *
   * @throws {@link SupplySourceApi.UpdateSupplySourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSupplySource(
    request: SupplySourceApi.UpdateSupplySourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SupplySourceApi.UpdateSupplySourceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "supply-source-id", value: request.supplySourceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateSupplySourceRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: SupplySourceApi.UpdateSupplySourceError,
      },
      options,
    );
  }

  /**
   * Activate or deactivate a supply source
   *
   * @remarks
   * Sets the status of the supply source (fulfillment center) identified by `supply-source-id`
   * without the caller resubmitting its other settings. Returns 204 on success with no body.
   *
   * The seller is the authenticated one; a supply source that does not belong to it is reported as
   * 404, and nothing is written.
   *
   * The upstream has no status-only write and no conditional write: the current supply source is
   * read and written back with only its status changed, so an update made to it between the two can
   * be overwritten.
   *
   * @returns Supply source status updated successfully (no content)
   *
   * @throws {@link SupplySourceApi.UpdateSupplySourceStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSupplySourceStatus(
    request: SupplySourceApi.UpdateSupplySourceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SupplySourceApi.UpdateSupplySourceStatusError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}/status",
        ),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "supply-source-id", value: request.supplySourceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateSupplySourceStatusRequestSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: SupplySourceApi.UpdateSupplySourceStatusError,
      },
      options,
    );
  }
}

export namespace SupplySourceApi {
  export type CreateSupplySourceRequestParams = {
    body: CreateSupplySourceRequest;
  };

  export class CreateSupplySourceError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSupplySourceError> = [
      {
        on: 400,
        kind: "errorListShippingManagement",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 401,
        kind: "errorListShippingManagement2",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 403,
        kind: "errorListShippingManagement3",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 429,
        kind: "errorListShippingManagement4",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 500,
        kind: "errorListShippingManagement5",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
    ];
  }

  export type GetSupplySourceRequest = {
    /** The unique identifier of the supply source. */
    supplySourceId: string;
  };

  export class GetSupplySourceError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement6", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSupplySourceError> = [
      {
        on: 400,
        kind: "errorListShippingManagement",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 401,
        kind: "errorListShippingManagement2",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 403,
        kind: "errorListShippingManagement3",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 404,
        kind: "errorListShippingManagement4",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 429,
        kind: "errorListShippingManagement5",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 500,
        kind: "errorListShippingManagement6",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
    ];
  }

  export class ListSupplySourcesError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSupplySourcesError> = [
      {
        on: 400,
        kind: "errorListShippingManagement",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 401,
        kind: "errorListShippingManagement2",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 403,
        kind: "errorListShippingManagement3",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 429,
        kind: "errorListShippingManagement4",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 500,
        kind: "errorListShippingManagement5",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
    ];
  }

  export type UpdateSupplySourceRequestParams = {
    /** The unique identifier of the supply source to update. */
    supplySourceId: string;
    body: UpdateSupplySourceRequest;
  };

  export class UpdateSupplySourceError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement6", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSupplySourceError> = [
      {
        on: 400,
        kind: "errorListShippingManagement",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 401,
        kind: "errorListShippingManagement2",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 403,
        kind: "errorListShippingManagement3",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 404,
        kind: "errorListShippingManagement4",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 429,
        kind: "errorListShippingManagement5",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 500,
        kind: "errorListShippingManagement6",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
    ];
  }

  export type UpdateSupplySourceStatusRequestParams = {
    /** The unique identifier of the supply source. */
    supplySourceId: string;
    body: UpdateSupplySourceStatusRequest;
  };

  export const updateSupplySourceStatusRequestParamsSchema: Schema<UpdateSupplySourceStatusRequestParams> =
    s.lazySchema(() =>
      s.object<UpdateSupplySourceStatusRequestParams>({
        supplySourceId: s.string().check(s.minLength(1)),
        body: updateSupplySourceStatusRequestSchema,
      }),
    );

  export class UpdateSupplySourceStatusError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement6", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSupplySourceStatusError> = [
      {
        on: 400,
        kind: "errorListShippingManagement",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 401,
        kind: "errorListShippingManagement2",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 403,
        kind: "errorListShippingManagement3",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 404,
        kind: "errorListShippingManagement4",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 429,
        kind: "errorListShippingManagement5",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
      {
        on: 500,
        kind: "errorListShippingManagement6",
        decode: { kind: "json", schema: errorListShippingManagementInternalSchema },
      },
    ];
  }
}
