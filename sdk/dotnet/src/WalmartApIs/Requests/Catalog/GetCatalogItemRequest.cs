using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.Catalog;

/// <summary>
/// The inputs of the GetCatalogItem operation.
/// </summary>
public sealed record GetCatalogItemRequest
{
    /// <summary>
    /// Specifies the 14-digit GTIN to retrieve.
    /// </summary>
    [RegularExpression("^\\d{14}$")]
    public required string Gtin { get; init; }

    /// <summary>
    /// Walmart Marketplace identifiers that scope the request. Use <c>WALMART_US</c> for the US marketplace.
    /// </summary>
    [MaxLength(1)]
    public required IReadOnlyList<string> MarketplaceIds { get; init; }

    /// <summary>
    /// Product information sections to include in the response.
    /// </summary>
    public IReadOnlyList<IncludedDatum>? IncludedData { get; init; }
}
