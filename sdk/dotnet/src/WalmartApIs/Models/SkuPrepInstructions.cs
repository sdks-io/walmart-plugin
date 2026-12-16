using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Prep instructions for a single seller SKU.
/// </summary>
public record SkuPrepInstructions
{
    /// <summary>
    /// The merchant SKU, a merchant-supplied identifier for a specific SKU.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("sellerSku")]
    public string? SellerSku { get; init; }

    /// <summary>
    /// The Amazon Standard Identification Number associated with the seller SKU, if known.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("asin")]
    public string? Asin { get; init; }

    /// <summary>
    /// Guidance on which barcode a seller should use when labeling an item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("barcodeInstruction")]
    public BarcodeInstruction? BarcodeInstruction { get; init; }

    /// <summary>
    /// High-level guidance on whether/how an item needs to be prepped.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepGuidance")]
    public PrepGuidance? PrepGuidance { get; init; }

    /// <summary>
    /// A list of preparation instructions applicable to this item.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepInstructionList")]
    public IReadOnlyList<PrepInstruction>? PrepInstructionList { get; init; }

    /// <summary>
    /// A list of prep fees applicable to this item, one entry per prep instruction.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("prepFeesDetailsList")]
    public IReadOnlyList<PrepFeeDetail>? PrepFeesDetailsList { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(SkuPrepInstructions? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return SellerSku.ValueEquals(other.SellerSku)
            && Asin.ValueEquals(other.Asin)
            && BarcodeInstruction.ValueEquals(other.BarcodeInstruction)
            && PrepGuidance.ValueEquals(other.PrepGuidance)
            && PrepInstructionList.ValueEquals(other.PrepInstructionList)
            && PrepFeesDetailsList.ValueEquals(other.PrepFeesDetailsList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(SellerSku);
        hash.AddValue(Asin);
        hash.AddValue(BarcodeInstruction);
        hash.AddValue(PrepGuidance);
        hash.AddValue(PrepInstructionList);
        hash.AddValue(PrepFeesDetailsList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
