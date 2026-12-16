import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import {
  getWfsInventoryResponseInternalSchema,
  type GetWfsInventoryResponse,
} from "../models/get-wfs-inventory-response.js";
import type { Servers } from "../servers.js";

export class WfsInventory {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Returns WFS-managed inventory with fulfillment insights
   *
   * @remarks
   * Returns inventory for items managed by Walmart Fulfillment Services (WFS). Includes stock
   * health, age buckets, and demand-intelligence fields not available on seller-fulfilled
   * inventory.
   *
   * **Rate limit:** 300 items per page maximum. Requests retrieving more than 100 items per page
   * will receive `X-RateLimit-Limit` and `X-RateLimit-Remaining` headers in the response.
   *
   * @returns Success
   *
   * @throws {@link WfsInventory.GetWfsInventoryItemsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWfsInventoryItems(
    request: WfsInventory.GetWfsInventoryItemsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetWfsInventoryResponse, WfsInventory.GetWfsInventoryItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/inventory/items/wfs"),
        auth: this.#auth.sellerAuth.forScopes("inventory:read"),
        pathParams: [],
        query: [
          { name: "skus", value: request.skus, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 100) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWfsInventoryResponseInternalSchema },
        errorFactory: WfsInventory.GetWfsInventoryItemsError,
      },
      options,
    );
  }
}

export namespace WfsInventory {
  export type GetWfsInventoryItemsRequest = {
    /** Comma-separated seller SKUs to filter (max 50). Omit to return all WFS items. */
    skus?: string;
    /** @default 100 */
    pageSize?: number;
    nextToken?: string;
  };

  export const getWfsInventoryItemsRequestSchema: Schema<GetWfsInventoryItemsRequest> = s.lazySchema(() =>
    s.object<GetWfsInventoryItemsRequest>({
      skus: s.optional(s.string()),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(300)), 100),
      nextToken: s.optional(s.string()),
    }),
  );

  export class GetWfsInventoryItemsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWfsInventoryItemsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
