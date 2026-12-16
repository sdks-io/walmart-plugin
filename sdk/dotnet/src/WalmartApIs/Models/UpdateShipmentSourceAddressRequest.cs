using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>updateShipmentSourceAddress</c> request.
/// </summary>
public record UpdateShipmentSourceAddressRequest
{
    /// <summary>
    /// Specific details to identify a place (input variant — phone required).
    /// </summary>
    [JsonPropertyName("address")]
    public required AddressInput Address
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
