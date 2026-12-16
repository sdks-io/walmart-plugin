using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record FulfillmentPreviewShipment
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("earliestShipDate")]
    public DateTimeOffset? EarliestShipDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("latestShipDate")]
    public DateTimeOffset? LatestShipDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("earliestArrivalDate")]
    public DateTimeOffset? EarliestArrivalDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("latestArrivalDate")]
    public DateTimeOffset? LatestArrivalDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingNotes")]
    public IReadOnlyList<string>? ShippingNotes { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(FulfillmentPreviewShipment? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return EarliestShipDate.ValueEquals(other.EarliestShipDate)
            && LatestShipDate.ValueEquals(other.LatestShipDate)
            && EarliestArrivalDate.ValueEquals(other.EarliestArrivalDate)
            && LatestArrivalDate.ValueEquals(other.LatestArrivalDate)
            && ShippingNotes.ValueEquals(other.ShippingNotes)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(EarliestShipDate);
        hash.AddValue(LatestShipDate);
        hash.AddValue(EarliestArrivalDate);
        hash.AddValue(LatestArrivalDate);
        hash.AddValue(ShippingNotes);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
