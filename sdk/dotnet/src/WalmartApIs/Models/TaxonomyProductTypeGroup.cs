using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record TaxonomyProductTypeGroup
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("productTypeGroupName")]
    public string? ProductTypeGroupName { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("description")]
    public string? Description { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("productTypes")]
    public IReadOnlyList<ProductTypeSummary>? ProductTypes { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(TaxonomyProductTypeGroup? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ProductTypeGroupName.ValueEquals(other.ProductTypeGroupName)
            && Description.ValueEquals(other.Description)
            && ProductTypes.ValueEquals(other.ProductTypes)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ProductTypeGroupName);
        hash.AddValue(Description);
        hash.AddValue(ProductTypes);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
