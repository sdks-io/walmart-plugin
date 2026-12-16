using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Common properties for individual API requests submitted as part of a batch.
/// </summary>
public record BatchRequest
{
    /// <summary>
    /// Resource path of the operation being called in the batch, without query parameters.
    /// </summary>
    [JsonPropertyName("uri")]
    public required string Uri
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// HTTP method used for the individual API request in the batch.
    /// </summary>
    [JsonPropertyName("method")]
    public required HttpMethodEnum Method
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Additional HTTP headers to send with an individual batch request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("headers")]
    public IReadOnlyDictionary<string, JsonElement>? Headers
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(BatchRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Uri.ValueEquals(other.Uri)
            && Method.ValueEquals(other.Method)
            && Headers.ValueEquals(other.Headers)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Uri);
        hash.AddValue(Method);
        hash.AddValue(Headers);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
