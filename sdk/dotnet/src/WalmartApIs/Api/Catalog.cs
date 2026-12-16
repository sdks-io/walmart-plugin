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
using WalmartApIs.Requests.Catalog;

namespace WalmartApIs.Api;

public sealed class Catalog
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal Catalog(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Get a catalog item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="Item"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetCatalogItemError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Retrieves information about an item in the Walmart Marketplace
    /// catalog using its Walmart Item ID. Returns available product
    /// information for the specified marketplace. Use <c>includedData</c>
    /// to select specific data sections, such as attributes, identifiers,
    /// images, and product types.
    /// </remarks>
    public Task<Item> GetCatalogItem(GetCatalogItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/catalog/items/{gtin}"),
            [new TemplateParam("gtin", request.Gtin)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Item>(),
            GetCatalogItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Get a catalog item
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="Item"/> of <see cref="GetCatalogItemError"/> instance.</returns>
    /// <remarks>
    /// Retrieves information about an item in the Walmart Marketplace
    /// catalog using its Walmart Item ID. Returns available product
    /// information for the specified marketplace. Use <c>includedData</c>
    /// to select specific data sections, such as attributes, identifiers,
    /// images, and product types.
    /// </remarks>
    public Task<ApiResult<Item, GetCatalogItemError>> GetCatalogItemAsResult(GetCatalogItemRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/catalog/items/{gtin}"),
            [new TemplateParam("gtin", request.Gtin)],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Item>(),
            GetCatalogItemError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Search catalog items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ItemSearchResults"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SearchCatalogItemsError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Searches the Walmart Marketplace catalog using keywords or item identifiers, including Walmart Item IDs, Global Trade Item Numbers (GTINs),
    /// Universal Product Codes (UPCs), and seller SKUs. Returns matching catalog items and requested product information for the specified marketplace.
    /// </remarks>
    public Task<ItemSearchResults> SearchCatalogItems(SearchCatalogItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/v4/catalog/items"),
            [],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("keywords", request.Keywords),
                new Param("walmartItemIds", request.WalmartItemIds),
                new Param("sellerSku", request.SellerSku),
                new Param("gtin", request.Gtin),
                new Param("upc", request.Upc),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
                new Param("pageSize", request.PageSize),
                new Param("pageToken", request.PageToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ItemSearchResults>(),
            SearchCatalogItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Search catalog items
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ItemSearchResults"/> of <see cref="SearchCatalogItemsError"/> instance.</returns>
    /// <remarks>
    /// Searches the Walmart Marketplace catalog using keywords or item identifiers, including Walmart Item IDs, Global Trade Item Numbers (GTINs),
    /// Universal Product Codes (UPCs), and seller SKUs. Returns matching catalog items and requested product information for the specified marketplace.
    /// </remarks>
    public Task<ApiResult<ItemSearchResults, SearchCatalogItemsError>> SearchCatalogItemsAsResult(SearchCatalogItemsRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/v4/catalog/items"),
            [],
            [
                new Param("marketplaceIds", request.MarketplaceIds, SerializationFormat.Csv),
                new Param("keywords", request.Keywords),
                new Param("walmartItemIds", request.WalmartItemIds),
                new Param("sellerSku", request.SellerSku),
                new Param("gtin", request.Gtin),
                new Param("upc", request.Upc),
                new Param("includedData", request.IncludedData, SerializationFormat.Csv),
                new Param("pageSize", request.PageSize),
                new Param("pageToken", request.PageToken),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ItemSearchResults>(),
            SearchCatalogItemsError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
