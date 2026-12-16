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
  createShippingTemplateRequestInternalSchema,
  type CreateShippingTemplateRequest,
} from "../models/create-shipping-template-request.js";
import {
  errorListShippingManagementInternalSchema,
  type ErrorListShippingManagement,
} from "../models/error-list-shipping-management.js";
import {
  listShippingTemplatesResponseInternalSchema,
  type ListShippingTemplatesResponse,
} from "../models/list-shipping-templates-response.js";
import { shippingTemplateInternalSchema, type ShippingTemplate } from "../models/shipping-template.js";
import type { Servers } from "../servers.js";

/**
 * Operations on seller shipping templates.
 */
export class ShippingTemplateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a new shipping template
   *
   * @remarks
   * Creates a new shipping template for the seller and returns the created template, including its
   * generated `shippingTemplateId`. `type: DEFAULT` is rejected with 400 -- DEFAULT templates are
   * system-created, not seller-created.
   *
   * @returns Shipping template created successfully
   *
   * @throws {@link ShippingTemplateApi.CreateShippingTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createShippingTemplate(
    request: ShippingTemplateApi.CreateShippingTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ShippingTemplate, ShippingTemplateApi.CreateShippingTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/shipping-templates",
        ),
        auth: this.#auth.sellerAuth.forScopes("seller-api:fulfillment:write"),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createShippingTemplateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: shippingTemplateInternalSchema },
        errorFactory: ShippingTemplateApi.CreateShippingTemplateError,
      },
      options,
    );
  }

  /**
   * Delete a shipping template
   *
   * @remarks
   * Deletes the shipping template identified by `shipping-template-id`. Returns 204 on success with
   * no body. AFS echoes the deleted `id`; the facade drops it. On error, returns the standard error
   * envelope.
   *
   * @returns Shipping template deleted successfully (no content)
   *
   * @throws {@link ShippingTemplateApi.DeleteShippingTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteShippingTemplate(
    request: ShippingTemplateApi.DeleteShippingTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ShippingTemplateApi.DeleteShippingTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}",
        ),
        auth: this.#auth.sellerAuth.forScopes("seller-api:fulfillment:write"),
        pathParams: [{ name: "shipping-template-id", value: request.shippingTemplateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ShippingTemplateApi.DeleteShippingTemplateError,
      },
      options,
    );
  }

  /**
   * Get a single shipping template by ID
   *
   * @remarks
   * Returns the shipping template identified by `shipping-template-id`.
   *
   * @returns Shipping template returned successfully
   *
   * @throws {@link ShippingTemplateApi.GetShippingTemplateByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShippingTemplateById(
    request: ShippingTemplateApi.GetShippingTemplateByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ShippingTemplate, ShippingTemplateApi.GetShippingTemplateByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}",
        ),
        auth: this.#auth.sellerAuth.forScopes("seller-api:fulfillment:read"),
        pathParams: [{ name: "shipping-template-id", value: request.shippingTemplateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: shippingTemplateInternalSchema },
        errorFactory: ShippingTemplateApi.GetShippingTemplateByIdError,
      },
      options,
    );
  }

  /**
   * List all shipping templates for the seller
   *
   * @remarks
   * Returns the shipping templates registered to the seller, one page at a time (V3 parity:
   * `getAllShippingTemplates`).
   *
   * Results use cursor pagination. Pass `payload.nextToken` from a response as the `nextToken`
   * query parameter on the next request to fetch the following page. When `payload.nextToken` is
   * absent, there are no more pages. Tokens are opaque to clients.
   *
   * @returns Shipping templates returned successfully
   *
   * @throws {@link ShippingTemplateApi.ListShippingTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listShippingTemplates(
    request: ShippingTemplateApi.ListShippingTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListShippingTemplatesResponse, ShippingTemplateApi.ListShippingTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/shipping-templates",
        ),
        auth: this.#auth.sellerAuth.forScopes("seller-api:fulfillment:read"),
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 100) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listShippingTemplatesResponseInternalSchema },
        errorFactory: ShippingTemplateApi.ListShippingTemplatesError,
      },
      options,
    );
  }

  /**
   * Update a shipping template
   *
   * @remarks
   * Updates the shipping template identified by `shipping-template-id`. Unlike create, this also
   * accepts a DEFAULT template: sellers may modify a system-created DEFAULT template. The request
   * body replaces the template: send the complete template, including every ship method and
   * configuration to keep. The template ID is taken from the path; AFS carries it in the mutation
   * input, and the facade sets it. Returns 204 on success with no body. On error, returns the
   * standard error envelope.
   *
   * @returns Shipping template updated successfully (no content)
   *
   * @throws {@link ShippingTemplateApi.UpdateShippingTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateShippingTemplate(
    request: ShippingTemplateApi.UpdateShippingTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ShippingTemplateApi.UpdateShippingTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}",
        ),
        auth: this.#auth.sellerAuth.forScopes("seller-api:fulfillment:write"),
        pathParams: [{ name: "shipping-template-id", value: request.shippingTemplateId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createShippingTemplateRequestInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: ShippingTemplateApi.UpdateShippingTemplateError,
      },
      options,
    );
  }
}

export namespace ShippingTemplateApi {
  export type CreateShippingTemplateRequestParams = {
    body: CreateShippingTemplateRequest;
  };

  export class CreateShippingTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateShippingTemplateError> = [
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

  export type DeleteShippingTemplateRequest = {
    /** The unique identifier of the shipping template to delete. */
    shippingTemplateId: string;
  };

  export class DeleteShippingTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement6", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteShippingTemplateError> = [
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

  export type GetShippingTemplateByIdRequest = {
    /** The unique identifier of the shipping template. */
    shippingTemplateId: string;
  };

  export class GetShippingTemplateByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement6", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetShippingTemplateByIdError> = [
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

  export type ListShippingTemplatesRequest = {
    /** Maximum number of shipping templates to return per page. @default 100 */
    pageSize?: number;
    /**
     * Pagination token returned in `payload.nextToken` from the previous response. Use it to
     * retrieve the next page of shipping templates.
     */
    nextToken?: string;
  };

  export const listShippingTemplatesRequestSchema: Schema<ListShippingTemplatesRequest> = s.lazySchema(() =>
    s.object<ListShippingTemplatesRequest>({
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 100),
      nextToken: s.optional(s.string()),
    }),
  );

  export class ListShippingTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListShippingTemplatesError> = [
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

  export type UpdateShippingTemplateRequest = {
    /** The unique identifier of the shipping template to update. */
    shippingTemplateId: string;
    body: CreateShippingTemplateRequest;
  };

  export class UpdateShippingTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"errorListShippingManagement", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement2", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement3", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement4", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement5", ErrorListShippingManagement>
      | Declared<"errorListShippingManagement6", ErrorListShippingManagement>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateShippingTemplateError> = [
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
