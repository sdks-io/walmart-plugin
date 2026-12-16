using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Common response schema for <c>ItemOffersResponse</c> and <c>ListingOffersResponse</c>.
/// </summary>
public record BatchOffersResponse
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

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
