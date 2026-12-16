using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Requests.ProductPricing;

/// <summary>
/// The inputs of the GetPricing operation.
/// </summary>
public sealed record GetPricingRequest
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
    /// Filters the offer listings based on item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    public ConditionTypeProductPricing? ItemCondition { get; init; }

    /// <summary>
    /// Filters pricing information by business-to-consumer (<c>B2C</c>) or business-to-business (<c>B2B</c>) offer type. Default is <c>B2C</c>.
    /// </summary>
    public OfferCustomerType? OfferType { get; init; }
}
