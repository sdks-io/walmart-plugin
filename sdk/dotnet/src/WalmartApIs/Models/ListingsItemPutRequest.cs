using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// The product type and attributes to use when creating or fully updating a listings item.
/// </summary>
public record ListingsItemPutRequest
{
    /// <summary>
    /// Walmart product type for the listing.
    /// </summary>
    [JsonPropertyName("productType")]
    public required string ProductType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Type of listing information to submit.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requirements")]
    public Requirements? Requirements { get; init; } = Requirements.Listing;

    /// <summary>
    /// Product attributes for the listing, formatted according to the product type definition schema.
    /// </summary>
    [JsonPropertyName("attributes")]
    public required IReadOnlyDictionary<string, JsonElement> Attributes
    {
        get;
        init => field = (value ?? throw new ArgumentNullException(nameof(value))).ToOrdinalDictionary();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListingsItemPutRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ProductType.ValueEquals(other.ProductType)
            && Requirements.ValueEquals(other.Requirements)
            && Attributes.ValueEquals(other.Attributes)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ProductType);
        hash.AddValue(Requirements);
        hash.AddValue(Attributes);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
