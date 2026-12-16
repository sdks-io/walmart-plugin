using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// An MSKU and its related prep details.
/// </summary>
public record CommonMskuPrepDetail
{
    /// <summary>
    /// A constraint that applies to all owners. If no constraint is specified, defer to any individual owner constraints.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("allOwnersConstraint")]
    public CommonAllOwnersConstraint? AllOwnersConstraint { get; init; }

    /// <summary>
    /// A constraint that can apply to an individual owner.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("labelOwnerConstraint")]
    public CommonOwnerConstraint? LabelOwnerConstraint { get; init; }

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
    /// A constraint that can apply to an individual owner.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepOwnerConstraint")]
    public CommonOwnerConstraint? PrepOwnerConstraint { get; init; }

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

    public virtual bool Equals(CommonMskuPrepDetail? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return AllOwnersConstraint.ValueEquals(other.AllOwnersConstraint)
            && LabelOwnerConstraint.ValueEquals(other.LabelOwnerConstraint)
            && Msku.ValueEquals(other.Msku)
            && PrepCategory.ValueEquals(other.PrepCategory)
            && PrepOwnerConstraint.ValueEquals(other.PrepOwnerConstraint)
            && PrepTypes.ValueEquals(other.PrepTypes)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(AllOwnersConstraint);
        hash.AddValue(LabelOwnerConstraint);
        hash.AddValue(Msku);
        hash.AddValue(PrepCategory);
        hash.AddValue(PrepOwnerConstraint);
        hash.AddValue(PrepTypes);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
