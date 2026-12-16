using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.ProductPricing;

/// <summary>
/// The inputs of the GetCompetitivePricing operation.
/// </summary>
public sealed record GetCompetitivePricingRequest
{
    /// <summary>
    /// Indicates whether Walmart Item ID values or seller SKU values are used to identify the requested items. Defaults to <c>Sku</c> when omitted.
    /// </summary>
    public ItemType ItemType { get; init; } = ItemType.Sku;

    /// <summary>
    /// Seller SKUs that identify the items to return. Supports up to 20 values.
    /// </summary>
    [MaxLength(20)]
    public IReadOnlyList<string>? Skus { get; init; }

    /// <summary>
    /// Walmart Item IDs that identify the items to return. Supports up to 20 values.
    /// </summary>
    [MaxLength(20)]
    public IReadOnlyList<string>? WalmartItemIds { get; init; }

    /// <summary>
    /// Indicates whether to request <c>Consumer</c> or <c>Business</c> offers. The default is <c>Consumer</c>.
    /// </summary>
    public CustomerType? CustomerType { get; init; }
}
