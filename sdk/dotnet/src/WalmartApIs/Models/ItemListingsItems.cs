using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Listing details for a seller SKU.
/// </summary>
public record ItemListingsItems
{
    /// <summary>
    /// Seller SKU that identifies the listing.
    /// </summary>
    [JsonPropertyName("sku")]
    public required string Sku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Listing summaries for each marketplace.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("summaries")]
    public IReadOnlyList<ItemSummaryByMarketplace>? Summaries { get; init; }

    /// <summary>
    /// Item attributes for the listing, represented as key-value pairs.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("attributes")]
    public IReadOnlyDictionary<string, JsonElement>? Attributes
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    /// <summary>
    /// Issues associated with the listing, such as validation errors or warnings.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("issues")]
    public IReadOnlyList<Issue>? Issues { get; init; }

    /// <summary>
    /// Listing offers for each marketplace.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("offers")]
    public IReadOnlyList<ItemOfferByMarketplace>? Offers { get; init; }

    /// <summary>
    /// Fulfillment availability information for the listing.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fulfillmentAvailability")]
    public IReadOnlyList<FulfillmentAvailability>? FulfillmentAvailability { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ItemListingsItems? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Sku.ValueEquals(other.Sku)
            && Summaries.ValueEquals(other.Summaries)
            && Attributes.ValueEquals(other.Attributes)
            && Issues.ValueEquals(other.Issues)
            && Offers.ValueEquals(other.Offers)
            && FulfillmentAvailability.ValueEquals(other.FulfillmentAvailability)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Sku);
        hash.AddValue(Summaries);
        hash.AddValue(Attributes);
        hash.AddValue(Issues);
        hash.AddValue(Offers);
        hash.AddValue(FulfillmentAvailability);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
