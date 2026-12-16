using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>scheduleSelfShipAppointment</c> response.
/// </summary>
public record ScheduleSelfShipAppointmentResponse
{
    /// <summary>
    /// Appointment details for carrier pickup or Ship Node appointments.
    /// </summary>
    [JsonPropertyName("selfShipAppointmentDetails")]
    public required CommonSelfShipAppointmentDetails SelfShipAppointmentDetails
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
