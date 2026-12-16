using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The payload of the <c>getPrepInstructions</c> response.
/// </summary>
public record GetPrepInstructionsPayload
{
    /// <summary>
    /// A list of prep instructions for the requested seller SKUs.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("skuPrepInstructionsList")]
    public IReadOnlyList<SkuPrepInstructions>? SkuPrepInstructionsList { get; init; }

    /// <summary>
    /// A list of requested seller SKUs that could not be resolved.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("invalidSkuList")]
    public IReadOnlyList<InvalidSkuDetail>? InvalidSkuList { get; init; }

    /// <summary>
    /// A list of prep instructions for the requested ASINs.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("asinPrepInstructionsList")]
    public IReadOnlyList<AsinPrepInstructions>? AsinPrepInstructionsList { get; init; }

    /// <summary>
    /// A list of requested ASINs that could not be resolved.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("invalidAsinList")]
    public IReadOnlyList<InvalidAsinDetail>? InvalidAsinList { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GetPrepInstructionsPayload? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return SkuPrepInstructionsList.ValueEquals(other.SkuPrepInstructionsList)
            && InvalidSkuList.ValueEquals(other.InvalidSkuList)
            && AsinPrepInstructionsList.ValueEquals(other.AsinPrepInstructionsList)
            && InvalidAsinList.ValueEquals(other.InvalidAsinList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(SkuPrepInstructionsList);
        hash.AddValue(InvalidSkuList);
        hash.AddValue(AsinPrepInstructionsList);
        hash.AddValue(InvalidAsinList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
