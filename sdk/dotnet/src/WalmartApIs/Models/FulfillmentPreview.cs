using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record FulfillmentPreview
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingSpeedCategory")]
    public ShippingSpeedCategory? ShippingSpeedCategory { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentPreviewShipments")]
    public IReadOnlyList<FulfillmentPreviewShipment>? FulfillmentPreviewShipments { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isFulfillable")]
    public bool? IsFulfillable { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isCODCapable")]
    public bool? IsCodCapable { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("estimatedFees")]
    public IReadOnlyList<Fee>? EstimatedFees { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(FulfillmentPreview? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShippingSpeedCategory.ValueEquals(other.ShippingSpeedCategory)
            && FulfillmentPreviewShipments.ValueEquals(other.FulfillmentPreviewShipments)
            && IsFulfillable.ValueEquals(other.IsFulfillable)
            && IsCodCapable.ValueEquals(other.IsCodCapable)
            && EstimatedFees.ValueEquals(other.EstimatedFees)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShippingSpeedCategory);
        hash.AddValue(FulfillmentPreviewShipments);
        hash.AddValue(IsFulfillable);
        hash.AddValue(IsCodCapable);
        hash.AddValue(EstimatedFees);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
