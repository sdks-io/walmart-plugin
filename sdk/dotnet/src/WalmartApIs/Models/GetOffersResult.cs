using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Offer results returned by the <c>getListingOffers</c> and <c>getItemOffers</c> operations, including summary pricing and individual offers.
/// </summary>
public record GetOffersResult
{
    /// <summary>
    /// Walmart Marketplace identifier associated with the offer results.
    /// </summary>
    [JsonPropertyName("marketplaceId")]
    public required string MarketplaceId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart Item ID that identifies the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("walmartItemId")]
    public string? WalmartItemId { get; init; }

    /// <summary>
    /// Seller stock keeping unit (SKU) that identifies the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SKU")]
    public string? Sku { get; init; }

    /// <summary>
    /// Indicates the item condition. Possible values are <c>New</c>, <c>Restored</c>, and <c>Pre-Owned</c>.
    /// </summary>
    [JsonPropertyName("ItemCondition")]
    public required ConditionTypeProductPricing ItemCondition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Status of the offer request for the item.
    /// </summary>
    [JsonPropertyName("status")]
    public required string Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Marketplace and item identifiers associated with the offer results.
    /// </summary>
    [JsonPropertyName("Identifier")]
    public required ItemIdentifierProductPricing Identifier
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Price and offer summary for the item, including <c>LowestPrices</c>, <c>BuyBoxPrices</c>, and <c>NumberOfOffers</c>.
    /// </summary>
    [JsonPropertyName("Summary")]
    public required Summary Summary
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Offer details returned for the item. The list contains the number of entries specified by <c>TotalOfferCount</c> in <c>Summary</c>, or 20 entries, whichever is fewer.
    /// </summary>
    [JsonPropertyName("Offers")]
    [MaxLength(20)]
    public required IReadOnlyList<OfferDetail> Offers
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetOffersResult? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MarketplaceId.ValueEquals(other.MarketplaceId)
            && WalmartItemId.ValueEquals(other.WalmartItemId)
            && Sku.ValueEquals(other.Sku)
            && ItemCondition.ValueEquals(other.ItemCondition)
            && Status.ValueEquals(other.Status)
            && Identifier.ValueEquals(other.Identifier)
            && Summary.ValueEquals(other.Summary)
            && Offers.ValueEquals(other.Offers)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MarketplaceId);
        hash.AddValue(WalmartItemId);
        hash.AddValue(Sku);
        hash.AddValue(ItemCondition);
        hash.AddValue(Status);
        hash.AddValue(Identifier);
        hash.AddValue(Summary);
        hash.AddValue(Offers);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
