using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Eligibility result for the requested item and program.
/// </summary>
public record ItemEligibilityPreviewPayload
{
    /// <summary>
    /// Walmart item identifier evaluated for eligibility.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("itemId")]
    public string? ItemId { get; init; }

    /// <summary>
    /// Program for which the item's eligibility is being evaluated.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("program")]
    public Program? Program { get; init; }

    /// <summary>
    /// Indicates whether the item is eligible for the specified program.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isEligibleForProgram")]
    public bool? IsEligibleForProgram { get; init; }

    /// <summary>
    /// List of reasons why the item is not eligible for the specified program.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("ineligibilityReasonList")]
    public IReadOnlyList<string>? IneligibilityReasonList { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ItemEligibilityPreviewPayload? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ItemId.ValueEquals(other.ItemId)
            && Program.ValueEquals(other.Program)
            && IsEligibleForProgram.ValueEquals(other.IsEligibleForProgram)
            && IneligibilityReasonList.ValueEquals(other.IneligibilityReasonList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ItemId);
        hash.AddValue(Program);
        hash.AddValue(IsEligibleForProgram);
        hash.AddValue(IneligibilityReasonList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
