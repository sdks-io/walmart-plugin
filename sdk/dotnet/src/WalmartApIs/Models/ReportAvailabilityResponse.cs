using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ReportAvailabilityResponse
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("availableDates")]
    public IReadOnlyList<string>? AvailableDates { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isWfsReportPresent")]
    public bool? IsWfsReportPresent { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isLegacyReportPresent")]
    public bool? IsLegacyReportPresent { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("isMtReportPresent")]
    public bool? IsMtReportPresent { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ReportAvailabilityResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return AvailableDates.ValueEquals(other.AvailableDates)
            && IsWfsReportPresent.ValueEquals(other.IsWfsReportPresent)
            && IsLegacyReportPresent.ValueEquals(other.IsLegacyReportPresent)
            && IsMtReportPresent.ValueEquals(other.IsMtReportPresent)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(AvailableDates);
        hash.AddValue(IsWfsReportPresent);
        hash.AddValue(IsLegacyReportPresent);
        hash.AddValue(IsMtReportPresent);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
