using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record Payload
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentOrder")]
    public FulfillmentOrder? FulfillmentOrder { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentOrderItems")]
    public IReadOnlyList<FulfillmentOrderItem>? FulfillmentOrderItems { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentShipments")]
    public IReadOnlyList<FulfillmentShipment>? FulfillmentShipments { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Payload? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return FulfillmentOrder.ValueEquals(other.FulfillmentOrder)
            && FulfillmentOrderItems.ValueEquals(other.FulfillmentOrderItems)
            && FulfillmentShipments.ValueEquals(other.FulfillmentShipments)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(FulfillmentOrder);
        hash.AddValue(FulfillmentOrderItems);
        hash.AddValue(FulfillmentShipments);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
