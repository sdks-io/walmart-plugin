using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Identifiers, status, fulfillment, pricing, and line details for a purchase order.
/// </summary>
public record Order
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    [JsonPropertyName("purchaseOrderId")]
    public required string PurchaseOrderId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Customer-facing identifier for the order.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("customerOrderId")]
    public string? CustomerOrderId { get; init; }

    /// <summary>
    /// Identifier of the seller associated with the order.
    /// </summary>
    [JsonPropertyName("sellerId")]
    public required string SellerId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Current status of the order.
    /// </summary>
    [JsonPropertyName("orderStatus")]
    public required OrderStatus OrderStatus
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Type of fulfillment used for the order.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentType")]
    public FulfillmentType? FulfillmentType { get; init; }

    /// <summary>
    /// Date and time when the order was placed, in ISO 8601 format.
    /// </summary>
    [JsonPropertyName("purchaseDate")]
    public required DateTimeOffset PurchaseDate { get; init; }

    /// <summary>
    /// Date and time when the order was last updated, in ISO 8601 format.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("lastUpdatedDate")]
    public DateTimeOffset? LastUpdatedDate { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("orderTotal")]
    public Money? OrderTotal { get; init; }

    /// <summary>
    /// Postal address associated with the order.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingAddress")]
    public AddressOrders? ShippingAddress { get; init; }

    /// <summary>
    /// Order lines associated with the purchase order.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("orderLines")]
    public IReadOnlyList<OrderLine>? OrderLines { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Order? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PurchaseOrderId.ValueEquals(other.PurchaseOrderId)
            && CustomerOrderId.ValueEquals(other.CustomerOrderId)
            && SellerId.ValueEquals(other.SellerId)
            && OrderStatus.ValueEquals(other.OrderStatus)
            && FulfillmentType.ValueEquals(other.FulfillmentType)
            && PurchaseDate.ValueEquals(other.PurchaseDate)
            && LastUpdatedDate.ValueEquals(other.LastUpdatedDate)
            && OrderTotal.ValueEquals(other.OrderTotal)
            && ShippingAddress.ValueEquals(other.ShippingAddress)
            && OrderLines.ValueEquals(other.OrderLines)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PurchaseOrderId);
        hash.AddValue(CustomerOrderId);
        hash.AddValue(SellerId);
        hash.AddValue(OrderStatus);
        hash.AddValue(FulfillmentType);
        hash.AddValue(PurchaseDate);
        hash.AddValue(LastUpdatedDate);
        hash.AddValue(OrderTotal);
        hash.AddValue(ShippingAddress);
        hash.AddValue(OrderLines);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
