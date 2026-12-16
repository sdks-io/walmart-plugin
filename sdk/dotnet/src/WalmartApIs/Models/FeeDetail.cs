using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Estimated fee component. A fee component can include nested sub-fees in
/// <c>IncludedFeeDetailList</c>.
/// </summary>
public record FeeDetail
{
    /// <summary>
    /// Type of fee component, such as <c>ReferralFee</c>, <c>WFSFulfillmentFee</c>, or <c>VariableClosingFee</c>.
    /// </summary>
    [JsonPropertyName("FeeType")]
    public required string FeeType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonPropertyName("FeeAmount")]
    public required MoneyTypeProductFees FeeAmount
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("FeePromotion")]
    public MoneyTypeProductFees? FeePromotion { get; init; }

    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("TaxAmount")]
    public MoneyTypeProductFees? TaxAmount { get; init; }

    /// <summary>
    /// Monetary amount and currency.
    /// </summary>
    [JsonPropertyName("FinalFee")]
    public required MoneyTypeProductFees FinalFee
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Additional fee components included in this fee.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("IncludedFeeDetailList")]
    public IReadOnlyList<FeeDetail>? IncludedFeeDetailList { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(FeeDetail? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return FeeType.ValueEquals(other.FeeType)
            && FeeAmount.ValueEquals(other.FeeAmount)
            && FeePromotion.ValueEquals(other.FeePromotion)
            && TaxAmount.ValueEquals(other.TaxAmount)
            && FinalFee.ValueEquals(other.FinalFee)
            && IncludedFeeDetailList.ValueEquals(other.IncludedFeeDetailList)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(FeeType);
        hash.AddValue(FeeAmount);
        hash.AddValue(FeePromotion);
        hash.AddValue(TaxAmount);
        hash.AddValue(FinalFee);
        hash.AddValue(IncludedFeeDetailList);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
