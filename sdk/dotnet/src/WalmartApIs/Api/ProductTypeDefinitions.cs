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
using WalmartApIs.Requests.ProductTypeDefinitions;

namespace WalmartApIs.Api;

public sealed class ProductTypeDefinitions
{
    private readonly RawClient _rawClient;
    private readonly Server _server;
    private readonly AuthSchemes _auth;

    internal ProductTypeDefinitions(RawClient rawClient, Server server, AuthSchemes auth)
    {
        _rawClient = rawClient;
        _server = server;
        _auth = auth;
    }

    /// <summary>
    /// Returns the schema for a specific product type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ProductTypeDefinition"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetDefinitionsProductTypeError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the attribute JSON Schema for one product type. Validates the product type exists against the live taxonomy (404 otherwise).
    /// </remarks>
    public Task<ProductTypeDefinition> GetDefinitionsProductType(GetDefinitionsProductTypeRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/definitions/v4/productTypes/{productType}"),
            [new TemplateParam("productType", request.ProductType)],
            [new Param("sellerId", request.SellerId), new Param("locale", request.Locale)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ProductTypeDefinition>(),
            GetDefinitionsProductTypeError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the schema for a specific product type
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ProductTypeDefinition"/> of <see cref="GetDefinitionsProductTypeError"/> instance.</returns>
    /// <remarks>
    /// Returns the attribute JSON Schema for one product type. Validates the product type exists against the live taxonomy (404 otherwise).
    /// </remarks>
    public Task<ApiResult<ProductTypeDefinition, GetDefinitionsProductTypeError>> GetDefinitionsProductTypeAsResult(GetDefinitionsProductTypeRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/definitions/v4/productTypes/{productType}"),
            [new TemplateParam("productType", request.ProductType)],
            [new Param("sellerId", request.SellerId), new Param("locale", request.Locale)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ProductTypeDefinition>(),
            GetDefinitionsProductTypeError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the product-type taxonomy tree
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="Taxonomy"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="GetTaxonomyError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Returns the category -&gt; product-type-group -&gt; product-type hierarchy, or the subset under one category when <c>category</c> is supplied.
    /// <para>
    /// <b>Consolidation.</b> Replaces four V3 operations with one V4 endpoint: <c>items.getTaxonomyResponse</c>, <c>utilities.getTaxonomyResponse</c> (duplicate full-tree reads), <c>utilities.getDepartmentList</c> (call this with no <c>category</c>), and <c>utilities.getCategories</c> (call this with <c>category</c> set to the department/category name — the taxonomy has no separate numeric department id, so the name is the identifier).
    /// </para>
    /// </remarks>
    public Task<Taxonomy> GetTaxonomy(GetTaxonomyRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/definitions/v4/taxonomy"),
            [],
            [new Param("category", request.Category), new Param("locale", request.Locale)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Taxonomy>(),
            GetTaxonomyError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns the product-type taxonomy tree
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="Taxonomy"/> of <see cref="GetTaxonomyError"/> instance.</returns>
    /// <remarks>
    /// Returns the category -&gt; product-type-group -&gt; product-type hierarchy, or the subset under one category when <c>category</c> is supplied.
    /// <para>
    /// <b>Consolidation.</b> Replaces four V3 operations with one V4 endpoint: <c>items.getTaxonomyResponse</c>, <c>utilities.getTaxonomyResponse</c> (duplicate full-tree reads), <c>utilities.getDepartmentList</c> (call this with no <c>category</c>), and <c>utilities.getCategories</c> (call this with <c>category</c> set to the department/category name — the taxonomy has no separate numeric department id, so the name is the identifier).
    /// </para>
    /// </remarks>
    public Task<ApiResult<Taxonomy, GetTaxonomyError>> GetTaxonomyAsResult(GetTaxonomyRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/definitions/v4/taxonomy"),
            [],
            [new Param("category", request.Category), new Param("locale", request.Locale)],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<Taxonomy>(),
            GetTaxonomyError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a list of product type definitions
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ProductTypeList"/> instance.</returns>
    /// <exception cref="ApiException{TError}"> of <see cref="SearchDefinitionsProductTypesError"/> when the server returns an error response.</exception>
    /// <remarks>
    /// Lists product types from the Walmart Item Classification taxonomy, optionally narrowed by <c>keywords</c> (substring search) or <c>itemName</c> (model-backed product-type recommendation for a free-text title).
    /// </remarks>
    public Task<ProductTypeList> SearchDefinitionsProductTypes(SearchDefinitionsProductTypesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.Execute(
            _server.DefaultCatalogItems("/definitions/v4/productTypes"),
            [],
            [
                new Param("keywords", request.Keywords),
                new Param("itemName", request.ItemName),
                new Param("locale", request.Locale),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ProductTypeList>(),
            SearchDefinitionsProductTypesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);

    /// <summary>
    /// Returns a list of product type definitions
    /// </summary>
    /// <param name="request">The operation's inputs</param>
    /// <param name="requestOptions">Per-request options that change the timeout, the number of retries, the headers, the log level or the hooks for this call</param>
    /// <param name="cancellationToken">Cancellation token</param>
    /// <returns>A <see cref="Task{TResult}"/> of <see cref="ApiResult{T1, T2}"/> of <see cref="ProductTypeList"/> of <see cref="SearchDefinitionsProductTypesError"/> instance.</returns>
    /// <remarks>
    /// Lists product types from the Walmart Item Classification taxonomy, optionally narrowed by <c>keywords</c> (substring search) or <c>itemName</c> (model-backed product-type recommendation for a free-text title).
    /// </remarks>
    public Task<ApiResult<ProductTypeList, SearchDefinitionsProductTypesError>> SearchDefinitionsProductTypesAsResult(SearchDefinitionsProductTypesRequest request,
        RequestOptions? requestOptions = null,
        CancellationToken cancellationToken = default) =>
        _rawClient.ExecuteResult(
            _server.DefaultCatalogItems("/definitions/v4/productTypes"),
            [],
            [
                new Param("keywords", request.Keywords),
                new Param("itemName", request.ItemName),
                new Param("locale", request.Locale),
            ],
            [],
            HttpMethod.Get,
            EmptyBody.Instance,
            JsonResponse.Create<ProductTypeList>(),
            SearchDefinitionsProductTypesError.Response,
            _auth.SellerAuth,
            requestOptions,
            cancellationToken);
}
