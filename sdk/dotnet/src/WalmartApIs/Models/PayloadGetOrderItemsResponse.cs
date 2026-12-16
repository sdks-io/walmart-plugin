using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Payload containing the purchase order ID and line items.
/// </summary>
public record PayloadGetOrderItemsResponse
{
    /// <summary>
    /// Purchase order identifier assigned by Walmart.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("purchaseOrderId")]
    public string? PurchaseOrderId { get; init; }

    /// <summary>
    /// List of line items associated with the purchase order.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("orderItems")]
    public IReadOnlyList<OrderLine>? OrderItems { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PayloadGetOrderItemsResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return PurchaseOrderId.ValueEquals(other.PurchaseOrderId)
            && OrderItems.ValueEquals(other.OrderItems)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(PurchaseOrderId);
        hash.AddValue(OrderItems);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
