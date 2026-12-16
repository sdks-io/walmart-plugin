using System.Collections.Generic;

namespace WalmartApIs.Requests.ListingsItems;

/// <summary>
/// The inputs of the DeleteListingsItem operation.
/// </summary>
public sealed record DeleteListingsItemRequest
{
    /// <summary>
    /// Unique identifier of the seller.
    /// </summary>
    public required string SellerId { get; init; }

    /// <summary>
    /// Seller SKU that identifies the listing.
    /// </summary>
    public required string Sku { get; init; }

    public required IReadOnlyList<string> MarketplaceIds { get; init; }

    /// <summary>
    /// Locale used for issue messages. Defaults to <c>en_US</c>.
    /// </summary>
    public string IssueLocale { get; init; } = "en_US";
}
