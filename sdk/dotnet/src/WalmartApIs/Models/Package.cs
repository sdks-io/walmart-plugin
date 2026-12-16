using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record Package
{
    [JsonPropertyName("dimensions")]
    public required PackageDimensions Dimensions
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("weight")]
    public required Weight Weight
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("insuredValue")]
    public Money? InsuredValue { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isHazmat")]
    public bool? IsHazmat { get; init; }

    /// <summary>
    /// Canonical monetary amount (string value + ISO 4217 currency code).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("sellerDeclaredValue")]
    public Money? SellerDeclaredValue { get; init; }

    /// <summary>
    /// Seller-supplied unique id for this package within the shipment.
    /// </summary>
    [JsonPropertyName("packageClientReferenceId")]
    public required string PackageClientReferenceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("items")]
    public IReadOnlyList<ItemShipping>? Items { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Package? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Dimensions.ValueEquals(other.Dimensions)
            && Weight.ValueEquals(other.Weight)
            && InsuredValue.ValueEquals(other.InsuredValue)
            && IsHazmat.ValueEquals(other.IsHazmat)
            && SellerDeclaredValue.ValueEquals(other.SellerDeclaredValue)
            && PackageClientReferenceId.ValueEquals(other.PackageClientReferenceId)
            && Items.ValueEquals(other.Items)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Dimensions);
        hash.AddValue(Weight);
        hash.AddValue(InsuredValue);
        hash.AddValue(IsHazmat);
        hash.AddValue(SellerDeclaredValue);
        hash.AddValue(PackageClientReferenceId);
        hash.AddValue(Items);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
