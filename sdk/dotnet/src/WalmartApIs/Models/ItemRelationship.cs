using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Relationship information between catalog items.
/// </summary>
public record ItemRelationship
{
    /// <summary>
    /// Type of relationship, such as <c>VARIATION</c>, <c>ACCESSORY</c>, or <c>BUNDLE_COMPONENT</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("type")]
    public TypeEnum? Type { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("childItems")]
    public IReadOnlyList<RelatedItem>? ChildItems { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("parentItems")]
    public IReadOnlyList<RelatedItem>? ParentItems { get; init; }

    /// <summary>
    /// Attributes used to distinguish product variations, such as color and size.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("variationTheme")]
    public VariationTheme? VariationTheme { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ItemRelationship? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Type.ValueEquals(other.Type)
            && ChildItems.ValueEquals(other.ChildItems)
            && ParentItems.ValueEquals(other.ParentItems)
            && VariationTheme.ValueEquals(other.VariationTheme)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Type);
        hash.AddValue(ChildItems);
        hash.AddValue(ParentItems);
        hash.AddValue(VariationTheme);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
