using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Contains information related to Less-Than-Truckload (LTL) shipment tracking.
/// </summary>
public record CommonLtlTrackingDetail
{
    /// <summary>
    /// The number of the carrier shipment acknowledgement document.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("billOfLadingNumber")]
    [StringLength(1024, MinimumLength = 1)]
    public string? BillOfLadingNumber { get; init; }

    /// <summary>
    /// The number associated with the freight bill.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("freightBillNumber")]
    public IReadOnlyList<string>? FreightBillNumber { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonLtlTrackingDetail? other)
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
