using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.ProductPricing;

/// <summary>
/// The inputs of the GetListingOffers operation.
/// </summary>
public sealed record GetListingOffersRequest
{
    /// <summary>
    /// Seller SKU that identifies the item in the specified marketplace. The <c>SellerSKU</c> value is qualified by the seller's <c>SellerId</c>.
    /// </summary>
    public required string SellerSku { get; init; }

    /// <summary>
    /// Filters the offer listings based on item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    public required ConditionTypeProductPricing ItemCondition { get; init; }

    /// <summary>
    /// Indicates whether to request <c>Consumer</c> or <c>Business</c> offers. The default is <c>Consumer</c>.
    /// </summary>
    public CustomerType? CustomerType { get; init; }
}
