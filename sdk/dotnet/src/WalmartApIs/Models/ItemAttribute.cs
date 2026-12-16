using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Value and language information for a product attribute.
/// </summary>
public record ItemAttribute
{
    /// <summary>
    /// Human-readable value of the product attribute.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("displayValue")]
    public string? DisplayValue { get; init; }

    /// <summary>
    /// Machine-readable value of the product attribute.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("value")]
    public IReadOnlyDictionary<string, JsonElement>? Value
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    /// <summary>
    /// Language code for the attribute value, such as <c>en-US</c> or <c>fr-CA</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("language")]
    public string? Language { get; init; } = "en_US";

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ItemAttribute? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return DisplayValue.ValueEquals(other.DisplayValue)
            && Value.ValueEquals(other.Value)
            && Language.ValueEquals(other.Language)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(DisplayValue);
        hash.AddValue(Value);
        hash.AddValue(Language);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
