using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record FulfillmentOrder
{
    /// <summary>
    /// Seller-defined order ID
    /// </summary>
    [JsonPropertyName("sellerFulfillmentOrderId")]
    public required string SellerFulfillmentOrderId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("marketplaceId")]
    public string? MarketplaceId { get; init; }

    /// <summary>
    /// Order ID shown to the recipient
    /// </summary>
    [JsonPropertyName("displayableOrderId")]
    public required string DisplayableOrderId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("displayableOrderDate")]
    public DateTimeOffset? DisplayableOrderDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("displayableOrderComment")]
    public string? DisplayableOrderComment { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingSpeedCategory")]
    public ShippingSpeedCategory? ShippingSpeedCategory { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("destinationAddress")]
    public AddressFulfillmentOutboundWfs? DestinationAddress { get; init; }

    [JsonPropertyName("fulfillmentOrderStatus")]
    public required FulfillmentOrderStatus FulfillmentOrderStatus
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("statusUpdatedAt")]
    public DateTimeOffset? StatusUpdatedAt { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("notificationEmails")]
    public IReadOnlyList<string>? NotificationEmails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(FulfillmentOrder? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return SellerFulfillmentOrderId.ValueEquals(other.SellerFulfillmentOrderId)
            && MarketplaceId.ValueEquals(other.MarketplaceId)
            && DisplayableOrderId.ValueEquals(other.DisplayableOrderId)
            && DisplayableOrderDate.ValueEquals(other.DisplayableOrderDate)
            && DisplayableOrderComment.ValueEquals(other.DisplayableOrderComment)
            && ShippingSpeedCategory.ValueEquals(other.ShippingSpeedCategory)
            && DestinationAddress.ValueEquals(other.DestinationAddress)
            && FulfillmentOrderStatus.ValueEquals(other.FulfillmentOrderStatus)
            && StatusUpdatedAt.ValueEquals(other.StatusUpdatedAt)
            && NotificationEmails.ValueEquals(other.NotificationEmails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(SellerFulfillmentOrderId);
        hash.AddValue(MarketplaceId);
        hash.AddValue(DisplayableOrderId);
        hash.AddValue(DisplayableOrderDate);
        hash.AddValue(DisplayableOrderComment);
        hash.AddValue(ShippingSpeedCategory);
        hash.AddValue(DestinationAddress);
        hash.AddValue(FulfillmentOrderStatus);
        hash.AddValue(StatusUpdatedAt);
        hash.AddValue(NotificationEmails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
