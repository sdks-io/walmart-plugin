using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GetShipmentItems operation.
/// </summary>
public sealed record GetShipmentItemsRequest
{
    /// <summary>
    /// Which date field <c>dateRangeValue</c> filters on (upstream <c>dateRangeFilter</c>).
    /// </summary>
    public DateRangeFilter? DateRangeFilter { get; init; }

    /// <summary>
    /// ISO 8601 datetime paired with <c>dateRangeFilter</c> (upstream <c>dateRangeValue</c>).
    /// </summary>
    public string? DateRangeValue { get; init; }

    /// <summary>
    /// The number of items to return in the response matching the given query.
    /// </summary>
    [Minimum(1)]
    [Maximum(100)]
    public int PageSize { get; init; } = 10;

    /// <summary>
    /// A token to fetch the next page of a previous <c>getShipmentItems</c> query. Pass the value of <c>pagination.nextToken</c> from a previous response. Forwarded upstream as <c>nextToken</c> (already lowerCamelCase on this op, unlike <c>getShipments</c>' <c>NextToken</c>).
    /// </summary>
    public string? PaginationToken { get; init; }
}
