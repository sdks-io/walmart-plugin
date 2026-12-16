using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// A way to configure this packing option.
/// </summary>
public record CommonPackingConfiguration
{
    /// <summary>
    /// The box content information sources that are allowed.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("boxPackingMethods")]
    public IReadOnlyList<CommonBoxContentInformationSource>? BoxPackingMethods { get; init; }

    /// <summary>
    /// The requirements for a box in the packing option.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("boxRequirements")]
    public CommonBoxRequirements? BoxRequirements { get; init; }

    /// <summary>
    /// A list of supported shipping requirements for this packing configuration.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingRequirements")]
    public IReadOnlyList<CommonShippingRequirements>? ShippingRequirements { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonPackingConfiguration? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return BoxPackingMethods.ValueEquals(other.BoxPackingMethods)
            && BoxRequirements.ValueEquals(other.BoxRequirements)
            && ShippingRequirements.ValueEquals(other.ShippingRequirements)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(BoxPackingMethods);
        hash.AddValue(BoxRequirements);
        hash.AddValue(ShippingRequirements);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
