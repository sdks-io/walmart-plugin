using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Operating calendar for the supply source — which weekdays it processes orders, the daily order cut-off, and one-off non-working dates.
/// </summary>
public record OperationalConfiguration
{
    /// <summary>
    /// Per-weekday processing schedule.
    /// </summary>
    [JsonPropertyName("operatingHoursByDay")]
    public required OperatingHoursByDay OperatingHoursByDay
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// One-off non-working dates, outside the weekly schedule.
    /// </summary>
    [JsonPropertyName("additionalDaysOff")]
    public required IReadOnlyList<DateTimeOffset> AdditionalDaysOff
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(OperationalConfiguration? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return OperatingHoursByDay.ValueEquals(other.OperatingHoursByDay)
            && AdditionalDaysOff.ValueEquals(other.AdditionalDaysOff)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(OperatingHoursByDay);
        hash.AddValue(AdditionalDaysOff);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
