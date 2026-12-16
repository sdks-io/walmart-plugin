using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Requests.ShippingTemplateApi;

/// <summary>
/// The inputs of the ListShippingTemplates operation.
/// </summary>
public sealed record ListShippingTemplatesRequest
{
    /// <summary>
    /// Maximum number of shipping templates to return per page.
    /// </summary>
    [Minimum(1)]
    [Maximum(200)]
    public int PageSize { get; init; } = 100;

    /// <summary>
    /// Pagination token returned in <c>payload.nextToken</c> from the previous response. Use it to retrieve the next page of shipping templates.
    /// </summary>
    public string? NextToken { get; init; }
}
