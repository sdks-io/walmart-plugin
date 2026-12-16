using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains information pertaining to the placement of the contents of an inbound plan and the related costs.
/// </summary>
public record CommonPlacementOption
{
    /// <summary>
    /// Discount for the offered option.
    /// </summary>
    [JsonPropertyName("discounts")]
    public required IReadOnlyList<CommonIncentive> Discounts
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The expiration date of the placement option. In ISO 8601 datetime format with pattern <c>yyyy-MM-ddTHH:mm:ss.sssZ</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("expiration")]
    public DateTimeOffset? Expiration { get; init; }

    /// <summary>
    /// The fee for the offered option.
    /// </summary>
    [JsonPropertyName("fees")]
    public required IReadOnlyList<CommonIncentive> Fees
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The identifier of a placement option. A placement option represents the shipment splits and destinations of SKUs.
    /// </summary>
    [JsonPropertyName("placementOptionId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string PlacementOptionId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Shipment IDs.
    /// </summary>
    [JsonPropertyName("shipmentIds")]
    public required IReadOnlyList<string> ShipmentIds
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The status of a placement option. Possible values: <c>OFFERED</c>, <c>ACCEPTED</c>, <c>EXPIRED</c>.
    /// </summary>
    [JsonPropertyName("status")]
    [StringLength(1024, MinimumLength = 1)]
    public required string Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonPlacementOption? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Discounts.ValueEquals(other.Discounts)
            && Expiration.ValueEquals(other.Expiration)
            && Fees.ValueEquals(other.Fees)
            && PlacementOptionId.ValueEquals(other.PlacementOptionId)
            && ShipmentIds.ValueEquals(other.ShipmentIds)
            && Status.ValueEquals(other.Status)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Discounts);
        hash.AddValue(Expiration);
        hash.AddValue(Fees);
        hash.AddValue(PlacementOptionId);
        hash.AddValue(ShipmentIds);
        hash.AddValue(Status);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
