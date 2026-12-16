using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Packing information for the inbound plan.
/// </summary>
public record CommonPackageGroupingInput
{
    /// <summary>
    /// Box level information being provided.
    /// </summary>
    [JsonPropertyName("boxes")]
    [MinLength(1)]
    [MaxLength(5000)]
    public required IReadOnlyList<CommonBoxInput> Boxes
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The ID of the <c>packingGroup</c> that packages are grouped according to. Provide before placement confirmation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("packingGroupId")]
    [StringLength(38, MinimumLength = 38)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public string? PackingGroupId { get; init; }

    /// <summary>
    /// The ID of the shipment that packages are grouped according to. Provide after placement confirmation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipmentId")]
    [StringLength(38, MinimumLength = 1)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public string? ShipmentId { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonPackageGroupingInput? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Boxes.ValueEquals(other.Boxes)
            && PackingGroupId.ValueEquals(other.PackingGroupId)
            && ShipmentId.ValueEquals(other.ShipmentId)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Boxes);
        hash.AddValue(PackingGroupId);
        hash.AddValue(ShipmentId);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
