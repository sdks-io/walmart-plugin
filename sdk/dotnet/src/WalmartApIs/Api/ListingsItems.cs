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
using WalmartApIs.Requests.ListingsItems;

namespace WalmartApIs.Api;

public sealed class ListingsItems
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal ListingsItems(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Delete a listings item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListingsItemSubmissionResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="DeleteListingsItemError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Submits a request to delete a seller's listing, identified
    /// by the seller ID and seller SKU, for the specified marketplaces.
    /// </remarks>
    public Task<ListingsItemSubmissionResponse> DeleteListingsItem(DeleteListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
            ],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<ListingsItemSubmissionResponse>(),
            DeleteListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Delete a listings item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListingsItemSubmissionResponse"/> of <see cref="DeleteListingsItemError"/> instance.</returns>
    /// <remarks>
    /// Submits a request to delete a seller's listing, identified
    /// by the seller ID and seller SKU, for the specified marketplaces.
    /// </remarks>
    public Task<ApiResult<ListingsItemSubmissionResponse, DeleteListingsItemError>> DeleteListingsItemAsResult(DeleteListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
            ],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Delete,
            EmptyBody.Instance,
            JsonResponse.Create<ListingsItemSubmissionResponse>(),
            DeleteListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a listings item for a seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ItemListingsItems"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetListingsItemError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the specified marketplaces.
    /// </remarks>
    public Task<ItemListingsItems> GetListingsItem(GetListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ItemListingsItems>(),
            GetListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a listings item for a seller
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ItemListingsItems"/> of <see cref="GetListingsItemError"/> instance.</returns>
    /// <remarks>
    /// Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the specified marketplaces.
    /// </remarks>
    public Task<ApiResult<ItemListingsItems, GetListingsItemError>> GetListingsItemAsResult(GetListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ItemListingsItems>(),
            GetListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Partially update a listings item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListingsItemSubmissionResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="PatchListingsItemError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Submits a request to partially update an existing seller's listing,
    /// identified by the seller ID and seller SKU, for the specified marketplaces.
    /// </remarks>
    public Task<ListingsItemSubmissionResponse> PatchListingsItem(PatchListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
            ],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            new HttpMethod("PATCH"),
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ListingsItemSubmissionResponse>(),
            PatchListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Partially update a listings item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListingsItemSubmissionResponse"/> of <see cref="PatchListingsItemError"/> instance.</returns>
    /// <remarks>
    /// Submits a request to partially update an existing seller's listing,
    /// identified by the seller ID and seller SKU, for the specified marketplaces.
    /// </remarks>
    public Task<ApiResult<ListingsItemSubmissionResponse, PatchListingsItemError>> PatchListingsItemAsResult(PatchListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
            ],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            new HttpMethod("PATCH"),
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ListingsItemSubmissionResponse>(),
            PatchListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create or fully update a listings item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ListingsItemSubmissionResponse"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="PutListingsItemError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Submits a request to create or fully update the listing identified
    /// by the seller ID and seller SKU for the specified marketplaces.
    /// </remarks>
    public Task<ListingsItemSubmissionResponse> PutListingsItem(PutListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
            ],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ListingsItemSubmissionResponse>(),
            PutListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Create or fully update a listings item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ListingsItemSubmissionResponse"/> of <see cref="PutListingsItemError"/> instance.</returns>
    /// <remarks>
    /// Submits a request to create or fully update the listing identified
    /// by the seller ID and seller SKU for the specified marketplaces.
    /// </remarks>
    public Task<ApiResult<ListingsItemSubmissionResponse, PutListingsItemError>> PutListingsItemAsResult(PutListingsItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}/{sku}"),
            [new TemplateParam("seller-id", request.SellerId), new TemplateParam("sku", request.Sku)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("issueLocale", request.IssueLocale),
            ],
            [new HeaderParam("Idempotency-Key", Guid.NewGuid())],
            HttpMethod.Put,
            JsonRequest.Create(request.Body),
            JsonResponse.Create<ListingsItemSubmissionResponse>(),
            PutListingsItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Search listings items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ItemSearchResultsListingsItems"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SearchListingsItemsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves a paginated list of a seller's listings items for the
    /// specified marketplaces. Supports filtering and sorting to
    /// narrow and organize search results.
    /// </remarks>
    public Task<ItemSearchResultsListingsItems> SearchListingsItems(SearchListingsItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}"),
            [new TemplateParam("seller-id", request.SellerId)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
                new Param("identifierType", request.IdentifierType),
                new Param("identifierValue", request.IdentifierValue),
                new Param("lifecycleStatus", request.LifecycleStatus, SerializationFormat.Csv),
                new Param("publishedStatus", request.PublishedStatus, SerializationFormat.Csv),
                new Param("unpublishedReasons", request.UnpublishedReasons, SerializationFormat.Csv),
                new Param("inventoryStatus", request.InventoryStatus, SerializationFormat.Csv),
                new Param("fulfillmentType", request.FulfillmentType, SerializationFormat.Csv),
                new Param("minCustomerRating", request.MinCustomerRating),
                new Param("maxCustomerRating", request.MaxCustomerRating),
                new Param("minPrice", request.MinPrice),
                new Param("maxPrice", request.MaxPrice),
                new Param("sortBy", request.SortBy),
                new Param("sortOrder", request.SortOrder),
                new Param("pageSize", request.PageSize),
                new Param("pageToken", request.PageToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ItemSearchResultsListingsItems>(),
            SearchListingsItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Search listings items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ItemSearchResultsListingsItems"/> of <see cref="SearchListingsItemsError"/> instance.</returns>
    /// <remarks>
    /// Retrieves a paginated list of a seller's listings items for the
    /// specified marketplaces. Supports filtering and sorting to
    /// narrow and organize search results.
    /// </remarks>
    public Task<ApiResult<ItemSearchResultsListingsItems, SearchListingsItemsError>> SearchListingsItemsAsResult(SearchListingsItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/items/listings/{seller-id}"),
            [new TemplateParam("seller-id", request.SellerId)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
                new Param("identifierType", request.IdentifierType),
                new Param("identifierValue", request.IdentifierValue),
                new Param("lifecycleStatus", request.LifecycleStatus, SerializationFormat.Csv),
                new Param("publishedStatus", request.PublishedStatus, SerializationFormat.Csv),
                new Param("unpublishedReasons", request.UnpublishedReasons, SerializationFormat.Csv),
                new Param("inventoryStatus", request.InventoryStatus, SerializationFormat.Csv),
                new Param("fulfillmentType", request.FulfillmentType, SerializationFormat.Csv),
                new Param("minCustomerRating", request.MinCustomerRating),
                new Param("maxCustomerRating", request.MaxCustomerRating),
                new Param("minPrice", request.MinPrice),
                new Param("maxPrice", request.MaxPrice),
                new Param("sortBy", request.SortBy),
                new Param("sortOrder", request.SortOrder),
                new Param("pageSize", request.PageSize),
                new Param("pageToken", request.PageToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ItemSearchResultsListingsItems>(),
            SearchListingsItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
