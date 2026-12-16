using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Authentication;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.Reports;

namespace WalmartApIs.Api;

/// <summary>
/// Settlement summary report download (new and legacy formats).
/// </summary>
public sealed class Reports
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Reports(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Cancels the report that you specify (only IN_QUEUE or IN_PROGRESS)
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CancelReportResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CancelReportError"/> when the server returns an error response.</exception>
    public Task<CancelReportResponse> CancelReport(CancelReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/reports/{report-id}"),
            [new TemplateParam("report-id", request.ReportId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<CancelReportResponse>(),
            CancelReportError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancels the report that you specify (only IN_QUEUE or IN_PROGRESS)
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CancelReportResponse"/> of <see cref="CancelReportError"/> instance.</returns>
    public Task<ApiResult<CancelReportResponse, CancelReportError>> CancelReportAsResult(CancelReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/reports/{report-id}"),
            [new TemplateParam("report-id", request.ReportId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<CancelReportResponse>(),
            CancelReportError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Creates a report
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CreateReportResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateReportError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Submits a report request. Poll <c>GET /v4/reports/{report-id}</c> for status.
    /// The report type taxonomy for financial reports is not yet finalized.
    /// </remarks>
    public Task<CreateReportResponse> CreateReport(CreateReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/reports"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateReportResponse>(),
            CreateReportError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Creates a report
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CreateReportResponse"/> of <see cref="CreateReportError"/> instance.</returns>
    /// <remarks>
    /// Submits a report request. Poll <c>GET /v4/reports/{report-id}</c> for status.
    /// The report type taxonomy for financial reports is not yet finalized.
    /// </remarks>
    public Task<ApiResult<CreateReportResponse, CreateReportError>> CreateReportAsResult(CreateReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/reports"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateReportResponse>(),
            CreateReportError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Download current-format settlement summary report (Swift v1)
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="BinaryContent"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DownloadNewReportError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Downloads the current-format settlement summary report ZIP.
    /// Delegates to mp-payment-reporting GET /v3/report/reconreport/v1/reconFile (Swift v1 storage).
    /// </remarks>
    public Task<BinaryContent> DownloadNewReport(DownloadNewReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/reports/summary-reports/new/{summary-report-id}"),
            [new TemplateParam("summary-report-id", request.SummaryReportId)],
            [new Param("partnerId", request.PartnerId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            BinaryResponse.Instance,
            DownloadNewReportError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Download current-format settlement summary report (Swift v1)
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="BinaryContent"/> of <see cref="DownloadNewReportError"/> instance.</returns>
    /// <remarks>
    /// Downloads the current-format settlement summary report ZIP.
    /// Delegates to mp-payment-reporting GET /v3/report/reconreport/v1/reconFile (Swift v1 storage).
    /// </remarks>
    public Task<ApiResult<BinaryContent, DownloadNewReportError>> DownloadNewReportAsResult(DownloadNewReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/reports/summary-reports/new/{summary-report-id}"),
            [new TemplateParam("summary-report-id", request.SummaryReportId)],
            [new Param("partnerId", request.PartnerId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            BinaryResponse.Instance,
            DownloadNewReportError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Download legacy-format settlement summary report
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="BinaryContent"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DownloadOldReportError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Downloads the legacy-format settlement summary report ZIP.
    /// Delegates to mp-payment-reporting GET /v3/report/reconreport/reconFile (legacy Swift storage).
    /// </remarks>
    public Task<BinaryContent> DownloadOldReport(DownloadOldReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/payments/reports/summary-reports/legacy/{summary-report-id}"),
            [new TemplateParam("summary-report-id", request.SummaryReportId)],
            [new Param("partnerId", request.PartnerId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            BinaryResponse.Instance,
            DownloadOldReportError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Download legacy-format settlement summary report
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="BinaryContent"/> of <see cref="DownloadOldReportError"/> instance.</returns>
    /// <remarks>
    /// Downloads the legacy-format settlement summary report ZIP.
    /// Delegates to mp-payment-reporting GET /v3/report/reconreport/reconFile (legacy Swift storage).
    /// </remarks>
    public Task<ApiResult<BinaryContent, DownloadOldReportError>> DownloadOldReportAsResult(DownloadOldReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/payments/reports/summary-reports/legacy/{summary-report-id}"),
            [new TemplateParam("summary-report-id", request.SummaryReportId)],
            [new Param("partnerId", request.PartnerId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            BinaryResponse.Instance,
            DownloadOldReportError.Response,
            _auth.SellerAuth.ForScopes("seller-api:disbursements:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns report details (including processing status) for the report
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="Report"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetReportError"/> when the server returns an error response.</exception>
    public Task<Report> GetReport(GetReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/reports/{report-id}"),
            [new TemplateParam("report-id", request.ReportId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Report>(),
            GetReportError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns report details (including processing status) for the report
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="Report"/> of <see cref="GetReportError"/> instance.</returns>
    public Task<ApiResult<Report, GetReportError>> GetReportAsResult(GetReportRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/reports/{report-id}"),
            [new TemplateParam("report-id", request.ReportId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Report>(),
            GetReportError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the information required for retrieving a report document
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ReportDocument"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetReportDocumentError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns a pre-signed URL for downloading the completed report.
    /// Do not log the pre-signed URL.
    /// </remarks>
    public Task<ReportDocument> GetReportDocument(GetReportDocumentRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/reports/documents/{document-id}"),
            [new TemplateParam("document-id", request.DocumentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ReportDocument>(),
            GetReportDocumentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the information required for retrieving a report document
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ReportDocument"/> of <see cref="GetReportDocumentError"/> instance.</returns>
    /// <remarks>
    /// Returns a pre-signed URL for downloading the completed report.
    /// Do not log the pre-signed URL.
    /// </remarks>
    public Task<ApiResult<ReportDocument, GetReportDocumentError>> GetReportDocumentAsResult(GetReportDocumentRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/reports/documents/{document-id}"),
            [new TemplateParam("document-id", request.DocumentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ReportDocument>(),
            GetReportDocumentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns report details for reports that match the filters
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetReportsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetReportsError"/> when the server returns an error response.</exception>
    public Task<GetReportsResponse> GetReports(GetReportsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/reports"),
            [],
            [
                new Param("reportTypes", request.ReportTypes, SerializationFormat.Csv),
                new Param("processingStatuses", request.ProcessingStatuses, SerializationFormat.Csv),
                new Param("createdSince", request.CreatedSince?.ToIso8601()),
                new Param("createdUntil", request.CreatedUntil?.ToIso8601()),
                new Param("pageSize", request.PageSize),
                new Param("nextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetReportsResponse>(),
            GetReportsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns report details for reports that match the filters
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetReportsResponse"/> of <see cref="GetReportsError"/> instance.</returns>
    public Task<ApiResult<GetReportsResponse, GetReportsError>> GetReportsAsResult(GetReportsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/reports"),
            [],
            [
                new Param("reportTypes", request.ReportTypes, SerializationFormat.Csv),
                new Param("processingStatuses", request.ProcessingStatuses, SerializationFormat.Csv),
                new Param("createdSince", request.CreatedSince?.ToIso8601()),
                new Param("createdUntil", request.CreatedUntil?.ToIso8601()),
                new Param("pageSize", request.PageSize),
                new Param("nextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetReportsResponse>(),
            GetReportsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
