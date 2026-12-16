using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

/// <summary>
/// Information associated with a single SKU in the seller's catalog.
/// </summary>
public record CommonItem
{
    /// <summary>
    /// The merchant-defined SKU ID (upstream Inbound Order Workflow <c>sku</c>; also referred to as <c>sellerSku</c> in Amazon SP-API-parity contexts).
    /// </summary>
    [JsonPropertyName("msku")]
    [StringLength(255, MinimumLength = 1)]
    public required string Msku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Walmart item number (upstream <c>itemId</c>, sourced from <c>poLines.itemNbr</c>), exposed under the Amazon SP-API-parity <c>asin</c> name for this shared item shape. Optional; not populated on every list surface.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("asin")]
    public string? Asin { get; init; }

    /// <summary>
    /// Global Trade Item Number for this item (upstream <c>gtin</c>). Optional; not populated on every list surface.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("fnsku")]
    public string? Fnsku { get; init; }

    /// <summary>
    /// The expiration date of the MSKU. In ISO 8601 date format with pattern <c>YYYY-MM-DD</c>. The same MSKU with different expiration dates cannot go into the same box.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("expiration")]
    [RegularExpression("^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$")]
    public string? Expiration { get; init; }

    /// <summary>
    /// Specifies who will label the items (upstream Inbound Order Workflow <c>labelOwner</c>, e.g. <c>SELLER</c>, <c>WALMART</c>, or <c>NONE</c>).
    /// </summary>
    [JsonPropertyName("labelOwner")]
    [StringLength(1024, MinimumLength = 1)]
    public required string LabelOwner
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The manufacturing lot code.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("manufacturingLotCode")]
    [StringLength(256, MinimumLength = 1)]
    public string? ManufacturingLotCode { get; init; }

    /// <summary>
    /// Special preparations that are required for an item.
    /// </summary>
    [JsonPropertyName("prepInstructions")]
    public required IReadOnlyList<CommonPrepInstruction> PrepInstructions
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The number of the specified MSKU.
    /// </summary>
    [JsonPropertyName("quantity")]
    [Minimum(1)]
    [Maximum(500000)]
    public required int Quantity { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonItem? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Msku.ValueEquals(other.Msku)
            && Asin.ValueEquals(other.Asin)
            && Fnsku.ValueEquals(other.Fnsku)
            && Expiration.ValueEquals(other.Expiration)
            && LabelOwner.ValueEquals(other.LabelOwner)
            && ManufacturingLotCode.ValueEquals(other.ManufacturingLotCode)
            && PrepInstructions.ValueEquals(other.PrepInstructions)
            && Quantity.ValueEquals(other.Quantity)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Msku);
        hash.AddValue(Asin);
        hash.AddValue(Fnsku);
        hash.AddValue(Expiration);
        hash.AddValue(LabelOwner);
        hash.AddValue(ManufacturingLotCode);
        hash.AddValue(PrepInstructions);
        hash.AddValue(Quantity);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
