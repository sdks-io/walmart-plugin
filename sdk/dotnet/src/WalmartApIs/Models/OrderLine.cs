using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Item, quantity, price, and fulfillment details for a line in a purchase order.
/// </summary>
public record OrderLine
{
    /// <summary>
    /// Line identifier within the purchase order.
    /// </summary>
    [JsonPropertyName("lineNumber")]
    public required string LineNumber
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Seller SKU identifying the item.
    /// </summary>
    [JsonPropertyName("sellerSku")]
    public required string SellerSku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart item identifier.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("walmartItemId")]
    public string? WalmartItemId { get; init; }

    /// <summary>
    /// Name of the ordered product.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("productName")]
    public string? ProductName { get; init; }

    /// <summary>
    /// Quantity ordered for this line.
    /// </summary>
    [JsonPropertyName("quantity")]
    public required QuantityWithUnit Quantity
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Price of the item on the order line.
    /// </summary>
    [JsonPropertyName("itemPrice")]
    public required Money ItemPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Current status of the order line.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("lineStatus")]
    public LineStatus? LineStatus { get; init; }

    /// <summary>
    /// Walmart ship node identifier for Walmart Fulfillment Services (WFS) orders.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipNode")]
    public string? ShipNode { get; init; }

    /// <summary>
    /// Fulfillment option associated with the order line.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentOption")]
    public FulfillmentOption? FulfillmentOption { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
