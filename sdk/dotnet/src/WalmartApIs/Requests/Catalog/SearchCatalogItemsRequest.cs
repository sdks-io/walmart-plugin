using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using WalmartApIs.Core.Validation.Attributes;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.Catalog;

/// <summary>
/// The inputs of the SearchCatalogItems operation.
/// </summary>
public sealed record SearchCatalogItemsRequest
{
    /// <summary>
    /// Walmart Marketplace identifiers that scope the request. Use <c>WALMART_US</c> for the US marketplace.
    /// </summary>
    [MaxLength(1)]
    public required IReadOnlyList<string> MarketplaceIds { get; init; }

    /// <summary>
    /// Keywords used to search for matching catalog items.
    /// </summary>
    [MaxLength(500)]
    public string? Keywords { get; init; }

    /// <summary>
    /// Comma-separated Walmart Item IDs to search for, with a maximum of 20 IDs.
    /// </summary>
    public string? WalmartItemIds { get; init; }

    /// <summary>
    /// Seller-defined stock keeping unit (SKU) used to search for catalog items.
    /// </summary>
    [MaxLength(50)]
    public string? SellerSku { get; init; }

    /// <summary>
    /// Global Trade Item Number (GTIN) used to search for catalog items. Must contain 14 digits.
    /// </summary>
    [RegularExpression("^\\d{14}$")]
    public string? Gtin { get; init; }

    /// <summary>
    /// Universal Product Code (UPC) used to search for catalog items. Must contain 12 digits.
    /// </summary>
    [RegularExpression("^\\d{12}$")]
    public string? Upc { get; init; }

    /// <summary>
    /// Product information sections to include in the response.
    /// </summary>
    public IReadOnlyList<IncludedDatum>? IncludedData { get; init; }

    /// <summary>
    /// Maximum number of results requested per page (1–20). Defaults to 10.
    /// </summary>
    [Minimum(1)]
    [Maximum(20)]
    public int PageSize { get; init; } = 10;

    /// <summary>
    /// Token for requesting another page, when cursor-based pagination is supported.
    /// </summary>
    public string? PageToken { get; init; }
}
