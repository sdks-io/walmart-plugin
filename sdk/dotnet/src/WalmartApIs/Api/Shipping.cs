using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Authentication;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.Shipping;

namespace WalmartApIs.Api;

/// <summary>
/// Rate quotes, label purchase, tracking, and delivery for seller shipments.
/// </summary>
public sealed class Shipping
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Shipping(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Cancel a previously-purchased shipment
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CancelShipmentResponseShipping"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CancelShipment2Error"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Cancels a shipment that has not yet shipped. Cancellation
    /// eligibility is carrier-dependent; refer to the response
    /// cancellation status to confirm.
    /// </remarks>
    public Task<CancelShipmentResponseShipping> CancelShipment2(CancelShipment2Request request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/{shipment-id}/cancel"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            EmptyBody.Instance,
            JsonResponse.Create<CancelShipmentResponseShipping>(),
            CancelShipment2Error.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancel a previously-purchased shipment
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CancelShipmentResponseShipping"/> of <see cref="CancelShipment2Error"/> instance.</returns>
    /// <remarks>
    /// Cancels a shipment that has not yet shipped. Cancellation
    /// eligibility is carrier-dependent; refer to the response
    /// cancellation status to confirm.
    /// </remarks>
    public Task<ApiResult<CancelShipmentResponseShipping, CancelShipment2Error>> CancelShipment2AsResult(CancelShipment2Request request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/{shipment-id}/cancel"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            EmptyBody.Instance,
            JsonResponse.Create<CancelShipmentResponseShipping>(),
            CancelShipment2Error.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List nearby pickup/dropoff access points
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetAccessPointsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetAccessPointsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns access points (pickup and dropoff locations) near the
    /// supplied postal code and country, optionally filtered by access
    /// point type.
    /// </remarks>
    public Task<GetAccessPointsResponse> GetAccessPoints(GetAccessPointsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/access-points"),
            [],
            [
                new Param("accessPointTypes", request.AccessPointTypes),
                new Param("countryCode", request.CountryCode),
                new Param("postalCode", request.PostalCode),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetAccessPointsResponse>(),
            GetAccessPointsError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List nearby pickup/dropoff access points
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetAccessPointsResponse"/> of <see cref="GetAccessPointsError"/> instance.</returns>
    /// <remarks>
    /// Returns access points (pickup and dropoff locations) near the
    /// supplied postal code and country, optionally filtered by access
    /// point type.
    /// </remarks>
    public Task<ApiResult<GetAccessPointsResponse, GetAccessPointsError>> GetAccessPointsAsResult(GetAccessPointsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/access-points"),
            [],
            [
                new Param("accessPointTypes", request.AccessPointTypes),
                new Param("countryCode", request.CountryCode),
                new Param("postalCode", request.PostalCode),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetAccessPointsResponse>(),
            GetAccessPointsError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the JSON Schema for additional carrier/service inputs
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetAdditionalInputsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetAdditionalInputsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns a JSON Schema document describing any
    /// carrier-and-service-specific inputs required to purchase a
    /// shipment for the supplied requestToken + rateId. The schema is
    /// served verbatim and the calling client should validate the
    /// seller's input against it before issuing purchaseShipment.
    /// </remarks>
    public Task<GetAdditionalInputsResponse> GetAdditionalInputs(GetAdditionalInputsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/additional-input-schemas"),
            [],
            [new Param("rateId", request.RateId), new Param("requestToken", request.RequestToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetAdditionalInputsResponse>(),
            GetAdditionalInputsError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the JSON Schema for additional carrier/service inputs
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetAdditionalInputsResponse"/> of <see cref="GetAdditionalInputsError"/> instance.</returns>
    /// <remarks>
    /// Returns a JSON Schema document describing any
    /// carrier-and-service-specific inputs required to purchase a
    /// shipment for the supplied requestToken + rateId. The schema is
    /// served verbatim and the calling client should validate the
    /// seller's input against it before issuing purchaseShipment.
    /// </remarks>
    public Task<ApiResult<GetAdditionalInputsResponse, GetAdditionalInputsError>> GetAdditionalInputsAsResult(GetAdditionalInputsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/additional-input-schemas"),
            [],
            [new Param("rateId", request.RateId), new Param("requestToken", request.RequestToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetAdditionalInputsResponse>(),
            GetAdditionalInputsError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get shipping rate quotes
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetRatesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetRatesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns a list of shipping rate quotes for the given shipment
    /// request. The seller can then call purchaseShipment with the
    /// selected rateId to commit to a label purchase.
    /// </remarks>
    public Task<GetRatesResponse> GetRates(GetRatesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipment-rates"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetRatesResponse>(),
            GetRatesError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get shipping rate quotes
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetRatesResponse"/> of <see cref="GetRatesError"/> instance.</returns>
    /// <remarks>
    /// Returns a list of shipping rate quotes for the given shipment
    /// request. The seller can then call purchaseShipment with the
    /// selected rateId to commit to a label purchase.
    /// </remarks>
    public Task<ApiResult<GetRatesResponse, GetRatesError>> GetRatesAsResult(GetRatesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipment-rates"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GetRatesResponse>(),
            GetRatesError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieve printable documents for a purchased shipment
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetShipmentDocumentsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShipmentDocumentsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the label, customs, and other printable documents
    /// associated with a previously-purchased shipment.
    /// </remarks>
    public Task<GetShipmentDocumentsResponse> GetShipmentDocuments(GetShipmentDocumentsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/{shipment-id}/documents"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [
                new Param("packageClientReferenceId", request.PackageClientReferenceId),
                new Param("format", request.Format),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentDocumentsResponse>(),
            GetShipmentDocumentsError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieve printable documents for a purchased shipment
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetShipmentDocumentsResponse"/> of <see cref="GetShipmentDocumentsError"/> instance.</returns>
    /// <remarks>
    /// Returns the label, customs, and other printable documents
    /// associated with a previously-purchased shipment.
    /// </remarks>
    public Task<ApiResult<GetShipmentDocumentsResponse, GetShipmentDocumentsError>> GetShipmentDocumentsAsResult(GetShipmentDocumentsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/{shipment-id}/documents"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [
                new Param("packageClientReferenceId", request.PackageClientReferenceId),
                new Param("format", request.Format),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentDocumentsResponse>(),
            GetShipmentDocumentsError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get tracking status for a tracked shipment
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetTrackingResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetTrackingError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the current tracking status, event history, and any
    /// proof-of-delivery details for the given trackingId. TNT
    /// resolves carrier internally from the trackingId alone, so
    /// carrierId is optional -- confirmed unnecessary by the TNT/
    /// Vulcan team (STRIDE-TNT-CORE-PACKAGE-SERVICES) 2026-08-19.
    /// When provided, it's used only as a defense-in-depth check
    /// against the resolved carrier; a mismatch surfaces as 404.
    /// </remarks>
    public Task<GetTrackingResponse> GetTracking(GetTrackingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/tracking-events"),
            [],
            [new Param("trackingId", request.TrackingId), new Param("carrierId", request.CarrierId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetTrackingResponse>(),
            GetTrackingError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get tracking status for a tracked shipment
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetTrackingResponse"/> of <see cref="GetTrackingError"/> instance.</returns>
    /// <remarks>
    /// Returns the current tracking status, event history, and any
    /// proof-of-delivery details for the given trackingId. TNT
    /// resolves carrier internally from the trackingId alone, so
    /// carrierId is optional -- confirmed unnecessary by the TNT/
    /// Vulcan team (STRIDE-TNT-CORE-PACKAGE-SERVICES) 2026-08-19.
    /// When provided, it's used only as a defense-in-depth check
    /// against the resolved carrier; a mismatch surfaces as 404.
    /// </remarks>
    public Task<ApiResult<GetTrackingResponse, GetTrackingError>> GetTrackingAsResult(GetTrackingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/tracking-events"),
            [],
            [new Param("trackingId", request.TrackingId), new Param("carrierId", request.CarrierId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetTrackingResponse>(),
            GetTrackingError.Response,
            _auth.SellerAuth.ForScopes("shipping:read"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Quote and purchase a shipment in a single call
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="OneClickShipmentResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="OneClickShipmentError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Convenience endpoint that combines rate quote and purchase into
    /// a single round trip when the seller already knows the desired
    /// service level. Returns the purchased shipment record directly.
    /// </remarks>
    public Task<OneClickShipmentResponse> OneClickShipment(OneClickShipmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/oneClickShipment"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<OneClickShipmentResponse>(),
            OneClickShipmentError.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Quote and purchase a shipment in a single call
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="OneClickShipmentResponse"/> of <see cref="OneClickShipmentError"/> instance.</returns>
    /// <remarks>
    /// Convenience endpoint that combines rate quote and purchase into
    /// a single round trip when the seller already knows the desired
    /// service level. Returns the purchased shipment record directly.
    /// </remarks>
    public Task<ApiResult<OneClickShipmentResponse, OneClickShipmentError>> OneClickShipmentAsResult(OneClickShipmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments/oneClickShipment"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<OneClickShipmentResponse>(),
            OneClickShipmentError.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Purchase a shipping label for a previously-quoted rate
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="PurchaseShipmentResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="PurchaseShipmentError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Purchases the shipping label for the rate selected from a prior
    /// getRates response. Returns the shipment record with label
    /// document references.
    /// </remarks>
    public Task<PurchaseShipmentResponse> PurchaseShipment(PurchaseShipmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<PurchaseShipmentResponse>(),
            PurchaseShipmentError.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Purchase a shipping label for a previously-quoted rate
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="PurchaseShipmentResponse"/> of <see cref="PurchaseShipmentError"/> instance.</returns>
    /// <remarks>
    /// Purchases the shipping label for the rate selected from a prior
    /// getRates response. Returns the shipment record with label
    /// document references.
    /// </remarks>
    public Task<ApiResult<PurchaseShipmentResponse, PurchaseShipmentError>> PurchaseShipmentAsResult(PurchaseShipmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/shipments"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<PurchaseShipmentResponse>(),
            PurchaseShipmentError.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Submit non-delivery report feedback
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SubmitNdrFeedbackError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Submits seller feedback on a non-delivery event for a shipment,
    /// instructing the carrier on how to proceed (return, reattempt,
    /// redirect, etc).
    /// </remarks>
    public Task SubmitNdrFeedback(SubmitNdrFeedbackOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/ndr-feedback"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            SubmitNdrFeedbackError.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Submit non-delivery report feedback
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="SubmitNdrFeedbackError"/> instance.</returns>
    /// <remarks>
    /// Submits seller feedback on a non-delivery event for a shipment,
    /// instructing the carrier on how to proceed (return, reattempt,
    /// redirect, etc).
    /// </remarks>
    public Task<ApiResult<VoidResponse, SubmitNdrFeedbackError>> SubmitNdrFeedbackAsResult(SubmitNdrFeedbackOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/shipping/ndr-feedback"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            SubmitNdrFeedbackError.Response,
            _auth.SellerAuth.ForScopes("shipping:write"),
            requestOptions,
            cancellationToken);
}
