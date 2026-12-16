import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  conditionTypeListingsRestrictionsSchema,
  type ConditionTypeListingsRestrictions,
} from "../models/condition-type-listings-restrictions.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import { restrictionListInternalSchema, type RestrictionList } from "../models/restriction-list.js";
import type { Servers } from "../servers.js";

export class ListingsRestrictions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Returns listing restrictions for an item in the indicated marketplace
   *
   * @remarks
   * Returns restrictions on listing an item for a given ASIN and seller. A successful response does
   * not guarantee the seller can list — check the restrictions array.
   *
   * @returns Success
   *
   * @throws {@link ListingsRestrictions.GetListingsRestrictionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListingsRestrictions(
    request: ListingsRestrictions.GetListingsRestrictionsRequest,
    options?: RequestOptions,
  ): ApiPromise<RestrictionList, ListingsRestrictions.GetListingsRestrictionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/listings/v4/restrictions"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "asin", value: request.asin, schema: s.string() },
          {
            name: "conditionType",
            value: request.conditionType,
            schema: conditionTypeListingsRestrictionsSchema,
          },
          { name: "sellerId", value: request.sellerId, schema: s.string() },
          {
            name: "marketplaceIds",
            value: request.marketplaceIds,
            schema: s.array(s.string()),
            style: "csv",
          },
          { name: "reasonLocale", value: request.reasonLocale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: restrictionListInternalSchema },
        errorFactory: ListingsRestrictions.GetListingsRestrictionsError,
      },
      options,
    );
  }
}

export namespace ListingsRestrictions {
  export type GetListingsRestrictionsRequest = {
    /** Walmart Item ID (maps to ASIN in Walmart Seller API) */
    asin: string;
    conditionType: ConditionTypeListingsRestrictions;
    sellerId: string;
    marketplaceIds: string[];
    /** Locale for localized restriction reason messages @default "en_US" */
    reasonLocale?: string;
  };

  export class GetListingsRestrictionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListingsRestrictionsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
