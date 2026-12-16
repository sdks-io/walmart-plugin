using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record ErrorShippingManagement
{
    [JsonPropertyName("code")]
    public required string Code
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("message")]
    public required string Message
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Required diagnostic context. The supply source and shipping template operations always return this field as a string, whether the error originated in WSA or AFS. For AFS errors this is <c>info</c>, falling back to <c>description</c> when <c>info</c> is absent.
    /// </summary>
    [JsonPropertyName("details")]
    public required string Details
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
