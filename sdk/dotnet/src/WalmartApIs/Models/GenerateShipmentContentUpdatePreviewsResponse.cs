using System;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>generateShipmentContentUpdatePreviews</c> response.
/// </summary>
public record GenerateShipmentContentUpdatePreviewsResponse
{
    /// <summary>
    /// UUID for the given operation.
    /// </summary>
    [JsonPropertyName("operationId")]
    [StringLength(38, MinimumLength = 36)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string OperationId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
