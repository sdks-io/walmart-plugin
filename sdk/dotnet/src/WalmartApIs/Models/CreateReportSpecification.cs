using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record CreateReportSpecification
{
    /// <summary>
    /// Report type — Walmart Partner Reporting Platform enum name. Runtime availability is CCM-controlled; consult PRP docs for current PROD-enabled types.
    /// </summary>
    [JsonPropertyName("reportType")]
    public required ReportType ReportType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("dataStartTime")]
    public DateTimeOffset? DataStartTime { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("dataEndTime")]
    public DateTimeOffset? DataEndTime { get; init; }

    /// <summary>
    /// Additional report-type-specific options
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("reportOptions")]
    public IReadOnlyDictionary<string, string>? ReportOptions
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("marketplaceIds")]
    public IReadOnlyList<string>? MarketplaceIds { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateReportSpecification? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ReportType.ValueEquals(other.ReportType)
            && DataStartTime.ValueEquals(other.DataStartTime)
            && DataEndTime.ValueEquals(other.DataEndTime)
            && ReportOptions.ValueEquals(other.ReportOptions)
            && MarketplaceIds.ValueEquals(other.MarketplaceIds)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ReportType);
        hash.AddValue(DataStartTime);
        hash.AddValue(DataEndTime);
        hash.AddValue(ReportOptions);
        hash.AddValue(MarketplaceIds);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
