using System;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Requests.Settlement;

/// <summary>
/// The inputs of the SearchTransactions operation.
/// </summary>
public sealed record SearchTransactionsRequest
{
    /// <summary>
    /// Maximum number of results to return per page.
    /// </summary>
    [Minimum(1)]
    [Maximum(100)]
    public int PageSize { get; init; } = 10;

    /// <summary>
    /// Opaque cursor from a prior response; omit for first page
    /// </summary>
    public string? NextToken { get; init; }

    /// <summary>
    /// Only return transactions posted after (or on) this date/time (ISO 8601).
    /// </summary>
    public DateTimeOffset? PostedAfter { get; init; }

    /// <summary>
    /// Only return transactions posted before (but not on) this date/time (ISO 8601).
    /// </summary>
    public DateTimeOffset? PostedBefore { get; init; }
}
