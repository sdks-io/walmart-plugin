using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ShippingConfigurationRequest
{
    [JsonPropertyName("regions")]
    public required IReadOnlyList<RegionRequest> Regions
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Address types the configuration applies to. Known values today: STREET, PO_BOX, MILITARY.
    /// </summary>
    [JsonPropertyName("addressTypes")]
    public required IReadOnlyList<string> AddressTypes
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Expected transit time for the configuration, in days.
    /// </summary>
    [JsonPropertyName("transitTime")]
    public required int TransitTime { get; init; }

    /// <summary>
    /// Minimum transit time for the configuration, in days.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("minTransitTime")]
    public int? MinTransitTime { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("perShippingCharge")]
    public PerShippingChargeRequest? PerShippingCharge { get; init; }

    /// <summary>
    /// Tiered shipping charges, used with the TIERED_PRICING rate model.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("tieredShippingCharges")]
    public IReadOnlyList<TieredShippingChargeRequest>? TieredShippingCharges { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ShippingConfigurationRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Regions.ValueEquals(other.Regions)
            && AddressTypes.ValueEquals(other.AddressTypes)
            && TransitTime.ValueEquals(other.TransitTime)
            && MinTransitTime.ValueEquals(other.MinTransitTime)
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
        hash.AddValue(MinTransitTime);
        hash.AddValue(PerShippingCharge);
        hash.AddValue(TieredShippingCharges);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
