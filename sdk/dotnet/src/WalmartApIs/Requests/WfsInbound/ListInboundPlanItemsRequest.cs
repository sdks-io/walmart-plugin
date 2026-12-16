using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the ListInboundPlanItems operation.
/// </summary>
public sealed record ListInboundPlanItemsRequest
{
    /// <summary>
    /// Unique identifier of the inbound plan.
    /// </summary>
    public required string PlanId { get; init; }

    /// <summary>
    /// Maximum number of items to return in the response.
    /// </summary>
    [Minimum(1)]
    [Maximum(30)]
    public int? PageSize { get; init; }

    /// <summary>
    /// Pagination token returned in a previous response. Specify this parameter to retrieve the next page of results.
    /// </summary>
    public string? PaginationToken { get; init; }
}
