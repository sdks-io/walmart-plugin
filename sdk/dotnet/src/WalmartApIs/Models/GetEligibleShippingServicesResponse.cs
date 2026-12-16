using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record GetEligibleShippingServicesResponse
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingServiceList")]
    public IReadOnlyList<ShippingService>? ShippingServiceList { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("rejectedShippingServiceList")]
    public IReadOnlyList<RejectedShippingService>? RejectedShippingServiceList { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetEligibleShippingServicesResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ShippingServiceList.ValueEquals(other.ShippingServiceList)
            && RejectedShippingServiceList.ValueEquals(other.RejectedShippingServiceList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ShippingServiceList);
        hash.AddValue(RejectedShippingServiceList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
