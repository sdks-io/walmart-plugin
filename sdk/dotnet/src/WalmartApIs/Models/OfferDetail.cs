using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Pricing, fulfillment, shipping, condition, and seller information for an offer.
/// </summary>
public record OfferDetail
{
    /// <summary>
    /// Indicates whether the offer belongs to the seller making the request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("MyOffer")]
    public bool? MyOffer { get; init; }

    /// <summary>
    /// Indicates whether the offer is business-to-consumer (<c>B2C</c>) or business-to-business (<c>B2B</c>).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("offerType")]
    public OfferCustomerType? OfferType { get; init; }

    /// <summary>
    /// Item subcondition. Possible values are <c>New</c>, <c>Mint</c>, <c>Very Good</c>, <c>Good</c>, <c>Acceptable</c>, <c>Poor</c>, <c>Club</c>, <c>OEM</c>, <c>Warranty</c>, <c>Refurbished Warranty</c>, <c>Refurbished</c>, <c>Open Box</c>, and <c>Other</c>.
    /// </summary>
    [JsonPropertyName("SubCondition")]
    public required string SubCondition
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Name of the seller associated with the offer.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SellerName")]
    public string? SellerName { get; init; }

    /// <summary>
    /// Information about the condition of the item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("ConditionNotes")]
    public string? ConditionNotes { get; init; }

    /// <summary>
    /// Seller feedback information, including the percentage of positive feedback and total number of ratings.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("SellerFeedbackRating")]
    public SellerFeedbackType? SellerFeedbackRating { get; init; }

    /// <summary>
    /// Estimated time range in which an item is likely to ship after an order is placed.
    /// </summary>
    [JsonPropertyName("ShippingTime")]
    public required DetailedShippingTimeType ShippingTime
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("ListingPrice")]
    public required MoneyType ListingPrice
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Item pricing information for bulk purchases.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("quantityDiscountPrices")]
    public IReadOnlyList<QuantityDiscountPriceType>? QuantityDiscountPrices { get; init; }

    /// <summary>
    /// Currency type and monetary value.
    /// </summary>
    [JsonPropertyName("Shipping")]
    public required MoneyType Shipping
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// State and country from which the item ships.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("ShipsFrom")]
    public ShipsFromType? ShipsFrom { get; init; }

    /// <summary>
    /// Indicates whether Walmart Fulfillment Services (WFS) fulfills the offer.
    /// </summary>
    [JsonPropertyName("IsFulfilledByWFS")]
    public required bool IsFulfilledByWfs { get; init; }

    /// <summary>
    /// Walmart Fulfillment Services (WFS) Prime eligibility information for the offer.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("WFSPrimeDetails")]
    public WfsPrimeDetailsType? WfsPrimeDetails { get; init; }

    /// <summary>
    /// Indicates whether the offer is currently the Buy Box winner.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("IsBuyBoxWinner")]
    public bool? IsBuyBoxWinner { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(OfferDetail? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MyOffer.ValueEquals(other.MyOffer)
            && OfferType.ValueEquals(other.OfferType)
            && SubCondition.ValueEquals(other.SubCondition)
            && SellerName.ValueEquals(other.SellerName)
            && ConditionNotes.ValueEquals(other.ConditionNotes)
            && SellerFeedbackRating.ValueEquals(other.SellerFeedbackRating)
            && ShippingTime.ValueEquals(other.ShippingTime)
            && ListingPrice.ValueEquals(other.ListingPrice)
            && QuantityDiscountPrices.ValueEquals(other.QuantityDiscountPrices)
            && Shipping.ValueEquals(other.Shipping)
            && ShipsFrom.ValueEquals(other.ShipsFrom)
            && IsFulfilledByWfs.ValueEquals(other.IsFulfilledByWfs)
            && WfsPrimeDetails.ValueEquals(other.WfsPrimeDetails)
            && IsBuyBoxWinner.ValueEquals(other.IsBuyBoxWinner)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MyOffer);
        hash.AddValue(OfferType);
        hash.AddValue(SubCondition);
        hash.AddValue(SellerName);
        hash.AddValue(ConditionNotes);
        hash.AddValue(SellerFeedbackRating);
        hash.AddValue(ShippingTime);
        hash.AddValue(ListingPrice);
        hash.AddValue(QuantityDiscountPrices);
        hash.AddValue(Shipping);
        hash.AddValue(ShipsFrom);
        hash.AddValue(IsFulfilledByWfs);
        hash.AddValue(WfsPrimeDetails);
        hash.AddValue(IsBuyBoxWinner);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
