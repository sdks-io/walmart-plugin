using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// An MSKU and its related prep details (input).
/// </summary>
public record CommonMskuPrepDetailInput
{
    /// <summary>
    /// The merchant SKU, a merchant-supplied identifier for a specific SKU.
    /// </summary>
    [JsonPropertyName("msku")]
    [StringLength(255, MinimumLength = 1)]
    public required string Msku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The preparation category for shipping an item to Walmart's fulfillment network.
    /// </summary>
    [JsonPropertyName("prepCategory")]
    public required CommonPrepCategory PrepCategory
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// A list of preparation types associated with a preparation category.
    /// </summary>
    [JsonPropertyName("prepTypes")]
    public required IReadOnlyList<CommonPrepType> PrepTypes
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonMskuPrepDetailInput? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Msku.ValueEquals(other.Msku)
            && PrepCategory.ValueEquals(other.PrepCategory)
            && PrepTypes.ValueEquals(other.PrepTypes)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Msku);
        hash.AddValue(PrepCategory);
        hash.AddValue(PrepTypes);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
