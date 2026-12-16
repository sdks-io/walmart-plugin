using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record CreateFulfillmentOrderRequest
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("marketplaceId")]
    public string? MarketplaceId { get; init; }

    [JsonPropertyName("sellerFulfillmentOrderId")]
    [MaxLength(40)]
    public required string SellerFulfillmentOrderId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("displayableOrderId")]
    [MaxLength(40)]
    public required string DisplayableOrderId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("displayableOrderDate")]
    public required DateTimeOffset DisplayableOrderDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("displayableOrderComment")]
    [MaxLength(1000)]
    public string? DisplayableOrderComment { get; init; }

    [JsonPropertyName("shippingSpeedCategory")]
    public required ShippingSpeedCategory ShippingSpeedCategory
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("destinationAddress")]
    public required AddressFulfillmentOutboundWfs DestinationAddress
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("items")]
    public required IReadOnlyList<CreateFulfillmentOrderItem> Items
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("notificationEmails")]
    public IReadOnlyList<string>? NotificationEmails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateFulfillmentOrderRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MarketplaceId.ValueEquals(other.MarketplaceId)
            && SellerFulfillmentOrderId.ValueEquals(other.SellerFulfillmentOrderId)
            && DisplayableOrderId.ValueEquals(other.DisplayableOrderId)
            && DisplayableOrderDate.ValueEquals(other.DisplayableOrderDate)
            && DisplayableOrderComment.ValueEquals(other.DisplayableOrderComment)
            && ShippingSpeedCategory.ValueEquals(other.ShippingSpeedCategory)
            && DestinationAddress.ValueEquals(other.DestinationAddress)
            && Items.ValueEquals(other.Items)
            && NotificationEmails.ValueEquals(other.NotificationEmails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MarketplaceId);
        hash.AddValue(SellerFulfillmentOrderId);
        hash.AddValue(DisplayableOrderId);
        hash.AddValue(DisplayableOrderDate);
        hash.AddValue(DisplayableOrderComment);
        hash.AddValue(ShippingSpeedCategory);
        hash.AddValue(DestinationAddress);
        hash.AddValue(Items);
        hash.AddValue(NotificationEmails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
