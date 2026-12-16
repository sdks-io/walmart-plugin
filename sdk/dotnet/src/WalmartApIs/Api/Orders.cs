using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.Orders;

namespace WalmartApIs.Api;

public sealed class Orders
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Orders(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Acknowledge receipt of an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="AcknowledgeOrderResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="AcknowledgeOrderError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Acknowledges receipt of the specified order lines in a Walmart Marketplace order. Returns the purchase order ID and the timestamp when the acknowledgment was recorded.
    /// </remarks>
    public Task<AcknowledgeOrderResponse> AcknowledgeOrder(AcknowledgeOrderOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/acknowledge"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<AcknowledgeOrderResponse>(),
            AcknowledgeOrderError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Acknowledge receipt of an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="AcknowledgeOrderResponse"/> of <see cref="AcknowledgeOrderError"/> instance.</returns>
    /// <remarks>
    /// Acknowledges receipt of the specified order lines in a Walmart Marketplace order. Returns the purchase order ID and the timestamp when the acknowledgment was recorded.
    /// </remarks>
    public Task<ApiResult<AcknowledgeOrderResponse, AcknowledgeOrderError>> AcknowledgeOrderAsResult(AcknowledgeOrderOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/acknowledge"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<AcknowledgeOrderResponse>(),
            AcknowledgeOrderError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancel order lines
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="CancelOrderLinesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CancelOrderLinesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Cancels the specified order lines in a Walmart Marketplace order and records the cancellation reason for each line. You can specify the quantity to cancel for each order line. Returns the purchase order ID and the cancellation timestamp.
    /// </remarks>
    public Task<CancelOrderLinesResponse> CancelOrderLines(CancelOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/cancel"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CancelOrderLinesResponse>(),
            CancelOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Cancel order lines
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="CancelOrderLinesResponse"/> of <see cref="CancelOrderLinesError"/> instance.</returns>
    /// <remarks>
    /// Cancels the specified order lines in a Walmart Marketplace order and records the cancellation reason for each line. You can specify the quantity to cancel for each order line. Returns the purchase order ID and the cancellation timestamp.
    /// </remarks>
    public Task<ApiResult<CancelOrderLinesResponse, CancelOrderLinesError>> CancelOrderLinesAsResult(CancelOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/cancel"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<CancelOrderLinesResponse>(),
            CancelOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Mark order lines as delivered
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="DeliverOrderLinesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DeliverOrderLinesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Records delivery of the specified order lines. For each line, you can provide the delivered quantity,
    /// tracking number, package number, and delivery timestamp. Recording delivery begins the associated invoicing
    /// and return windows.
    /// </remarks>
    public Task<DeliverOrderLinesResponse> DeliverOrderLines(DeliverOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/deliver"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<DeliverOrderLinesResponse>(),
            DeliverOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Mark order lines as delivered
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="DeliverOrderLinesResponse"/> of <see cref="DeliverOrderLinesError"/> instance.</returns>
    /// <remarks>
    /// Records delivery of the specified order lines. For each line, you can provide the delivered quantity,
    /// tracking number, package number, and delivery timestamp. Recording delivery begins the associated invoicing
    /// and return windows.
    /// </remarks>
    public Task<ApiResult<DeliverOrderLinesResponse, DeliverOrderLinesError>> DeliverOrderLinesAsResult(DeliverOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/deliver"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<DeliverOrderLinesResponse>(),
            DeliverOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOrderResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetOrderError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves a Walmart Marketplace order, including order status, fulfillment information, and order line details.
    /// </remarks>
    public Task<GetOrderResponse> GetOrder(GetOrderRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderResponse>(),
            GetOrderError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOrderResponse"/> of <see cref="GetOrderError"/> instance.</returns>
    /// <remarks>
    /// Retrieves a Walmart Marketplace order, including order status, fulfillment information, and order line details.
    /// </remarks>
    public Task<ApiResult<GetOrderResponse, GetOrderError>> GetOrderAsResult(GetOrderRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderResponse>(),
            GetOrderError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an order shipping address
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOrderAddressResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetOrderAddressError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves the shipping address associated with a Walmart Marketplace order,
    /// including the recipient's name and postal address.
    /// </remarks>
    public Task<GetOrderAddressResponse> GetOrderAddress(GetOrderAddressRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/address"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderAddressResponse>(),
            GetOrderAddressError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get an order shipping address
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOrderAddressResponse"/> of <see cref="GetOrderAddressError"/> instance.</returns>
    /// <remarks>
    /// Retrieves the shipping address associated with a Walmart Marketplace order,
    /// including the recipient's name and postal address.
    /// </remarks>
    public Task<ApiResult<GetOrderAddressResponse, GetOrderAddressError>> GetOrderAddressAsResult(GetOrderAddressRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/address"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderAddressResponse>(),
            GetOrderAddressError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get order buyer information
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOrderBuyerInfoResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetOrderBuyerInfoError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves buyer contact information for a Walmart Marketplace order,
    /// including the buyer's name, email address, and a masked phone number
    /// showing only the last four digits.
    /// </remarks>
    public Task<GetOrderBuyerInfoResponse> GetOrderBuyerInfo(GetOrderBuyerInfoRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/buyer-info"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderBuyerInfoResponse>(),
            GetOrderBuyerInfoError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get order buyer information
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOrderBuyerInfoResponse"/> of <see cref="GetOrderBuyerInfoError"/> instance.</returns>
    /// <remarks>
    /// Retrieves buyer contact information for a Walmart Marketplace order,
    /// including the buyer's name, email address, and a masked phone number
    /// showing only the last four digits.
    /// </remarks>
    public Task<ApiResult<GetOrderBuyerInfoResponse, GetOrderBuyerInfoError>> GetOrderBuyerInfoAsResult(GetOrderBuyerInfoRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/buyer-info"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderBuyerInfoResponse>(),
            GetOrderBuyerInfoError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get order items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOrderItemsResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetOrderItemsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves the order lines for a Walmart Marketplace order, including
    /// item identifiers, quantities, prices, order line statuses, and
    /// fulfillment information.
    /// </remarks>
    public Task<GetOrderItemsResponse> GetOrderItems(GetOrderItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/items"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderItemsResponse>(),
            GetOrderItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get order items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOrderItemsResponse"/> of <see cref="GetOrderItemsError"/> instance.</returns>
    /// <remarks>
    /// Retrieves the order lines for a Walmart Marketplace order, including
    /// item identifiers, quantities, prices, order line statuses, and
    /// fulfillment information.
    /// </remarks>
    public Task<ApiResult<GetOrderItemsResponse, GetOrderItemsError>> GetOrderItemsAsResult(GetOrderItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/items"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderItemsResponse>(),
            GetOrderItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get regulated information for an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOrderRegulatedInfoResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetOrderRegulatedInfoError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves regulated-item verification information for a Walmart Marketplace order,
    /// including applicable age and identity verification requirements.
    /// </remarks>
    public Task<GetOrderRegulatedInfoResponse> GetOrderRegulatedInfo(GetOrderRegulatedInfoRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/regulated-info"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderRegulatedInfoResponse>(),
            GetOrderRegulatedInfoError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get regulated information for an order
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOrderRegulatedInfoResponse"/> of <see cref="GetOrderRegulatedInfoError"/> instance.</returns>
    /// <remarks>
    /// Retrieves regulated-item verification information for a Walmart Marketplace order,
    /// including applicable age and identity verification requirements.
    /// </remarks>
    public Task<ApiResult<GetOrderRegulatedInfoResponse, GetOrderRegulatedInfoError>> GetOrderRegulatedInfoAsResult(GetOrderRegulatedInfoRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/regulated-info"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrderRegulatedInfoResponse>(),
            GetOrderRegulatedInfoError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get orders
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="GetOrdersResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetOrdersError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves Walmart Marketplace orders, including order status,
    /// fulfillment information, and order line details. You can filter
    /// results by a single order status and use pagination to retrieve
    /// additional orders. Use <c>pageSize</c> to control the number of orders
    /// returned per page and <c>nextToken</c> to retrieve subsequent pages.
    /// <para>
    /// ## Current limitations (roadmap)
    /// ## The underlying the Orders service backend does not yet support
    /// ## every filter declared below. Calls using any of the following will
    /// ## return <c>400 Bad Request</c> with <c>code=FILTER_NOT_SUPPORTED</c> and a
    /// ## human-readable <c>message</c> explaining the specific rejection. Phase
    /// ## 2 will lift these one-by-one as the underlying service adds capability.
    /// </para>
    /// </remarks>
    public Task<GetOrdersResponse> GetOrders(GetOrdersRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders"),
            [],
            [
                new Param("createdAfter", request.CreatedAfter?.ToIso8601()),
                new Param("createdBefore", request.CreatedBefore?.ToIso8601()),
                new Param("lastUpdatedAfter", request.LastUpdatedAfter?.ToIso8601()),
                new Param("orderStatuses", request.OrderStatuses, SerializationFormat.Csv),
                new Param("fulfillmentTypes", request.FulfillmentTypes, SerializationFormat.Csv),
                new Param("pageSize", request.PageSize),
                new Param("nextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrdersResponse>(),
            GetOrdersError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get orders
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="GetOrdersResponse"/> of <see cref="GetOrdersError"/> instance.</returns>
    /// <remarks>
    /// Retrieves Walmart Marketplace orders, including order status,
    /// fulfillment information, and order line details. You can filter
    /// results by a single order status and use pagination to retrieve
    /// additional orders. Use <c>pageSize</c> to control the number of orders
    /// returned per page and <c>nextToken</c> to retrieve subsequent pages.
    /// <para>
    /// ## Current limitations (roadmap)
    /// ## The underlying the Orders service backend does not yet support
    /// ## every filter declared below. Calls using any of the following will
    /// ## return <c>400 Bad Request</c> with <c>code=FILTER_NOT_SUPPORTED</c> and a
    /// ## human-readable <c>message</c> explaining the specific rejection. Phase
    /// ## 2 will lift these one-by-one as the underlying service adds capability.
    /// </para>
    /// </remarks>
    public Task<ApiResult<GetOrdersResponse, GetOrdersError>> GetOrdersAsResult(GetOrdersRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders"),
            [],
            [
                new Param("createdAfter", request.CreatedAfter?.ToIso8601()),
                new Param("createdBefore", request.CreatedBefore?.ToIso8601()),
                new Param("lastUpdatedAfter", request.LastUpdatedAfter?.ToIso8601()),
                new Param("orderStatuses", request.OrderStatuses, SerializationFormat.Csv),
                new Param("fulfillmentTypes", request.FulfillmentTypes, SerializationFormat.Csv),
                new Param("pageSize", request.PageSize),
                new Param("nextToken", request.NextToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<GetOrdersResponse>(),
            GetOrdersError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Issue refunds for order lines
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="RefundOrderLinesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="RefundOrderLinesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Issues a seller-initiated refund for one or more order lines. Provide <c>refundAmount</c> and <c>refundType</c>
    /// for each line, and optionally include <c>reason</c>.
    /// </remarks>
    public Task<RefundOrderLinesResponse> RefundOrderLines(RefundOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/refund"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<RefundOrderLinesResponse>(),
            RefundOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Issue refunds for order lines
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="RefundOrderLinesResponse"/> of <see cref="RefundOrderLinesError"/> instance.</returns>
    /// <remarks>
    /// Issues a seller-initiated refund for one or more order lines. Provide <c>refundAmount</c> and <c>refundType</c>
    /// for each line, and optionally include <c>reason</c>.
    /// </remarks>
    public Task<ApiResult<RefundOrderLinesResponse, RefundOrderLinesError>> RefundOrderLinesAsResult(RefundOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/refund"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<RefundOrderLinesResponse>(),
            RefundOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Ship order lines
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ShipOrderLinesResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ShipOrderLinesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Confirms shipment of the specified order lines in a Walmart Marketplace order, including carrier, tracking number, and shipment date. Returns the purchase order ID and the timestamp when the shipment was recorded.
    /// </remarks>
    public Task<ShipOrderLinesResponse> ShipOrderLines(ShipOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/shipping"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ShipOrderLinesResponse>(),
            ShipOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Ship order lines
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ShipOrderLinesResponse"/> of <see cref="ShipOrderLinesError"/> instance.</returns>
    /// <remarks>
    /// Confirms shipment of the specified order lines in a Walmart Marketplace order, including carrier, tracking number, and shipment date. Returns the purchase order ID and the timestamp when the shipment was recorded.
    /// </remarks>
    public Task<ApiResult<ShipOrderLinesResponse, ShipOrderLinesError>> ShipOrderLinesAsResult(ShipOrderLinesOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/shipping"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ShipOrderLinesResponse>(),
            ShipOrderLinesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Ship an order in multiple packages
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="MultiPackageShipResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="ShipOrderMultiPackageError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Confirms shipment of a Walmart Marketplace order across multiple
    /// packages and returns the shipment confirmation, including the
    /// number of packages accepted.
    /// </remarks>
    public Task<MultiPackageShipResponse> ShipOrderMultiPackage(ShipOrderMultiPackageRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/multi-package-shipping"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<MultiPackageShipResponse>(),
            ShipOrderMultiPackageError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Ship an order in multiple packages
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="MultiPackageShipResponse"/> of <see cref="ShipOrderMultiPackageError"/> instance.</returns>
    /// <remarks>
    /// Confirms shipment of a Walmart Marketplace order across multiple
    /// packages and returns the shipment confirmation, including the
    /// number of packages accepted.
    /// </remarks>
    public Task<ApiResult<MultiPackageShipResponse, ShipOrderMultiPackageError>> ShipOrderMultiPackageAsResult(ShipOrderMultiPackageRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/multi-package-shipping"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<MultiPackageShipResponse>(),
            ShipOrderMultiPackageError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update shipment status
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="UpdateShipmentStatusResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateShipmentStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Updates the shipment status of specified order lines in a Walmart
    ///   Marketplace order, including pickup and in-transit milestones.
    ///   Use the delivery operation to record completed deliveries.
    /// </remarks>
    public Task<UpdateShipmentStatusResponse> UpdateShipmentStatus(UpdateShipmentStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/shipment-status"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateShipmentStatusResponse>(),
            UpdateShipmentStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update shipment status
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="UpdateShipmentStatusResponse"/> of <see cref="UpdateShipmentStatusError"/> instance.</returns>
    /// <remarks>
    /// Updates the shipment status of specified order lines in a Walmart
    ///   Marketplace order, including pickup and in-transit milestones.
    ///   Use the delivery operation to record completed deliveries.
    /// </remarks>
    public Task<ApiResult<UpdateShipmentStatusResponse, UpdateShipmentStatusError>> UpdateShipmentStatusAsResult(UpdateShipmentStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/shipment-status"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateShipmentStatusResponse>(),
            UpdateShipmentStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update order verification status
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="UpdateVerificationStatusResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="UpdateVerificationStatusError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Records the outcome of buyer identity or age verification at delivery
    /// for a regulated Walmart Marketplace order. The verification status
    /// indicates whether the buyer's identity was successfully verified or rejected.
    /// </remarks>
    public Task<UpdateVerificationStatusResponse> UpdateVerificationStatus(UpdateVerificationStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/regulated-info"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            new HttpMethod("PATCH"),
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateVerificationStatusResponse>(),
            UpdateVerificationStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Update order verification status
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="UpdateVerificationStatusResponse"/> of <see cref="UpdateVerificationStatusError"/> instance.</returns>
    /// <remarks>
    /// Records the outcome of buyer identity or age verification at delivery
    /// for a regulated Walmart Marketplace order. The verification status
    /// indicates whether the buyer's identity was successfully verified or rejected.
    /// </remarks>
    public Task<ApiResult<UpdateVerificationStatusResponse, UpdateVerificationStatusError>> UpdateVerificationStatusAsResult(UpdateVerificationStatusOperationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/orders/{purchase-order-id}/regulated-info"),
            [new TemplateParam("purchase-order-id", request.PurchaseOrderId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            new HttpMethod("PATCH"),
            JsonRequest.Create(request.Body),
            JsonResponse.Create<UpdateVerificationStatusResponse>(),
            UpdateVerificationStatusError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
