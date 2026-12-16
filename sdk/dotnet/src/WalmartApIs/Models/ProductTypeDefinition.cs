using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

public record ProductTypeDefinition
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("metaSchema")]
    [Format(FormatKind.Uri)]
    public string? MetaSchema { get; init; }

    /// <summary>
    /// JSON Schema for this product type's attributes
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("schema")]
    public IReadOnlyDictionary<string, JsonElement>? Schema
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requirements")]
    public IReadOnlyDictionary<string, JsonElement>? Requirements
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("propertyGroups")]
    public IReadOnlyDictionary<string, JsonElement>? PropertyGroups
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ProductTypeDefinition? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MetaSchema.ValueEquals(other.MetaSchema)
            && Schema.ValueEquals(other.Schema)
            && Requirements.ValueEquals(other.Requirements)
            && PropertyGroups.ValueEquals(other.PropertyGroups)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MetaSchema);
        hash.AddValue(Schema);
        hash.AddValue(Requirements);
        hash.AddValue(PropertyGroups);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
