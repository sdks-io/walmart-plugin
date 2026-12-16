using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Item identifier, pricing information, and fulfillment information for one fee estimate in a
/// batch request.
/// </summary>
public record FeesEstimateByIdRequest
{
    /// <summary>
    /// Type of item identifier provided in <c>IdValue</c>.
    /// </summary>
    [JsonPropertyName("IdType")]
    public required IdType IdType
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Item identifier corresponding to <c>IdType</c>.
    /// </summary>
    [JsonPropertyName("IdValue")]
    public required string IdValue
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Pricing and fulfillment information used to estimate fees for an item.
    /// </summary>
    [JsonPropertyName("FeesEstimateRequest")]
    public required FeesEstimateRequest FeesEstimateRequest
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
