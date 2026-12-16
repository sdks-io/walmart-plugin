using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Result for one Walmart Item ID offer request in a batch, including the corresponding request information.
/// </summary>
public record ItemOffersResponse
{
    /// <summary>
    /// Additional HTTP headers returned for an individual batch request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("headers")]
    public HttpResponseHeaders? Headers { get; init; }

    /// <summary>
    /// HTTP status information associated with the response.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public GetOffersHttpStatusLine? Status { get; init; }

    /// <summary>
    /// Response schema for <c>getListingOffers</c> and <c>getItemOffers</c> operations.
    /// </summary>
    [JsonPropertyName("body")]
    public required GetOffersResponse Body
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Request parameters for one <c>getItemOffers</c> operation in the batch.
    /// </summary>
    [JsonPropertyName("request")]
    public required ItemOffersRequest Request
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
