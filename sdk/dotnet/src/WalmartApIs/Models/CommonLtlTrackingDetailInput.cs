using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains input information to update LTL tracking information.
/// </summary>
public record CommonLtlTrackingDetailInput
{
    /// <summary>
    /// The number of the carrier shipment acknowledgement document.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("billOfLadingNumber")]
    [StringLength(1024, MinimumLength = 1)]
    public string? BillOfLadingNumber { get; init; }

    /// <summary>
    /// Number associated with the freight bill.
    /// </summary>
    [JsonPropertyName("freightBillNumber")]
    [MinLength(1)]
    [MaxLength(1)]
    public required IReadOnlyList<string> FreightBillNumber
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonLtlTrackingDetailInput? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return BillOfLadingNumber.ValueEquals(other.BillOfLadingNumber)
            && FreightBillNumber.ValueEquals(other.FreightBillNumber)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(BillOfLadingNumber);
        hash.AddValue(FreightBillNumber);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
