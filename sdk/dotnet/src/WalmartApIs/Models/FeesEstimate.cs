using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Estimated fees for the item, including the total estimate and individual fee components.
/// </summary>
public record FeesEstimate
{
    /// <summary>
    /// Timestamp when the fees were estimated, in ISO 8601 format.
    /// </summary>
    [JsonPropertyName("TimeOfFeesEstimation")]
    public required DateTimeOffset TimeOfFeesEstimation { get; init; }

    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonPropertyName("TotalFeesEstimate")]
    public required MoneyTypeProductFees TotalFeesEstimate
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("FeeDetailList")]
    public IReadOnlyList<FeeDetail>? FeeDetailList { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(FeesEstimate? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return TimeOfFeesEstimation.ValueEquals(other.TimeOfFeesEstimation)
            && TotalFeesEstimate.ValueEquals(other.TotalFeesEstimate)
            && FeeDetailList.ValueEquals(other.FeeDetailList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(TimeOfFeesEstimation);
        hash.AddValue(TotalFeesEstimate);
        hash.AddValue(FeeDetailList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
