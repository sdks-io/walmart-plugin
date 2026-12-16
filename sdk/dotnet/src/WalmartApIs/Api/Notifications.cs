using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using WalmartApIs.Core;
using WalmartApIs.Core.Exceptions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Request;
using WalmartApIs.Core.Response;
using WalmartApIs.Errors;
using WalmartApIs.Models;
using WalmartApIs.Requests.Notifications;

namespace WalmartApIs.Api;

public sealed class Notifications
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Notifications(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Create a notification destination
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="Channel"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateDestinationError"/> when the server returns an error response.</exception>
    public Task<Channel> CreateDestination(CreateDestinationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/destinations"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<Channel>(),
            CreateDestinationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create a notification destination
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="Channel"/> of <see cref="CreateDestinationError"/> instance.</returns>
    public Task<ApiResult<Channel, CreateDestinationError>> CreateDestinationAsResult(CreateDestinationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/destinations"),
            [],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<Channel>(),
            CreateDestinationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create a subscription for a notification type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="CreateSubscriptionError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> CreateSubscription(CreateSubscriptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/subscriptions/{notification-type}"),
            [new TemplateParam("notification-type", request.NotificationType)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            CreateSubscriptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create a subscription for a notification type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="CreateSubscriptionError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateSubscriptionError>> CreateSubscriptionAsResult(CreateSubscriptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/subscriptions/{notification-type}"),
            [new TemplateParam("notification-type", request.NotificationType)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            CreateSubscriptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a notification destination
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="Channel"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DeleteDestinationError"/> when the server returns an error response.</exception>
    public Task<Channel> DeleteDestination(DeleteDestinationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/destinations/{destination-id}"),
            [new TemplateParam("destination-id", request.DestinationId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<Channel>(),
            DeleteDestinationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a notification destination
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="Channel"/> of <see cref="DeleteDestinationError"/> instance.</returns>
    public Task<ApiResult<Channel, DeleteDestinationError>> DeleteDestinationAsResult(DeleteDestinationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/destinations/{destination-id}"),
            [new TemplateParam("destination-id", request.DestinationId)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<Channel>(),
            DeleteDestinationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a subscription by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DeleteSubscriptionByIdError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> DeleteSubscriptionById(DeleteSubscriptionByIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/{notification-type}/subscriptions/{subscription-id}"),
            [
                new TemplateParam("subscription-id", request.SubscriptionId),
                new TemplateParam("notification-type", request.NotificationType),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            DeleteSubscriptionByIdError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a subscription by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="DeleteSubscriptionByIdError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, DeleteSubscriptionByIdError>> DeleteSubscriptionByIdAsResult(DeleteSubscriptionByIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/{notification-type}/subscriptions/{subscription-id}"),
            [
                new TemplateParam("subscription-id", request.SubscriptionId),
                new TemplateParam("notification-type", request.NotificationType),
            ],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            DeleteSubscriptionByIdError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a notification destination by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="Channel"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetDestinationError"/> when the server returns an error response.</exception>
    public Task<Channel> GetDestination(GetDestinationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/destinations/{destination-id}"),
            [new TemplateParam("destination-id", request.DestinationId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Channel>(),
            GetDestinationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a notification destination by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="Channel"/> of <see cref="GetDestinationError"/> instance.</returns>
    public Task<ApiResult<Channel, GetDestinationError>> GetDestinationAsResult(GetDestinationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/destinations/{destination-id}"),
            [new TemplateParam("destination-id", request.DestinationId)],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Channel>(),
            GetDestinationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get all notification destinations
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ChannelList"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetDestinationsError"/> when the server returns an error response.</exception>
    public Task<ChannelList> GetDestinations(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/destinations"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ChannelList>(),
            GetDestinationsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get all notification destinations
    /// </summary>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ChannelList"/> of <see cref="GetDestinationsError"/> instance.</returns>
    public Task<ApiResult<ChannelList, GetDestinationsError>> GetDestinationsAsResult(RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/destinations"),
            [],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ChannelList>(),
            GetDestinationsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the subscription for a notification type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetSubscriptionError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> GetSubscription(GetSubscriptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/subscriptions/{notification-type}"),
            [new TemplateParam("notification-type", request.NotificationType)],
            [new Param("payloadVersion", request.PayloadVersion)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            GetSubscriptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get the subscription for a notification type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="GetSubscriptionError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetSubscriptionError>> GetSubscriptionAsResult(GetSubscriptionRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/subscriptions/{notification-type}"),
            [new TemplateParam("notification-type", request.NotificationType)],
            [new Param("payloadVersion", request.PayloadVersion)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            GetSubscriptionError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a subscription by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetSubscriptionByIdError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> GetSubscriptionById(GetSubscriptionByIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/{notification-type}/subscriptions/{subscription-id}"),
            [
                new TemplateParam("subscription-id", request.SubscriptionId),
                new TemplateParam("notification-type", request.NotificationType),
            ],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            GetSubscriptionByIdError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a subscription by ID
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="GetSubscriptionByIdError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetSubscriptionByIdError>> GetSubscriptionByIdAsResult(GetSubscriptionByIdRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/{notification-type}/subscriptions/{subscription-id}"),
            [
                new TemplateParam("subscription-id", request.SubscriptionId),
                new TemplateParam("notification-type", request.NotificationType),
            ],
            [],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            GetSubscriptionByIdError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Send a test notification for a notification type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SendTestNotificationError"/> when the server returns an error response.</exception>
    public Task<IReadOnlyDictionary<string, JsonElement>> SendTestNotification(SendTestNotificationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/notifications/{notification-type}/test-notification"),
            [new TemplateParam("notification-type", request.NotificationType)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            SendTestNotificationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Send a test notification for a notification type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="IReadOnlyDictionary{TKey, TValue}"/> of <see cref="JsonElement"/> of <see cref="SendTestNotificationError"/> instance.</returns>
    public Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, SendTestNotificationError>> SendTestNotificationAsResult(SendTestNotificationRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/notifications/{notification-type}/test-notification"),
            [new TemplateParam("notification-type", request.NotificationType)],
            [],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Post,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<IReadOnlyDictionary<string, JsonElement>>(),
            SendTestNotificationError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
