using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The self ship appointment time slots availability and an expiration date for which the slots can be scheduled.
/// </summary>
public record CommonSelfShipAppointmentSlotsAvailability
{
    /// <summary>
    /// The time at which the self ship appointment slot expires. In ISO 8601 datetime format.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("expiresAt")]
    public DateTimeOffset? ExpiresAt { get; init; }

    /// <summary>
    /// A list of appointment slots.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("slots")]
    public IReadOnlyList<CommonAppointmentSlot>? Slots { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonSelfShipAppointmentSlotsAvailability? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ExpiresAt.ValueEquals(other.ExpiresAt)
            && Slots.ValueEquals(other.Slots)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ExpiresAt);
        hash.AddValue(Slots);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
