using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.WfsInbound;

namespace WalmartApIs.Api;

public sealed class WfsInbound
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal WfsInbound(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Cancel an inbound plan
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CancelInboundPlanResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CancelInboundPlanError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Cancels an inbound plan when its current status allows cancellation.
    /// </remarks>
    public Task<CancelInboundPlanResponse> CancelInboundPlan(CancelInboundPlanRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/cancel"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            EmptyBody.Instance,
            JsonResponse.Create<CancelInboundPlanResponse>(),
            CancelInboundPlanError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancel an inbound plan
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CancelInboundPlanResponse"/> of <see cref="CancelInboundPlanError"/> instance.</returns>
    /// <remarks>
    /// Cancels an inbound plan when its current status allows cancellation.
    /// </remarks>
    public Task<ApiResult<CancelInboundPlanResponse, CancelInboundPlanError>> CancelInboundPlanAsResult(CancelInboundPlanRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/cancel"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            EmptyBody.Instance,
            JsonResponse.Create<CancelInboundPlanResponse>(),
            CancelInboundPlanError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancels a self-ship appointment for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CancelSelfShipAppointmentResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CancelSelfShipAppointmentError"/> when the server returns an error response.</exception>
    public Task<CancelSelfShipAppointmentResponse> CancelSelfShipAppointment(CancelSelfShipAppointmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-cancel"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CancelSelfShipAppointmentResponse>(),
            CancelSelfShipAppointmentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancels a self-ship appointment for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CancelSelfShipAppointmentResponse"/> of <see cref="CancelSelfShipAppointmentError"/> instance.</returns>
    public Task<ApiResult<CancelSelfShipAppointmentResponse, CancelSelfShipAppointmentError>> CancelSelfShipAppointmentAsResult(CancelSelfShipAppointmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-cancel"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CancelSelfShipAppointmentResponse>(),
            CancelSelfShipAppointmentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms the delivery window option for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ConfirmDeliveryWindowOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ConfirmDeliveryWindowOptionsError"/> when the server returns an error response.</exception>
    public Task<ConfirmDeliveryWindowOptionsResponse> ConfirmDeliveryWindowOptions(ConfirmDeliveryWindowOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options/{delivery-window-option-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("delivery-window-option-id", request.DeliveryWindowOptionId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmDeliveryWindowOptionsResponse>(),
            ConfirmDeliveryWindowOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms the delivery window option for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ConfirmDeliveryWindowOptionsResponse"/> of <see cref="ConfirmDeliveryWindowOptionsError"/> instance.</returns>
    public Task<ApiResult<ConfirmDeliveryWindowOptionsResponse, ConfirmDeliveryWindowOptionsError>> ConfirmDeliveryWindowOptionsAsResult(ConfirmDeliveryWindowOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options/{delivery-window-option-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("delivery-window-option-id", request.DeliveryWindowOptionId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmDeliveryWindowOptionsResponse>(),
            ConfirmDeliveryWindowOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms the packing option for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ConfirmPackingOptionResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ConfirmPackingOptionError"/> when the server returns an error response.</exception>
    public Task<ConfirmPackingOptionResponse> ConfirmPackingOption(ConfirmPackingOptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("packing-option-id", request.PackingOptionId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmPackingOptionResponse>(),
            ConfirmPackingOptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms the packing option for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ConfirmPackingOptionResponse"/> of <see cref="ConfirmPackingOptionError"/> instance.</returns>
    public Task<ApiResult<ConfirmPackingOptionResponse, ConfirmPackingOptionError>> ConfirmPackingOptionAsResult(ConfirmPackingOptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("packing-option-id", request.PackingOptionId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmPackingOptionResponse>(),
            ConfirmPackingOptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms a placement option for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ConfirmPlacementOptionResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ConfirmPlacementOptionError"/> when the server returns an error response.</exception>
    public Task<ConfirmPlacementOptionResponse> ConfirmPlacementOption(ConfirmPlacementOptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("placement-option-id", request.PlacementOptionId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmPlacementOptionResponse>(),
            ConfirmPlacementOptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms a placement option for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ConfirmPlacementOptionResponse"/> of <see cref="ConfirmPlacementOptionError"/> instance.</returns>
    public Task<ApiResult<ConfirmPlacementOptionResponse, ConfirmPlacementOptionError>> ConfirmPlacementOptionAsResult(ConfirmPlacementOptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("placement-option-id", request.PlacementOptionId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmPlacementOptionResponse>(),
            ConfirmPlacementOptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms a shipment content update preview and applies the changes to the shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ConfirmShipmentContentUpdatePreviewResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ConfirmShipmentContentUpdatePreviewError"/> when the server returns an error response.</exception>
    public Task<ConfirmShipmentContentUpdatePreviewResponse> ConfirmShipmentContentUpdatePreview(ConfirmShipmentContentUpdatePreviewRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("content-update-preview-id", request.ContentUpdatePreviewId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmShipmentContentUpdatePreviewResponse>(),
            ConfirmShipmentContentUpdatePreviewError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms a shipment content update preview and applies the changes to the shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ConfirmShipmentContentUpdatePreviewResponse"/> of <see cref="ConfirmShipmentContentUpdatePreviewError"/> instance.</returns>
    public Task<ApiResult<ConfirmShipmentContentUpdatePreviewResponse, ConfirmShipmentContentUpdatePreviewError>> ConfirmShipmentContentUpdatePreviewAsResult(ConfirmShipmentContentUpdatePreviewRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("content-update-preview-id", request.ContentUpdatePreviewId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<ConfirmShipmentContentUpdatePreviewResponse>(),
            ConfirmShipmentContentUpdatePreviewError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms the transportation options for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ConfirmTransportationOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ConfirmTransportationOptionsError"/> when the server returns an error response.</exception>
    public Task<ConfirmTransportationOptionsResponse> ConfirmTransportationOptions(ConfirmTransportationOptionsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ConfirmTransportationOptionsResponse>(),
            ConfirmTransportationOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms the transportation options for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ConfirmTransportationOptionsResponse"/> of <see cref="ConfirmTransportationOptionsError"/> instance.</returns>
    public Task<ApiResult<ConfirmTransportationOptionsResponse, ConfirmTransportationOptionsError>> ConfirmTransportationOptionsAsResult(ConfirmTransportationOptionsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ConfirmTransportationOptionsResponse>(),
            ConfirmTransportationOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create an inbound plan
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CreateInboundPlanResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateInboundPlanError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Creates an inbound plan for items to be shipped to Walmart fulfillment centers.
    /// </remarks>
    public Task<CreateInboundPlanResponse> CreateInboundPlan(CreateInboundPlanOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateInboundPlanResponse>(),
            CreateInboundPlanError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create an inbound plan
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CreateInboundPlanResponse"/> of <see cref="CreateInboundPlanError"/> instance.</returns>
    /// <remarks>
    /// Creates an inbound plan for items to be shipped to Walmart fulfillment centers.
    /// </remarks>
    public Task<ApiResult<CreateInboundPlanResponse, CreateInboundPlanError>> CreateInboundPlanAsResult(CreateInboundPlanOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateInboundPlanResponse>(),
            CreateInboundPlanError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Creates item labels for a given list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CreateMarketplaceItemLabelsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateMarketplaceItemLabelsError"/> when the server returns an error response.</exception>
    public Task<CreateMarketplaceItemLabelsResponse> CreateMarketplaceItemLabels(CreateMarketplaceItemLabelsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/labels"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateMarketplaceItemLabelsResponse>(),
            CreateMarketplaceItemLabelsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Creates item labels for a given list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CreateMarketplaceItemLabelsResponse"/> of <see cref="CreateMarketplaceItemLabelsError"/> instance.</returns>
    public Task<ApiResult<CreateMarketplaceItemLabelsResponse, CreateMarketplaceItemLabelsError>> CreateMarketplaceItemLabelsAsResult(CreateMarketplaceItemLabelsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/labels"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CreateMarketplaceItemLabelsResponse>(),
            CreateMarketplaceItemLabelsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates delivery window options for a given shipment. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GenerateDeliveryWindowOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GenerateDeliveryWindowOptionsError"/> when the server returns an error response.</exception>
    public Task<GenerateDeliveryWindowOptionsResponse> GenerateDeliveryWindowOptions(GenerateDeliveryWindowOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("scac", request.Scac)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<GenerateDeliveryWindowOptionsResponse>(),
            GenerateDeliveryWindowOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates delivery window options for a given shipment. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GenerateDeliveryWindowOptionsResponse"/> of <see cref="GenerateDeliveryWindowOptionsError"/> instance.</returns>
    public Task<ApiResult<GenerateDeliveryWindowOptionsResponse, GenerateDeliveryWindowOptionsError>> GenerateDeliveryWindowOptionsAsResult(GenerateDeliveryWindowOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("scac", request.Scac)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<GenerateDeliveryWindowOptionsResponse>(),
            GenerateDeliveryWindowOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates packing options for an inbound plan. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GeneratePackingOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GeneratePackingOptionsError"/> when the server returns an error response.</exception>
    public Task<GeneratePackingOptionsResponse> GeneratePackingOptions(GeneratePackingOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/packing-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<GeneratePackingOptionsResponse>(),
            GeneratePackingOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates packing options for an inbound plan. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GeneratePackingOptionsResponse"/> of <see cref="GeneratePackingOptionsError"/> instance.</returns>
    public Task<ApiResult<GeneratePackingOptionsResponse, GeneratePackingOptionsError>> GeneratePackingOptionsAsResult(GeneratePackingOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/packing-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            EmptyBody.Instance,
            JsonResponse.Create<GeneratePackingOptionsResponse>(),
            GeneratePackingOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates placement options for an inbound plan. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GeneratePlacementOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GeneratePlacementOptionsError"/> when the server returns an error response.</exception>
    public Task<GeneratePlacementOptionsResponse> GeneratePlacementOptions(GeneratePlacementOptionsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/placement-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GeneratePlacementOptionsResponse>(),
            GeneratePlacementOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates placement options for an inbound plan. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GeneratePlacementOptionsResponse"/> of <see cref="GeneratePlacementOptionsError"/> instance.</returns>
    public Task<ApiResult<GeneratePlacementOptionsResponse, GeneratePlacementOptionsError>> GeneratePlacementOptionsAsResult(GeneratePlacementOptionsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/placement-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GeneratePlacementOptionsResponse>(),
            GeneratePlacementOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates a list of self-ship appointment slots for a given shipment. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GenerateSelfShipAppointmentSlotsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GenerateSelfShipAppointmentSlotsError"/> when the server returns an error response.</exception>
    public Task<GenerateSelfShipAppointmentSlotsResponse> GenerateSelfShipAppointmentSlots(GenerateSelfShipAppointmentSlotsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GenerateSelfShipAppointmentSlotsResponse>(),
            GenerateSelfShipAppointmentSlotsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates a list of self-ship appointment slots for a given shipment. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GenerateSelfShipAppointmentSlotsResponse"/> of <see cref="GenerateSelfShipAppointmentSlotsError"/> instance.</returns>
    public Task<ApiResult<GenerateSelfShipAppointmentSlotsResponse, GenerateSelfShipAppointmentSlotsError>> GenerateSelfShipAppointmentSlotsAsResult(GenerateSelfShipAppointmentSlotsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GenerateSelfShipAppointmentSlotsResponse>(),
            GenerateSelfShipAppointmentSlotsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates content update previews for a given shipment and set of intended updates.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GenerateShipmentContentUpdatePreviewsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GenerateShipmentContentUpdatePreviewsError"/> when the server returns an error response.</exception>
    public Task<GenerateShipmentContentUpdatePreviewsResponse> GenerateShipmentContentUpdatePreviews(GenerateShipmentContentUpdatePreviewsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GenerateShipmentContentUpdatePreviewsResponse>(),
            GenerateShipmentContentUpdatePreviewsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates content update previews for a given shipment and set of intended updates.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GenerateShipmentContentUpdatePreviewsResponse"/> of <see cref="GenerateShipmentContentUpdatePreviewsError"/> instance.</returns>
    public Task<ApiResult<GenerateShipmentContentUpdatePreviewsResponse, GenerateShipmentContentUpdatePreviewsError>> GenerateShipmentContentUpdatePreviewsAsResult(GenerateShipmentContentUpdatePreviewsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GenerateShipmentContentUpdatePreviewsResponse>(),
            GenerateShipmentContentUpdatePreviewsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates transportation options for a placement option. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GenerateTransportationOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GenerateTransportationOptionsError"/> when the server returns an error response.</exception>
    public Task<GenerateTransportationOptionsResponse> GenerateTransportationOptions(GenerateTransportationOptionsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/transportation-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GenerateTransportationOptionsResponse>(),
            GenerateTransportationOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Generates transportation options for a placement option. This is an asynchronous operation.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GenerateTransportationOptionsResponse"/> of <see cref="GenerateTransportationOptionsError"/> instance.</returns>
    public Task<ApiResult<GenerateTransportationOptionsResponse, GenerateTransportationOptionsError>> GenerateTransportationOptionsAsResult(GenerateTransportationOptionsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/transportation-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<GenerateTransportationOptionsResponse>(),
            GenerateTransportationOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a short-lived download URL for a shipment's bill of lading.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetBillOfLadingResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetBillOfLadingError"/> when the server returns an error response.</exception>
    public Task<GetBillOfLadingResponse> GetBillOfLading(GetBillOfLadingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments/{shipment-id}/bill-of-lading"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetBillOfLadingResponse>(),
            GetBillOfLadingError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a short-lived download URL for a shipment's bill of lading.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetBillOfLadingResponse"/> of <see cref="GetBillOfLadingError"/> instance.</returns>
    public Task<ApiResult<GetBillOfLadingResponse, GetBillOfLadingError>> GetBillOfLadingAsResult(GetBillOfLadingRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments/{shipment-id}/bill-of-lading"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetBillOfLadingResponse>(),
            GetBillOfLadingError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the delivery challan document for a given shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetDeliveryChallanDocumentResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetDeliveryChallanDocumentError"/> when the server returns an error response.</exception>
    public Task<GetDeliveryChallanDocumentResponse> GetDeliveryChallanDocument(GetDeliveryChallanDocumentRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-challan-document"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetDeliveryChallanDocumentResponse>(),
            GetDeliveryChallanDocumentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the delivery challan document for a given shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetDeliveryChallanDocumentResponse"/> of <see cref="GetDeliveryChallanDocumentError"/> instance.</returns>
    public Task<ApiResult<GetDeliveryChallanDocumentResponse, GetDeliveryChallanDocumentError>> GetDeliveryChallanDocumentAsResult(GetDeliveryChallanDocumentRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-challan-document"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetDeliveryChallanDocumentResponse>(),
            GetDeliveryChallanDocumentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get inbound operation status
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CommonInboundOperationStatus"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetInboundOperationStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves the status of an inbound plan operation, such as creating or canceling a plan.
    /// </remarks>
    public Task<CommonInboundOperationStatus> GetInboundOperationStatus(GetInboundOperationStatusRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/operations/{operation-id}"),
            [new TemplateParam("operation-id", request.OperationId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<CommonInboundOperationStatus>(),
            GetInboundOperationStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get inbound operation status
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CommonInboundOperationStatus"/> of <see cref="GetInboundOperationStatusError"/> instance.</returns>
    /// <remarks>
    /// Retrieves the status of an inbound plan operation, such as creating or canceling a plan.
    /// </remarks>
    public Task<ApiResult<CommonInboundOperationStatus, GetInboundOperationStatusError>> GetInboundOperationStatusAsResult(GetInboundOperationStatusRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/operations/{operation-id}"),
            [new TemplateParam("operation-id", request.OperationId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<CommonInboundOperationStatus>(),
            GetInboundOperationStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an inbound plan
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="InboundPlan"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetInboundPlanError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves the details of an inbound plan.
    /// </remarks>
    public Task<InboundPlan> GetInboundPlan(GetInboundPlanRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<InboundPlan>(),
            GetInboundPlanError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an inbound plan
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="InboundPlan"/> of <see cref="GetInboundPlanError"/> instance.</returns>
    /// <remarks>
    /// Retrieves the details of an inbound plan.
    /// </remarks>
    public Task<ApiResult<InboundPlan, GetInboundPlanError>> GetInboundPlanAsResult(GetInboundPlanRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<InboundPlan>(),
            GetInboundPlanError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an item eligibility preview
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetItemEligibilityPreviewResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetItemEligibilityPreviewError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Checks whether an item is eligible for the specified program.
    /// </remarks>
    public Task<GetItemEligibilityPreviewResponse> GetItemEligibilityPreview(GetItemEligibilityPreviewRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/eligibility/item-preview"),
            [],
            [
                new Param("itemId", request.ItemId),
                new Param("program", request.Program),
                new Param("marketplaceIds", request.MarketplaceIds),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetItemEligibilityPreviewResponse>(),
            GetItemEligibilityPreviewError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an item eligibility preview
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetItemEligibilityPreviewResponse"/> of <see cref="GetItemEligibilityPreviewError"/> instance.</returns>
    /// <remarks>
    /// Checks whether an item is eligible for the specified program.
    /// </remarks>
    public Task<ApiResult<GetItemEligibilityPreviewResponse, GetItemEligibilityPreviewError>> GetItemEligibilityPreviewAsResult(GetItemEligibilityPreviewRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/eligibility/item-preview"),
            [],
            [
                new Param("itemId", request.ItemId),
                new Param("program", request.Program),
                new Param("marketplaceIds", request.MarketplaceIds),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetItemEligibilityPreviewResponse>(),
            GetItemEligibilityPreviewError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a short-lived download URL for a shipment's package/pallet labels.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetLabelsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetLabelsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns package/pallet labels for faster and more accurate shipment processing at the Walmart fulfillment center.
    /// </remarks>
    public Task<GetLabelsResponse> GetLabels(GetLabelsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments/{shipment-id}/labels"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [
                new Param("pageType", request.PageType),
                new Param("labelType", request.LabelType),
                new Param("pageSize", request.PageSize),
                new Param("pageStartIndex", request.PageStartIndex),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetLabelsResponse>(),
            GetLabelsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a short-lived download URL for a shipment's package/pallet labels.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetLabelsResponse"/> of <see cref="GetLabelsError"/> instance.</returns>
    /// <remarks>
    /// Returns package/pallet labels for faster and more accurate shipment processing at the Walmart fulfillment center.
    /// </remarks>
    public Task<ApiResult<GetLabelsResponse, GetLabelsError>> GetLabelsAsResult(GetLabelsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments/{shipment-id}/labels"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [
                new Param("pageType", request.PageType),
                new Param("labelType", request.LabelType),
                new Param("pageSize", request.PageSize),
                new Param("pageStartIndex", request.PageStartIndex),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetLabelsResponse>(),
            GetLabelsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns prep instructions for a list of seller SKUs or ASINs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetPrepInstructionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetPrepInstructionsError"/> when the server returns an error response.</exception>
    public Task<GetPrepInstructionsResponse> GetPrepInstructions(GetPrepInstructionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/prep-instructions"),
            [],
            [
                new Param("shipToCountryCode", request.ShipToCountryCode),
                new Param("sellerSkuList", request.SellerSkuList),
                new Param("asinList", request.AsinList),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetPrepInstructionsResponse>(),
            GetPrepInstructionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns prep instructions for a list of seller SKUs or ASINs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetPrepInstructionsResponse"/> of <see cref="GetPrepInstructionsError"/> instance.</returns>
    public Task<ApiResult<GetPrepInstructionsResponse, GetPrepInstructionsError>> GetPrepInstructionsAsResult(GetPrepInstructionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/prep-instructions"),
            [],
            [
                new Param("shipToCountryCode", request.ShipToCountryCode),
                new Param("sellerSkuList", request.SellerSkuList),
                new Param("asinList", request.AsinList),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetPrepInstructionsResponse>(),
            GetPrepInstructionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of self-ship appointment slots for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetSelfShipAppointmentSlotsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetSelfShipAppointmentSlotsError"/> when the server returns an error response.</exception>
    public Task<GetSelfShipAppointmentSlotsResponse> GetSelfShipAppointmentSlots(GetSelfShipAppointmentSlotsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetSelfShipAppointmentSlotsResponse>(),
            GetSelfShipAppointmentSlotsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of self-ship appointment slots for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetSelfShipAppointmentSlotsResponse"/> of <see cref="GetSelfShipAppointmentSlotsError"/> instance.</returns>
    public Task<ApiResult<GetSelfShipAppointmentSlotsResponse, GetSelfShipAppointmentSlotsError>> GetSelfShipAppointmentSlotsAsResult(GetSelfShipAppointmentSlotsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetSelfShipAppointmentSlotsResponse>(),
            GetSelfShipAppointmentSlotsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides the full details of a shipment within an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CommonShipment"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShipmentError"/> when the server returns an error response.</exception>
    public Task<CommonShipment> GetShipment(GetShipmentRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<CommonShipment>(),
            GetShipmentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides the full details of a shipment within an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CommonShipment"/> of <see cref="GetShipmentError"/> instance.</returns>
    public Task<ApiResult<CommonShipment, GetShipmentError>> GetShipmentAsResult(GetShipmentRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<CommonShipment>(),
            GetShipmentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves the full details of a specific content update preview.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CommonContentUpdatePreview"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShipmentContentUpdatePreviewError"/> when the server returns an error response.</exception>
    public Task<CommonContentUpdatePreview> GetShipmentContentUpdatePreview(GetShipmentContentUpdatePreviewRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("content-update-preview-id", request.ContentUpdatePreviewId),
            ],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<CommonContentUpdatePreview>(),
            GetShipmentContentUpdatePreviewError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves the full details of a specific content update preview.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CommonContentUpdatePreview"/> of <see cref="GetShipmentContentUpdatePreviewError"/> instance.</returns>
    public Task<ApiResult<CommonContentUpdatePreview, GetShipmentContentUpdatePreviewError>> GetShipmentContentUpdatePreviewAsResult(GetShipmentContentUpdatePreviewRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("content-update-preview-id", request.ContentUpdatePreviewId),
            ],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<CommonContentUpdatePreview>(),
            GetShipmentContentUpdatePreviewError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a seller's shipment items matching the provided date-range filter.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetShipmentItemsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShipmentItemsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike <c>getShipmentItemsByShipmentId</c> and <c>listShipmentItems</c>, this op is NOT shipment- or plan-scoped -- it searches item rows across ALL of a seller's shipments, date- filtered. Field naming deliberately uses the Amazon SP-API-parity names <c>sellerSku</c>/ <c>fulfillmentNetworkSKU</c> (per explicit mapping instructions) rather than the <c>msku</c>/<c>fnsku</c> shorthand its shipment-/plan-scoped siblings settled on -- this is a genuinely new v4 response shape with no naming precedent of its own to preserve.
    /// </remarks>
    public Task<GetShipmentItemsResponse> GetShipmentItems(GetShipmentItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipment-items"),
            [],
            [
                new Param("dateRangeFilter", request.DateRangeFilter),
                new Param("dateRangeValue", request.DateRangeValue),
                new Param("pageSize", request.PageSize),
                new Param("paginationToken", request.PaginationToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentItemsResponse>(),
            GetShipmentItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a seller's shipment items matching the provided date-range filter.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetShipmentItemsResponse"/> of <see cref="GetShipmentItemsError"/> instance.</returns>
    /// <remarks>
    /// : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike <c>getShipmentItemsByShipmentId</c> and <c>listShipmentItems</c>, this op is NOT shipment- or plan-scoped -- it searches item rows across ALL of a seller's shipments, date- filtered. Field naming deliberately uses the Amazon SP-API-parity names <c>sellerSku</c>/ <c>fulfillmentNetworkSKU</c> (per explicit mapping instructions) rather than the <c>msku</c>/<c>fnsku</c> shorthand its shipment-/plan-scoped siblings settled on -- this is a genuinely new v4 response shape with no naming precedent of its own to preserve.
    /// </remarks>
    public Task<ApiResult<GetShipmentItemsResponse, GetShipmentItemsError>> GetShipmentItemsAsResult(GetShipmentItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipment-items"),
            [],
            [
                new Param("dateRangeFilter", request.DateRangeFilter),
                new Param("dateRangeValue", request.DateRangeValue),
                new Param("pageSize", request.PageSize),
                new Param("paginationToken", request.PaginationToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentItemsResponse>(),
            GetShipmentItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a paginated list of items in a confirmed inbound shipment, looked up directly by shipment identifier.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetShipmentItemsByShipmentIdResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShipmentItemsByShipmentIdError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike listShipmentItems, this op is NOT inboundPlan-scoped -- it reads a CONFIRMED shipment directly by shipmentId (the upstream shipmentRefId / externalReferenceId), with no draft-lookup fallback.
    /// </remarks>
    public Task<GetShipmentItemsByShipmentIdResponse> GetShipmentItemsByShipmentId(GetShipmentItemsByShipmentIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments/{shipment-id}/items"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentItemsByShipmentIdResponse>(),
            GetShipmentItemsByShipmentIdError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a paginated list of items in a confirmed inbound shipment, looked up directly by shipment identifier.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetShipmentItemsByShipmentIdResponse"/> of <see cref="GetShipmentItemsByShipmentIdError"/> instance.</returns>
    /// <remarks>
    /// : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike listShipmentItems, this op is NOT inboundPlan-scoped -- it reads a CONFIRMED shipment directly by shipmentId (the upstream shipmentRefId / externalReferenceId), with no draft-lookup fallback.
    /// </remarks>
    public Task<ApiResult<GetShipmentItemsByShipmentIdResponse, GetShipmentItemsByShipmentIdError>> GetShipmentItemsByShipmentIdAsResult(GetShipmentItemsByShipmentIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments/{shipment-id}/items"),
            [new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentItemsByShipmentIdResponse>(),
            GetShipmentItemsByShipmentIdError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a seller's shipments matching the provided filters.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetShipmentsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetShipmentsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike every shipment op above, this is NOT plan- or shipment-scoped -- it searches across ALL of a seller's shipments. Behavior is driven by <c>queryType</c>:
    ///   - <c>SHIPMENT</c>: requires exactly one of <c>shipmentIdList</c> or <c>shipmentStatusList</c> (never
    ///     both, never neither -- , tightened to match an upstream spec update).
    ///   - <c>DATE_RANGE</c>: requires <c>lastUpdatedAfter</c> (<c>lastUpdatedBefore</c> is optional);
    ///     <c>shipmentStatusList</c> may be supplied as an additional filter.
    ///   - <c>NEXT_TOKEN</c>: requires <c>paginationToken</c> (the value returned in a previous response's
    ///     <c>pagination.nextToken</c>) to fetch the next page of the SAME query; resend the original
    ///     <c>shipmentIdList</c>/<c>shipmentStatusList</c>/<c>lastUpdatedAfter</c>/<c>lastUpdatedBefore</c> filters,
    ///     since <c>paginationToken</c> only encodes the paging cursor, not the filters themselves.
    /// </remarks>
    public Task<GetShipmentsResponse> GetShipments(GetShipmentsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments"),
            [],
            [
                new Param("queryType", request.QueryType),
                new Param("shipmentIdList", request.ShipmentIdList, SerializationFormat.Csv),
                new Param("shipmentStatusList", request.ShipmentStatusList, SerializationFormat.Csv),
                new Param("lastUpdatedAfter", request.LastUpdatedAfter),
                new Param("lastUpdatedBefore", request.LastUpdatedBefore),
                new Param("paginationToken", request.PaginationToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentsResponse>(),
            GetShipmentsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a seller's shipments matching the provided filters.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetShipmentsResponse"/> of <see cref="GetShipmentsError"/> instance.</returns>
    /// <remarks>
    /// : net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike every shipment op above, this is NOT plan- or shipment-scoped -- it searches across ALL of a seller's shipments. Behavior is driven by <c>queryType</c>:
    ///   - <c>SHIPMENT</c>: requires exactly one of <c>shipmentIdList</c> or <c>shipmentStatusList</c> (never
    ///     both, never neither -- , tightened to match an upstream spec update).
    ///   - <c>DATE_RANGE</c>: requires <c>lastUpdatedAfter</c> (<c>lastUpdatedBefore</c> is optional);
    ///     <c>shipmentStatusList</c> may be supplied as an additional filter.
    ///   - <c>NEXT_TOKEN</c>: requires <c>paginationToken</c> (the value returned in a previous response's
    ///     <c>pagination.nextToken</c>) to fetch the next page of the SAME query; resend the original
    ///     <c>shipmentIdList</c>/<c>shipmentStatusList</c>/<c>lastUpdatedAfter</c>/<c>lastUpdatedBefore</c> filters,
    ///     since <c>paginationToken</c> only encodes the paging cursor, not the filters themselves.
    /// </remarks>
    public Task<ApiResult<GetShipmentsResponse, GetShipmentsError>> GetShipmentsAsResult(GetShipmentsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/shipments"),
            [],
            [
                new Param("queryType", request.QueryType),
                new Param("shipmentIdList", request.ShipmentIdList, SerializationFormat.Csv),
                new Param("shipmentStatusList", request.ShipmentStatusList, SerializationFormat.Csv),
                new Param("lastUpdatedAfter", request.LastUpdatedAfter),
                new Param("lastUpdatedBefore", request.LastUpdatedBefore),
                new Param("paginationToken", request.PaginationToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetShipmentsResponse>(),
            GetShipmentsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a paginated list of delivery window options for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListDeliveryWindowOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListDeliveryWindowOptionsError"/> when the server returns an error response.</exception>
    public Task<ListDeliveryWindowOptionsResponse> ListDeliveryWindowOptions(ListDeliveryWindowOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListDeliveryWindowOptionsResponse>(),
            ListDeliveryWindowOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a paginated list of delivery window options for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListDeliveryWindowOptionsResponse"/> of <see cref="ListDeliveryWindowOptionsError"/> instance.</returns>
    public Task<ApiResult<ListDeliveryWindowOptionsResponse, ListDeliveryWindowOptionsError>> ListDeliveryWindowOptionsAsResult(ListDeliveryWindowOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListDeliveryWindowOptionsResponse>(),
            ListDeliveryWindowOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List inbound plan boxes
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListInboundPlanBoxesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListInboundPlanBoxesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves a paginated list of shipping boxes included in an inbound plan.
    /// </remarks>
    public Task<ListInboundPlanBoxesResponse> ListInboundPlanBoxes(ListInboundPlanBoxesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/boxes"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlanBoxesResponse>(),
            ListInboundPlanBoxesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List inbound plan boxes
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListInboundPlanBoxesResponse"/> of <see cref="ListInboundPlanBoxesError"/> instance.</returns>
    /// <remarks>
    /// Retrieves a paginated list of shipping boxes included in an inbound plan.
    /// </remarks>
    public Task<ApiResult<ListInboundPlanBoxesResponse, ListInboundPlanBoxesError>> ListInboundPlanBoxesAsResult(ListInboundPlanBoxesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/boxes"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlanBoxesResponse>(),
            ListInboundPlanBoxesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List inbound plan items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListInboundPlanItemsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListInboundPlanItemsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves a paginated list of items in an inbound plan.
    /// </remarks>
    public Task<ListInboundPlanItemsResponse> ListInboundPlanItems(ListInboundPlanItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/items"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlanItemsResponse>(),
            ListInboundPlanItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List inbound plan items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListInboundPlanItemsResponse"/> of <see cref="ListInboundPlanItemsError"/> instance.</returns>
    /// <remarks>
    /// Retrieves a paginated list of items in an inbound plan.
    /// </remarks>
    public Task<ApiResult<ListInboundPlanItemsResponse, ListInboundPlanItemsError>> ListInboundPlanItemsAsResult(ListInboundPlanItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/items"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlanItemsResponse>(),
            ListInboundPlanItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of pallet packages in an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListInboundPlanPalletsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListInboundPlanPalletsError"/> when the server returns an error response.</exception>
    public Task<ListInboundPlanPalletsResponse> ListInboundPlanPallets(ListInboundPlanPalletsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/pallets"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlanPalletsResponse>(),
            ListInboundPlanPalletsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of pallet packages in an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListInboundPlanPalletsResponse"/> of <see cref="ListInboundPlanPalletsError"/> instance.</returns>
    public Task<ApiResult<ListInboundPlanPalletsResponse, ListInboundPlanPalletsError>> ListInboundPlanPalletsAsResult(ListInboundPlanPalletsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/pallets"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlanPalletsResponse>(),
            ListInboundPlanPalletsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List inbound plans
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListInboundPlansResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListInboundPlansError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves a paginated list of inbound plans. Filter by status, sort the results, and use <c>paginationToken</c> to retrieve subsequent pages.
    /// </remarks>
    public Task<ListInboundPlansResponse> ListInboundPlans(ListInboundPlansRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans"),
            [],
            [
                new Param("pageSize", request.PageSize),
                new Param("paginationToken", request.PaginationToken),
                new Param("status", request.Status),
                new Param("sortBy", request.SortBy),
                new Param("sortOrder", request.SortOrder),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlansResponse>(),
            ListInboundPlansError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List inbound plans
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListInboundPlansResponse"/> of <see cref="ListInboundPlansError"/> instance.</returns>
    /// <remarks>
    /// Retrieves a paginated list of inbound plans. Filter by status, sort the results, and use <c>paginationToken</c> to retrieve subsequent pages.
    /// </remarks>
    public Task<ApiResult<ListInboundPlansResponse, ListInboundPlansError>> ListInboundPlansAsResult(ListInboundPlansRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans"),
            [],
            [
                new Param("pageSize", request.PageSize),
                new Param("paginationToken", request.PaginationToken),
                new Param("status", request.Status),
                new Param("sortBy", request.SortBy),
                new Param("sortOrder", request.SortOrder),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListInboundPlansResponse>(),
            ListInboundPlansError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List compliance details for a given list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListItemComplianceDetailsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListItemComplianceDetailsError"/> when the server returns an error response.</exception>
    public Task<ListItemComplianceDetailsResponse> ListItemComplianceDetails(ListItemComplianceDetailsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/compliance"),
            [],
            [new Param("mskus", request.Mskus), new Param("marketplaceId", request.MarketplaceId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListItemComplianceDetailsResponse>(),
            ListItemComplianceDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// List compliance details for a given list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListItemComplianceDetailsResponse"/> of <see cref="ListItemComplianceDetailsError"/> instance.</returns>
    public Task<ApiResult<ListItemComplianceDetailsResponse, ListItemComplianceDetailsError>> ListItemComplianceDetailsAsResult(ListItemComplianceDetailsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/compliance"),
            [],
            [new Param("mskus", request.Mskus), new Param("marketplaceId", request.MarketplaceId)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListItemComplianceDetailsResponse>(),
            ListItemComplianceDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a page of boxes in a given packing group.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListPackingGroupBoxesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListPackingGroupBoxesError"/> when the server returns an error response.</exception>
    public Task<ListPackingGroupBoxesResponse> ListPackingGroupBoxes(ListPackingGroupBoxesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/boxes"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("packing-group-id", request.PackingGroupId),
            ],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPackingGroupBoxesResponse>(),
            ListPackingGroupBoxesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a page of boxes in a given packing group.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListPackingGroupBoxesResponse"/> of <see cref="ListPackingGroupBoxesError"/> instance.</returns>
    public Task<ApiResult<ListPackingGroupBoxesResponse, ListPackingGroupBoxesError>> ListPackingGroupBoxesAsResult(ListPackingGroupBoxesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/boxes"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("packing-group-id", request.PackingGroupId),
            ],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPackingGroupBoxesResponse>(),
            ListPackingGroupBoxesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a page of items in a given packing group.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListPackingGroupItemsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListPackingGroupItemsError"/> when the server returns an error response.</exception>
    public Task<ListPackingGroupItemsResponse> ListPackingGroupItems(ListPackingGroupItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("packing-group-id", request.PackingGroupId),
            ],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPackingGroupItemsResponse>(),
            ListPackingGroupItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a page of items in a given packing group.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListPackingGroupItemsResponse"/> of <see cref="ListPackingGroupItemsError"/> instance.</returns>
    public Task<ApiResult<ListPackingGroupItemsResponse, ListPackingGroupItemsError>> ListPackingGroupItemsAsResult(ListPackingGroupItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("packing-group-id", request.PackingGroupId),
            ],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPackingGroupItemsResponse>(),
            ListPackingGroupItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of packing options for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListPackingOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListPackingOptionsError"/> when the server returns an error response.</exception>
    public Task<ListPackingOptionsResponse> ListPackingOptions(ListPackingOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/packing-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPackingOptionsResponse>(),
            ListPackingOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of packing options for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListPackingOptionsResponse"/> of <see cref="ListPackingOptionsError"/> instance.</returns>
    public Task<ApiResult<ListPackingOptionsResponse, ListPackingOptionsError>> ListPackingOptionsAsResult(ListPackingOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/packing-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPackingOptionsResponse>(),
            ListPackingOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of placement options for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListPlacementOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListPlacementOptionsError"/> when the server returns an error response.</exception>
    public Task<ListPlacementOptionsResponse> ListPlacementOptions(ListPlacementOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/placement-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPlacementOptionsResponse>(),
            ListPlacementOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of placement options for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListPlacementOptionsResponse"/> of <see cref="ListPlacementOptionsError"/> instance.</returns>
    public Task<ApiResult<ListPlacementOptionsResponse, ListPlacementOptionsError>> ListPlacementOptionsAsResult(ListPlacementOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/placement-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPlacementOptionsResponse>(),
            ListPlacementOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns prep details for a list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListPrepDetailsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListPrepDetailsError"/> when the server returns an error response.</exception>
    public Task<ListPrepDetailsResponse> ListPrepDetails(ListPrepDetailsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/prep-details"),
            [],
            [new Param("marketplaceId", request.MarketplaceId), new Param("mskus", request.Mskus)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPrepDetailsResponse>(),
            ListPrepDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns prep details for a list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListPrepDetailsResponse"/> of <see cref="ListPrepDetailsError"/> instance.</returns>
    public Task<ApiResult<ListPrepDetailsResponse, ListPrepDetailsError>> ListPrepDetailsAsResult(ListPrepDetailsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/prep-details"),
            [],
            [new Param("marketplaceId", request.MarketplaceId), new Param("mskus", request.Mskus)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListPrepDetailsResponse>(),
            ListPrepDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of box packages in a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListShipmentBoxesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListShipmentBoxesError"/> when the server returns an error response.</exception>
    public Task<ListShipmentBoxesResponse> ListShipmentBoxes(ListShipmentBoxesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentBoxesResponse>(),
            ListShipmentBoxesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of box packages in a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListShipmentBoxesResponse"/> of <see cref="ListShipmentBoxesError"/> instance.</returns>
    public Task<ApiResult<ListShipmentBoxesResponse, ListShipmentBoxesError>> ListShipmentBoxesAsResult(ListShipmentBoxesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentBoxesResponse>(),
            ListShipmentBoxesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a paginated list of content update previews for a given shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListShipmentContentUpdatePreviewsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListShipmentContentUpdatePreviewsError"/> when the server returns an error response.</exception>
    public Task<ListShipmentContentUpdatePreviewsResponse> ListShipmentContentUpdatePreviews(ListShipmentContentUpdatePreviewsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentContentUpdatePreviewsResponse>(),
            ListShipmentContentUpdatePreviewsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a paginated list of content update previews for a given shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListShipmentContentUpdatePreviewsResponse"/> of <see cref="ListShipmentContentUpdatePreviewsError"/> instance.</returns>
    public Task<ApiResult<ListShipmentContentUpdatePreviewsResponse, ListShipmentContentUpdatePreviewsError>> ListShipmentContentUpdatePreviewsAsResult(ListShipmentContentUpdatePreviewsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentContentUpdatePreviewsResponse>(),
            ListShipmentContentUpdatePreviewsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of item packages in a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListShipmentItemsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListShipmentItemsError"/> when the server returns an error response.</exception>
    public Task<ListShipmentItemsResponse> ListShipmentItems(ListShipmentItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentItemsResponse>(),
            ListShipmentItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of item packages in a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListShipmentItemsResponse"/> of <see cref="ListShipmentItemsError"/> instance.</returns>
    public Task<ApiResult<ListShipmentItemsResponse, ListShipmentItemsError>> ListShipmentItemsAsResult(ListShipmentItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentItemsResponse>(),
            ListShipmentItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of pallet packages in a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListShipmentPalletsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListShipmentPalletsError"/> when the server returns an error response.</exception>
    public Task<ListShipmentPalletsResponse> ListShipmentPallets(ListShipmentPalletsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/pallets"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentPalletsResponse>(),
            ListShipmentPalletsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Provides a paginated list of pallet packages in a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListShipmentPalletsResponse"/> of <see cref="ListShipmentPalletsError"/> instance.</returns>
    public Task<ApiResult<ListShipmentPalletsResponse, ListShipmentPalletsError>> ListShipmentPalletsAsResult(ListShipmentPalletsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/pallets"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [new Param("pageSize", request.PageSize), new Param("paginationToken", request.PaginationToken)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListShipmentPalletsResponse>(),
            ListShipmentPalletsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of transportation options for a placement option.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListTransportationOptionsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ListTransportationOptionsError"/> when the server returns an error response.</exception>
    public Task<ListTransportationOptionsResponse> ListTransportationOptions(ListTransportationOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/transportation-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [
                new Param("pageSize", request.PageSize),
                new Param("paginationToken", request.PaginationToken),
                new Param("placementOptionId", request.PlacementOptionId),
                new Param("shipmentId", request.ShipmentId),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListTransportationOptionsResponse>(),
            ListTransportationOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Retrieves a list of transportation options for a placement option.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListTransportationOptionsResponse"/> of <see cref="ListTransportationOptionsError"/> instance.</returns>
    public Task<ApiResult<ListTransportationOptionsResponse, ListTransportationOptionsError>> ListTransportationOptionsAsResult(ListTransportationOptionsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/transportation-options"),
            [new TemplateParam("plan-id", request.PlanId)],
            [
                new Param("pageSize", request.PageSize),
                new Param("paginationToken", request.PaginationToken),
                new Param("placementOptionId", request.PlacementOptionId),
                new Param("shipmentId", request.ShipmentId),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ListTransportationOptionsResponse>(),
            ListTransportationOptionsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms and schedules a self-ship appointment slot for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ScheduleSelfShipAppointmentResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ScheduleSelfShipAppointmentError"/> when the server returns an error response.</exception>
    public Task<ScheduleSelfShipAppointmentResponse> ScheduleSelfShipAppointment(ScheduleSelfShipAppointmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots/{slot-id}/schedule"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("slot-id", request.SlotId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ScheduleSelfShipAppointmentResponse>(),
            ScheduleSelfShipAppointmentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Confirms and schedules a self-ship appointment slot for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ScheduleSelfShipAppointmentResponse"/> of <see cref="ScheduleSelfShipAppointmentError"/> instance.</returns>
    public Task<ApiResult<ScheduleSelfShipAppointmentResponse, ScheduleSelfShipAppointmentError>> ScheduleSelfShipAppointmentAsResult(ScheduleSelfShipAppointmentOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots/{slot-id}/schedule"),
            [
                new TemplateParam("plan-id", request.PlanId),
                new TemplateParam("shipment-id", request.ShipmentId),
                new TemplateParam("slot-id", request.SlotId),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ScheduleSelfShipAppointmentResponse>(),
            ScheduleSelfShipAppointmentError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Sets packing information for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="SetPackingInformationResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SetPackingInformationError"/> when the server returns an error response.</exception>
    public Task<SetPackingInformationResponse> SetPackingInformation(SetPackingInformationOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/packing-information"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<SetPackingInformationResponse>(),
            SetPackingInformationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Sets packing information for an inbound plan.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="SetPackingInformationResponse"/> of <see cref="SetPackingInformationError"/> instance.</returns>
    public Task<ApiResult<SetPackingInformationResponse, SetPackingInformationError>> SetPackingInformationAsResult(SetPackingInformationOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/packing-information"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<SetPackingInformationResponse>(),
            SetPackingInformationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Sets prep details for a list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="SetPrepDetailsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SetPrepDetailsError"/> when the server returns an error response.</exception>
    public Task<SetPrepDetailsResponse> SetPrepDetails(SetPrepDetailsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/prep-details"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<SetPrepDetailsResponse>(),
            SetPrepDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Sets prep details for a list of MSKUs.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="SetPrepDetailsResponse"/> of <see cref="SetPrepDetailsError"/> instance.</returns>
    public Task<ApiResult<SetPrepDetailsResponse, SetPrepDetailsError>> SetPrepDetailsAsResult(SetPrepDetailsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/prep-details"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<SetPrepDetailsResponse>(),
            SetPrepDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update an inbound plan name
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateInboundPlanNameError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Updates the name of an existing inbound plan.
    /// </remarks>
    public Task UpdateInboundPlanName(UpdateInboundPlanNameOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/name"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateInboundPlanNameError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update an inbound plan name
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="UpdateInboundPlanNameError"/> instance.</returns>
    /// <remarks>
    /// Updates the name of an existing inbound plan.
    /// </remarks>
    public Task<ApiResult<VoidResponse, UpdateInboundPlanNameError>> UpdateInboundPlanNameAsResult(UpdateInboundPlanNameOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/name"),
            [new TemplateParam("plan-id", request.PlanId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateInboundPlanNameError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update compliance details for a given MSKU.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="UpdateItemComplianceDetailsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateItemComplianceDetailsError"/> when the server returns an error response.</exception>
    public Task<UpdateItemComplianceDetailsResponse> UpdateItemComplianceDetails(UpdateItemComplianceDetailsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/compliance"),
            [],
            [new Param("marketplaceId", request.MarketplaceId)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateItemComplianceDetailsResponse>(),
            UpdateItemComplianceDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update compliance details for a given MSKU.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="UpdateItemComplianceDetailsResponse"/> of <see cref="UpdateItemComplianceDetailsError"/> instance.</returns>
    public Task<ApiResult<UpdateItemComplianceDetailsResponse, UpdateItemComplianceDetailsError>> UpdateItemComplianceDetailsAsResult(UpdateItemComplianceDetailsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/items/compliance"),
            [],
            [new Param("marketplaceId", request.MarketplaceId)],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateItemComplianceDetailsResponse>(),
            UpdateItemComplianceDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Updates the name of an existing shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateShipmentNameError"/> when the server returns an error response.</exception>
    public Task UpdateShipmentName(UpdateShipmentNameOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/name"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateShipmentNameError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Updates the name of an existing shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="VoidResponse"/> of <see cref="UpdateShipmentNameError"/> instance.</returns>
    public Task<ApiResult<VoidResponse, UpdateShipmentNameError>> UpdateShipmentNameAsResult(UpdateShipmentNameOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/name"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            VoidResponse.Instance,
            UpdateShipmentNameError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Updates the source address for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="UpdateShipmentSourceAddressResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateShipmentSourceAddressError"/> when the server returns an error response.</exception>
    public Task<UpdateShipmentSourceAddressResponse> UpdateShipmentSourceAddress(UpdateShipmentSourceAddressOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/source-address"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateShipmentSourceAddressResponse>(),
            UpdateShipmentSourceAddressError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Updates the source address for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="UpdateShipmentSourceAddressResponse"/> of <see cref="UpdateShipmentSourceAddressError"/> instance.</returns>
    public Task<ApiResult<UpdateShipmentSourceAddressResponse, UpdateShipmentSourceAddressError>> UpdateShipmentSourceAddressAsResult(UpdateShipmentSourceAddressOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/source-address"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateShipmentSourceAddressResponse>(),
            UpdateShipmentSourceAddressError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Updates tracking details for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="UpdateShipmentTrackingDetailsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateShipmentTrackingDetailsError"/> when the server returns an error response.</exception>
    public Task<UpdateShipmentTrackingDetailsResponse> UpdateShipmentTrackingDetails(UpdateShipmentTrackingDetailsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateShipmentTrackingDetailsResponse>(),
            UpdateShipmentTrackingDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Updates tracking details for a shipment.
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="UpdateShipmentTrackingDetailsResponse"/> of <see cref="UpdateShipmentTrackingDetailsError"/> instance.</returns>
    public Task<ApiResult<UpdateShipmentTrackingDetailsResponse, UpdateShipmentTrackingDetailsError>> UpdateShipmentTrackingDetailsAsResult(UpdateShipmentTrackingDetailsOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems(
                "/v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details"),
            [new TemplateParam("plan-id", request.PlanId), new TemplateParam("shipment-id", request.ShipmentId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateShipmentTrackingDetailsResponse>(),
            UpdateShipmentTrackingDetailsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
