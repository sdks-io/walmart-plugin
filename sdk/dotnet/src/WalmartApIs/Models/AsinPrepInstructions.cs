using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Prep instructions for a single ASIN.
/// </summary>
public record AsinPrepInstructions
{
    /// <summary>
    /// The Amazon Standard Identification Number.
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

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(AsinPrepInstructions? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Asin.ValueEquals(other.Asin)
            && BarcodeInstruction.ValueEquals(other.BarcodeInstruction)
            && PrepGuidance.ValueEquals(other.PrepGuidance)
            && PrepInstructionList.ValueEquals(other.PrepInstructionList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Asin);
        hash.AddValue(BarcodeInstruction);
        hash.AddValue(PrepGuidance);
        hash.AddValue(PrepInstructionList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
