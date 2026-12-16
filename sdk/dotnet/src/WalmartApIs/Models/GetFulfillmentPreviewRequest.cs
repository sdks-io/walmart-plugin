using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record GetFulfillmentPreviewRequest
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("marketplaceId")]
    public string? MarketplaceId { get; init; }

    [JsonPropertyName("address")]
    public required AddressFulfillmentOutboundWfs Address
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("items")]
    public required IReadOnlyList<GetFulfillmentPreviewItem> Items
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shippingSpeedCategories")]
    public IReadOnlyList<ShippingSpeedCategory>? ShippingSpeedCategories { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("includeCODFulfillmentPreview")]
    public bool? IncludeCodFulfillmentPreview { get; init; } = false;

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetFulfillmentPreviewRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return MarketplaceId.ValueEquals(other.MarketplaceId)
            && Address.ValueEquals(other.Address)
            && Items.ValueEquals(other.Items)
            && ShippingSpeedCategories.ValueEquals(other.ShippingSpeedCategories)
            && IncludeCodFulfillmentPreview.ValueEquals(other.IncludeCodFulfillmentPreview)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(MarketplaceId);
        hash.AddValue(Address);
        hash.AddValue(Items);
        hash.AddValue(ShippingSpeedCategories);
        hash.AddValue(IncludeCodFulfillmentPreview);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
