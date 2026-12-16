using WalmartApIs.Models;

namespace WalmartApIs.Requests.ProductFees;

/// <summary>
/// The inputs of the GetMyFeesEstimateForItem operation.
/// </summary>
public sealed record GetMyFeesEstimateForItemRequest
{
    /// <summary>
    /// Walmart Item ID of the item.
    /// </summary>
    public required string WalmartItemId { get; init; }

    /// <summary>
    /// Pricing and fulfillment information used to estimate fees for the item.
    /// </summary>
    public required GetMyFeesEstimateRequest Body { get; init; }
}
