using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.ProductPricing;

/// <summary>
/// The inputs of the GetItemOffers operation.
/// </summary>
public sealed record GetItemOffersRequest
{
    /// <summary>
    /// Walmart Item ID that identifies the item.
    /// </summary>
    public required string ItemId { get; init; }

    /// <summary>
    /// Filters the offer listings based on item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    public required ConditionTypeProductPricing ItemCondition { get; init; }

    /// <summary>
    /// Indicates whether to request <c>Consumer</c> or <c>Business</c> offers. The default is <c>Consumer</c>.
    /// </summary>
    public CustomerType? CustomerType { get; init; }
}
