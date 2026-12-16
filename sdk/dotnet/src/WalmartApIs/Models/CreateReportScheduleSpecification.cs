using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record CreateReportScheduleSpecification
{
    [JsonPropertyName("reportType")]
    public required string ReportType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("period")]
    public required PeriodCreateReportScheduleSpecification Period
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("marketplaceIds")]
    public IReadOnlyList<string>? MarketplaceIds { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("reportOptions")]
    public IReadOnlyDictionary<string, string>? ReportOptions
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    /// <summary>
    /// When to first run the schedule (default now)
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("nextReportCreationTime")]
    public DateTimeOffset? NextReportCreationTime { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateReportScheduleSpecification? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ReportType.ValueEquals(other.ReportType)
            && Period.ValueEquals(other.Period)
            && MarketplaceIds.ValueEquals(other.MarketplaceIds)
            && ReportOptions.ValueEquals(other.ReportOptions)
            && NextReportCreationTime.ValueEquals(other.NextReportCreationTime)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ReportType);
        hash.AddValue(Period);
        hash.AddValue(MarketplaceIds);
        hash.AddValue(ReportOptions);
        hash.AddValue(NextReportCreationTime);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
