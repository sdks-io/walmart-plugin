import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import {
  finalPayoutCaseStatusResponseSchema,
  type FinalPayoutCaseStatusResponse,
} from "../models/final-payout-case-status-response.js";
import {
  updateFinalPayoutCaseStatusRequestSchema,
  type UpdateFinalPayoutCaseStatusRequest,
} from "../models/update-final-payout-case-status-request.js";
import type { Servers } from "../servers.js";

/**
 * Final payout case management.
 */
export class FinalPayout {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get the status of a final payout case
   *
   * @remarks
   * Returns the current state, case ID, and payable amount for the authenticated seller's final
   * payout case (used when a seller account is being offboarded).
   *
   * **Status: not supported** — no GMPPaymentsPlatform endpoint exists for final payout case
   * tracking. Kept in the spec for SDK/client parity and contract completeness; always returns 501.
   *
   * @returns Success
   *
   * @throws {@link FinalPayout.GetFinalPayoutCaseStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFinalPayoutCaseStatus(
    options?: RequestOptions,
  ): ApiPromise<FinalPayoutCaseStatusResponse, FinalPayout.GetFinalPayoutCaseStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/final-payout-cases/status"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finalPayoutCaseStatusResponseSchema },
        errorFactory: FinalPayout.GetFinalPayoutCaseStatusError,
      },
      options,
    );
  }

  /**
   * Update the status of a final payout case
   *
   * @remarks
   * Transitions the authenticated seller's final payout case to Resolved or Closed, optionally
   * including resolution notes. Requires disbursements:write scope.
   *
   * **Status: not supported** — no GMPPaymentsPlatform endpoint exists for final payout case status
   * writes. Kept in the spec for SDK/client parity and contract completeness; always returns 501.
   *
   * @returns Success
   *
   * @throws {@link FinalPayout.UpdateFinalPayoutCaseStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFinalPayoutCaseStatus(
    request: FinalPayout.UpdateFinalPayoutCaseStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<FinalPayoutCaseStatusResponse, FinalPayout.UpdateFinalPayoutCaseStatusError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/final-payout-cases/status"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:write"),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateFinalPayoutCaseStatusRequestSchema },
      },
      {
        success: { kind: "json", schema: finalPayoutCaseStatusResponseSchema },
        errorFactory: FinalPayout.UpdateFinalPayoutCaseStatusError,
      },
      options,
    );
  }
}

export namespace FinalPayout {
  export class GetFinalPayoutCaseStatusError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFinalPayoutCaseStatusError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 501, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type UpdateFinalPayoutCaseStatusRequestParams = {
    body: UpdateFinalPayoutCaseStatusRequest;
  };

  export class UpdateFinalPayoutCaseStatusError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFinalPayoutCaseStatusError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 501, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
