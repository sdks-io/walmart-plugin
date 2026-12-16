using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ShippingConfiguration
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("regions")]
    public IReadOnlyList<Region>? Regions { get; init; }

    /// <summary>
    /// Address types the configuration applies to. Known values today: STREET, PO_BOX, MILITARY.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("addressTypes")]
    public IReadOnlyList<string>? AddressTypes { get; init; }

    /// <summary>
    /// Expected transit time for the configuration, in days.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("transitTime")]
    public int? TransitTime { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("perShippingCharge")]
    public PerShippingCharge? PerShippingCharge { get; init; }

    /// <summary>
    /// Tiered shipping charges, used with the TIERED_PRICING rate model.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("tieredShippingCharges")]
    public IReadOnlyList<TieredShippingCharge>? TieredShippingCharges { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShippingConfiguration? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Regions.ValueEquals(other.Regions)
            && AddressTypes.ValueEquals(other.AddressTypes)
            && TransitTime.ValueEquals(other.TransitTime)
            && PerShippingCharge.ValueEquals(other.PerShippingCharge)
            && TieredShippingCharges.ValueEquals(other.TieredShippingCharges)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Regions);
        hash.AddValue(AddressTypes);
        hash.AddValue(TransitTime);
        hash.AddValue(PerShippingCharge);
        hash.AddValue(TieredShippingCharges);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
