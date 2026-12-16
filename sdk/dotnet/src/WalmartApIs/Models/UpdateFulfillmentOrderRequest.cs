using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record UpdateFulfillmentOrderRequest
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("displayableOrderComment")]
    public string? DisplayableOrderComment { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingSpeedCategory")]
    public ShippingSpeedCategory? ShippingSpeedCategory { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("destinationAddress")]
    public AddressFulfillmentOutboundWfs? DestinationAddress { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("notificationEmails")]
    public IReadOnlyList<string>? NotificationEmails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(UpdateFulfillmentOrderRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return DisplayableOrderComment.ValueEquals(other.DisplayableOrderComment)
            && ShippingSpeedCategory.ValueEquals(other.ShippingSpeedCategory)
            && DestinationAddress.ValueEquals(other.DestinationAddress)
            && NotificationEmails.ValueEquals(other.NotificationEmails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(DisplayableOrderComment);
        hash.AddValue(ShippingSpeedCategory);
        hash.AddValue(DestinationAddress);
        hash.AddValue(NotificationEmails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
