using System.Collections.Generic;
using WalmartApIs.Models;

namespace WalmartApIs.Requests.ListingsItems;

/// <summary>
/// The inputs of the PatchListingsItem operation.
/// </summary>
public sealed record PatchListingsItemRequest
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

    /// <summary>
    /// Information required to partially update a listing.
    /// </summary>
    public required ListingsItemPatchRequest Body { get; init; }
}
