using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Provide units going to the ship node.
/// </summary>
public record CommonCustomPlacementInput
{
    /// <summary>
    /// Items included while creating Inbound Plan.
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
    /// Ship Node ID.
    /// </summary>
    [JsonPropertyName("warehouseId")]
    [StringLength(1024, MinimumLength = 1)]
    public required string WarehouseId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonCustomPlacementInput? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Items.ValueEquals(other.Items)
            && WarehouseId.ValueEquals(other.WarehouseId)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Items);
        hash.AddValue(WarehouseId);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
