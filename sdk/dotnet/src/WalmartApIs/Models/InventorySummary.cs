using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// One row per seller SKU. Inventory quantities are broken out per ship-node in
/// <c>inventoryDetails[]</c> — a SKU stocked at multiple ship-nodes has multiple entries.
/// </summary>
public record InventorySummary
{
    [JsonPropertyName("sellerSku")]
    public required string SellerSku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Item title as listed on the marketplace. Null if not available.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("productName")]
    public string? ProductName { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("walmartItemId")]
    public string? WalmartItemId { get; init; }

    /// <summary>
    /// Item condition.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("condition")]
    public Condition? Condition { get; init; }

    /// <summary>
    /// Inventory quantity breakdown per ship-node. One entry per ship-node this SKU
    /// has an active node for. Empty array if the SKU is known but has no active
    /// ship-node entries.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("inventoryDetails")]
    public IReadOnlyList<InventoryDetails>? InventoryDetails { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(InventorySummary? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return SellerSku.ValueEquals(other.SellerSku)
            && ProductName.ValueEquals(other.ProductName)
            && WalmartItemId.ValueEquals(other.WalmartItemId)
            && Condition.ValueEquals(other.Condition)
            && InventoryDetails.ValueEquals(other.InventoryDetails)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(SellerSku);
        hash.AddValue(ProductName);
        hash.AddValue(WalmartItemId);
        hash.AddValue(Condition);
        hash.AddValue(InventoryDetails);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
