import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { BinaryContent } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import {
  reportAvailabilityResponseSchema,
  type ReportAvailabilityResponse,
} from "../models/report-availability-response.js";
import type { Servers } from "../servers.js";

/**
 * Reconciliation report availability and download.
 */
export class Reconciliation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Check if a report is available for a given period
   *
   * @remarks
   * Checks which reconciliation report versions (legacy, v1/WFS) are available for a given partner
   * and date. Delegates to mp-payment-reporting GET /v3/report/reconreport/reconReportAvailability.
   * Note: the upstream date param is named `date` (not `reportDate`).
   *
   * @returns Success
   *
   * @throws {@link Reconciliation.CheckDownloadReportByPeriodError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkDownloadReportByPeriod(
    request: Reconciliation.CheckDownloadReportByPeriodRequest,
    options?: RequestOptions,
  ): ApiPromise<ReportAvailabilityResponse, Reconciliation.CheckDownloadReportByPeriodError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/reports"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [],
        query: [
          { name: "partnerId", value: request.partnerId, schema: s.string() },
          { name: "date", value: request.date, schema: s.dateOnly() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: reportAvailabilityResponseSchema },
        errorFactory: Reconciliation.CheckDownloadReportByPeriodError,
      },
      options,
    );
  }

  /**
   * Download reconciliation report as ZIP
   *
   * @remarks
   * Downloads a reconciliation report ZIP for the given partner and date. Delegates to
   * mp-payment-reporting GET /v1/mt/report/reconreport/reconFile (Azure MT storage).
   *
   * @returns ZIP file stream
   *
   * @throws {@link Reconciliation.DownloadReconciliationReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  downloadReconciliationReport(
    request: Reconciliation.DownloadReconciliationReportRequest,
    options?: RequestOptions,
  ): ApiPromise<BinaryContent, Reconciliation.DownloadReconciliationReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems(
          "/v4/payments/reports/reconciliation-reports/{reconciliation-report-id}",
        ),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [
          { name: "reconciliation-report-id", value: request.reconciliationReportId, schema: s.string() },
        ],
        query: [{ name: "partnerId", value: request.partnerId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "binary", contentType: "application/octet-stream" },
        errorFactory: Reconciliation.DownloadReconciliationReportError,
      },
      options,
    );
  }

  /**
   * List available reconciliation report dates
   *
   * @remarks
   * Returns the set of available reconciliation report dates for a partner. Delegates to
   * mp-payment-reporting GET /v3/report/reconreport/availableReconFiles.
   *
   * @returns Success
   *
   * @throws {@link Reconciliation.ListReconciliationDatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listReconciliationDates(
    request: Reconciliation.ListReconciliationDatesRequest,
    options?: RequestOptions,
  ): ApiPromise<ReportAvailabilityResponse, Reconciliation.ListReconciliationDatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/v4/payments/reports/reconciliation/date-list"),
        auth: this.#auth.sellerAuth.forScopes("seller-api:disbursements:read"),
        pathParams: [],
        query: [{ name: "partnerId", value: request.partnerId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: reportAvailabilityResponseSchema },
        errorFactory: Reconciliation.ListReconciliationDatesError,
      },
      options,
    );
  }
}

export namespace Reconciliation {
  export type CheckDownloadReportByPeriodRequest = {
    /** Numeric partner/seller ID */
    partnerId: string;
    /** Report date in yyyy-MM-dd format */
    date: string;
  };

  export const checkDownloadReportByPeriodRequestSchema: Schema<CheckDownloadReportByPeriodRequest> =
    s.lazySchema(() =>
      s.object<CheckDownloadReportByPeriodRequest>({
        partnerId: s.string().check(s.pattern("^[0-9]{1,50}$")),
        date: s.dateOnly(),
      }),
    );

  export class CheckDownloadReportByPeriodError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckDownloadReportByPeriodError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type DownloadReconciliationReportRequest = {
    /** Reconciliation report identifier — the report date in MMddyyyy format (e.g. 06172026) */
    reconciliationReportId: string;
    /** Numeric partner/seller ID */
    partnerId: string;
  };

  export const downloadReconciliationReportRequestSchema: Schema<DownloadReconciliationReportRequest> =
    s.lazySchema(() =>
      s.object<DownloadReconciliationReportRequest>({
        reconciliationReportId: s.string(),
        partnerId: s.string().check(s.pattern("^[0-9]{1,50}$")),
      }),
    );

  export class DownloadReconciliationReportError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<DownloadReconciliationReportError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type ListReconciliationDatesRequest = {
    /** Numeric partner/seller ID */
    partnerId: string;
  };

  export const listReconciliationDatesRequestSchema: Schema<ListReconciliationDatesRequest> = s.lazySchema(
    () =>
      s.object<ListReconciliationDatesRequest>({
        partnerId: s.string().check(s.pattern("^[0-9]{1,50}$")),
      }),
  );

  export class ListReconciliationDatesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReconciliationDatesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 401, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
