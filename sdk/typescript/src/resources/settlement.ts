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
  settlementDetailsResponseSchema,
  type SettlementDetailsResponse,
} from "../models/settlement-details-response.js";
import {
  settlementPeriodsResponseSchema,
  type SettlementPeriodsResponse,
} from "../models/settlement-periods-response.js";
import {
  transactionSearchResponseSchema,
  type TransactionSearchResponse,
} from "../models/transaction-search-response.js";
import type { Servers } from "../servers.js";

/**
 * Settlement periods and detailed transaction records.
 */
export class Settlement {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Paginated settlement transaction detail for a period
   *
   * @remarks
   * Returns paginated settlement transaction detail for the given partner and report date. Contains
   * PII (purchase order IDs). Delegates to mp-payment-reporting GET
   * /v3/report/reconreport/v1/getJson with offset-based pagination. nextToken is a Base64-encoded
   * offset into the report file.
   *
   * @returns Success
   *
   * @throws {@link Settlement.ListSettlementDetailsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSettlementDetails(
    request: Settlement.ListSettlementDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<SettlementDetailsResponse, Settlement.ListSettlementDetailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/settlement-details"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [],
        query: [
          { name: "partnerId", value: request.partnerId, schema: s.string() },
          { name: "reportDate", value: request.reportDate, schema: s.string() },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: settlementDetailsResponseSchema },
        errorFactory: Settlement.ListSettlementDetailsError,
      },
      options,
    );
  }

  /**
   * List settlement periods for the authenticated seller
   *
   * @remarks
   * Returns available settlement period dates for the authenticated seller. Delegates to
   * mp-payment-reporting GET /v3/report/reconreport/v1/availableReconFiles.
   *
   * @returns Success
   *
   * @throws {@link Settlement.ListSettlementPeriodsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSettlementPeriods(
    request: Settlement.ListSettlementPeriodsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SettlementPeriodsResponse, Settlement.ListSettlementPeriodsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/settlement-periods"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: settlementPeriodsResponseSchema },
        errorFactory: Settlement.ListSettlementPeriodsError,
      },
      options,
    );
  }

  /**
   * Search payment transactions across settlement periods
   *
   * @remarks
   * Returns a paginated list of payment transactions for the authenticated seller filtered by
   * optional date range. Contains PII (purchase order IDs).
   *
   * **Status: not supported** — no GMPPaymentsPlatform endpoint exists for a general date-ranged
   * transaction search across all transaction types. Kept in the spec for SDK/client parity and
   * contract completeness, including the SP-API `listTransactions` alias above; always returns 501.
   *
   * @returns Success
   *
   * @throws {@link Settlement.SearchTransactionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchTransactions(
    request: Settlement.SearchTransactionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TransactionSearchResponse, Settlement.SearchTransactionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/transactions"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [],
        query: [
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "postedAfter", value: request.postedAfter, schema: s.optional(s.dateTime()) },
          { name: "postedBefore", value: request.postedBefore, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: transactionSearchResponseSchema },
        errorFactory: Settlement.SearchTransactionsError,
      },
      options,
    );
  }
}

export namespace Settlement {
  export type ListSettlementDetailsRequest = {
    /** Numeric partner/seller ID */
    partnerId: string;
    /** Report date in MMddyyyy format (e.g. 06172026) */
    reportDate: string;
    /** Maximum number of results to return per page. @default 10 */
    pageSize?: number;
    /** Opaque cursor from a prior response; omit for first page */
    nextToken?: string;
  };

  export const listSettlementDetailsRequestSchema: Schema<ListSettlementDetailsRequest> = s.lazySchema(() =>
    s.object<ListSettlementDetailsRequest>({
      partnerId: s.string().check(s.pattern("^[0-9]{1,50}$")),
      reportDate: s.string(),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      nextToken: s.optional(s.string()),
    }),
  );

  export class ListSettlementDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSettlementDetailsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type ListSettlementPeriodsRequest = {
    /** Maximum number of results to return per page. @default 10 */
    pageSize?: number;
    /** Opaque cursor from a prior response; omit for first page */
    nextToken?: string;
  };

  export const listSettlementPeriodsRequestSchema: Schema<ListSettlementPeriodsRequest> = s.lazySchema(() =>
    s.object<ListSettlementPeriodsRequest>({
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      nextToken: s.optional(s.string()),
    }),
  );

  export class ListSettlementPeriodsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSettlementPeriodsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type SearchTransactionsRequest = {
    /** Maximum number of results to return per page. @default 10 */
    pageSize?: number;
    /** Opaque cursor from a prior response; omit for first page */
    nextToken?: string;
    /** Only return transactions posted after (or on) this date/time (ISO 8601). */
    postedAfter?: Date;
    /** Only return transactions posted before (but not on) this date/time (ISO 8601). */
    postedBefore?: Date;
  };

  export const searchTransactionsRequestSchema: Schema<SearchTransactionsRequest> = s.lazySchema(() =>
    s.object<SearchTransactionsRequest>({
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      nextToken: s.optional(s.string()),
      postedAfter: s.optional(s.dateTime()),
      postedBefore: s.optional(s.dateTime()),
    }),
  );

  export class SearchTransactionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchTransactionsError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 501, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
