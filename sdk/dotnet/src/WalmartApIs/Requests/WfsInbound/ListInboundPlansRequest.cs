using System.ComponentModel.DataAnnotations;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the ListInboundPlans operation.
/// </summary>
public sealed record ListInboundPlansRequest
{
    /// <summary>
    /// Maximum number of inbound plans to return in the response.
    /// </summary>
    [Minimum(1)]
    [Maximum(30)]
    public int PageSize { get; init; } = 10;

    /// <summary>
    /// Pagination token returned in a previous response. Specify this parameter to retrieve the next page of results.
    /// </summary>
    [StringLength(1024, MinimumLength = 0)]
    public string? PaginationToken { get; init; }

    /// <summary>
    /// Filters results by inbound plan status. Supported values are <c>ACTIVE</c>, <c>VOIDED</c>, <c>SHIPPED</c>, and <c>ERRORED</c>.
    /// </summary>
    public string? Status { get; init; }

    /// <summary>
    /// Field used to sort the returned inbound plans.
    /// </summary>
    public string? SortBy { get; init; }

    /// <summary>
    /// Sort direction for the returned inbound plans. Supported values are <c>ASC</c> and <c>DESC</c>.
    /// </summary>
    public string? SortOrder { get; init; }
}
