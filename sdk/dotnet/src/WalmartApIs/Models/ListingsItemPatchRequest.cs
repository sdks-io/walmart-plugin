using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The product type and patch operations to use when partially updating a listings item.
/// </summary>
public record ListingsItemPatchRequest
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
    /// Patch operations to apply to the listing.
    /// </summary>
    [JsonPropertyName("patches")]
    public required IReadOnlyList<PatchOperation> Patches
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListingsItemPatchRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ProductType.ValueEquals(other.ProductType)
            && Patches.ValueEquals(other.Patches)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ProductType);
        hash.AddValue(Patches);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
