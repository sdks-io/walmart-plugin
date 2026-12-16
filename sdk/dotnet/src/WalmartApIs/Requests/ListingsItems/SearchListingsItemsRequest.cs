using System.Collections.Generic;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.ListingsItems;

/// <summary>
/// The inputs of the SearchListingsItems operation.
/// </summary>
public sealed record SearchListingsItemsRequest
{
    /// <summary>
    /// Unique identifier of the seller.
    /// </summary>
    public required string SellerId { get; init; }

    public required IReadOnlyList<string> MarketplaceIds { get; init; }

    /// <summary>
    /// Listing details to include in the response, such as summaries, attributes, issues, and offers.
    /// </summary>
    public IReadOnlyList<IncludedDatumSearchListingsItems>? IncludedData { get; init; }

    /// <summary>
    /// Listing field to search by, such as product name, seller SKU, GTIN, or
    /// Walmart item ID. Specify the value to search for in <c>identifierValue</c>.
    /// </summary>
    public IdentifierTypeListingsItems? IdentifierType { get; init; }

    /// <summary>
    /// Value to search for in the field selected by <c>identifierType</c>. For example,
    /// if <c>identifierType</c> is <c>sku</c>, enter the seller SKU you want to find. This
    /// parameter is ignored if <c>identifierType</c> is omitted.
    /// </summary>
    public string? IdentifierValue { get; init; }

    /// <summary>
    /// Filter listings by their stage in the listing lifecycle. You can specify
    /// multiple statuses; the response includes listings that match at least one of them.
    /// </summary>
    public IReadOnlyList<string>? LifecycleStatus { get; init; }

    /// <summary>
    /// Filter listings by publication status. You can specify multiple statuses;
    /// the response includes listings that match at least one of them.
    /// </summary>
    public IReadOnlyList<string>? PublishedStatus { get; init; }

    /// <summary>
    /// Filter listings by the reason they are unpublished. You can specify multiple
    /// reasons; the response includes listings that match at least one of them.
    /// </summary>
    public IReadOnlyList<string>? UnpublishedReasons { get; init; }

    /// <summary>
    /// Filter listings by inventory status. If you provide multiple statuses,
    /// a listing is returned if it matches at least one status.
    /// </summary>
    public IReadOnlyList<string>? InventoryStatus { get; init; }

    /// <summary>
    /// Filter listings by fulfillment type. If you provide multiple types,
    /// a listing is returned if it matches at least one type.
    /// </summary>
    public IReadOnlyList<string>? FulfillmentType { get; init; }

    /// <summary>
    /// Minimum customer rating for listings in the results. Listings with this rating or higher are included.
    /// </summary>
    public double? MinCustomerRating { get; init; }

    /// <summary>
    /// Maximum customer rating for listings in the results. Listings with this rating or lower are included.
    /// </summary>
    public double? MaxCustomerRating { get; init; }

    /// <summary>
    /// Minimum price for listings in the results. Listings with this price or higher are included.
    /// </summary>
    public double? MinPrice { get; init; }

    /// <summary>
    /// Maximum price for listings in the results. Listings with this price or lower are included.
    /// </summary>
    public double? MaxPrice { get; init; }

    /// <summary>
    /// Field used to sort the results. For example, use <c>customerRating</c> to sort listings by customer rating.
    /// </summary>
    public SortBy? SortBy { get; init; }

    /// <summary>
    /// Order in which to sort the results. Use <c>ASC</c> for ascending or <c>DESC</c> for descending. This parameter is ignored if <c>sortBy</c> is omitted.
    /// </summary>
    public SortOrder SortOrder { get; init; } = SortOrder.Asc;

    /// <summary>
    /// Maximum number of listings to return per page.
    /// </summary>
    [Minimum(1)]
    [Maximum(20)]
    public int PageSize { get; init; } = 10;

    /// <summary>
    /// Token used to retrieve the next page of results. Pass the <c>nextToken</c> returned in the previous response.
    /// </summary>
    public string? PageToken { get; init; }
}
