using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Request to create an inbound plan for shipping items to Walmart fulfillment centers.
/// </summary>
public record CreateInboundPlanRequest
{
    /// <summary>
    /// Walmart Marketplace identifiers for the destination of the planned shipment. Only one marketplace can be specified.
    /// </summary>
    [JsonPropertyName("destinationMarketplaces")]
    [MinLength(1)]
    [MaxLength(1)]
    public required IReadOnlyList<string> DestinationMarketplaces
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Items to include in the inbound plan.
    /// </summary>
    [JsonPropertyName("items")]
    [MinLength(1)]
    [MaxLength(2000)]
    public required IReadOnlyList<CommonItemInput> Items
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Human-readable name for the inbound plan. If omitted, a default name is assigned.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("name")]
    [StringLength(40, MinimumLength = 1)]
    public string? Name { get; init; }

    /// <summary>
    /// Specific details to identify a place (input variant — phone required).
    /// </summary>
    [JsonPropertyName("sourceAddress")]
    public required CommonAddressInput SourceAddress
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateInboundPlanRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return DestinationMarketplaces.ValueEquals(other.DestinationMarketplaces)
            && Items.ValueEquals(other.Items)
            && Name.ValueEquals(other.Name)
            && SourceAddress.ValueEquals(other.SourceAddress)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(DestinationMarketplaces);
        hash.AddValue(Items);
        hash.AddValue(Name);
        hash.AddValue(SourceAddress);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
