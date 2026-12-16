using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// The status to set; every other setting of the supply source is kept.
/// </summary>
public record UpdateSupplySourceStatusRequest
{
    /// <summary>
    /// ACTIVE enables the supply source; INACTIVE disables it.
    /// </summary>
    [JsonPropertyName("status")]
    public required StatusShippingManagement Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
