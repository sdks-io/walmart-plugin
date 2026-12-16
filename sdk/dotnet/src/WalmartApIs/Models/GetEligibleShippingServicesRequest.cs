using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record GetEligibleShippingServicesRequest
{
    [JsonPropertyName("shipmentRequestDetails")]
    public required ShipmentRequestDetails ShipmentRequestDetails
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
