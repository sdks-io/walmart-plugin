using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Core.Validation;
using WalmartApIs.Core.Validation.Attributes;

namespace WalmartApIs.Models;

/// <summary>
/// A list of error responses returned when a request is unsuccessful.
/// </summary>
public record CommonErrorListFulfillmentInboundPlans
{
    /// <summary>
    /// URI reference identifying the problem type (RFC 9457 section 3.1.1). <c>about:blank</c> means the problem has no semantics beyond its HTTP status code.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("type")]
    [Format(FormatKind.UriReference)]
    public string? Type { get; init; }

    /// <summary>
    /// Short, human-readable summary of the problem type (RFC 9457 section 3.1.3). For <c>about:blank</c> this is the HTTP status phrase.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("title")]
    public string? Title { get; init; }

    /// <summary>
    /// HTTP status code for this occurrence; always equal to the response status (RFC 9457 section 3.1.2).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    [Minimum(100)]
    [Maximum(599)]
    public int? Status { get; init; }

    /// <summary>
    /// Human-readable explanation specific to this occurrence (RFC 9457 section 3.1.4). Use the <c>errors</c> member, not this text, to decide what to do programmatically.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("detail")]
    public string? Detail { get; init; }

    /// <summary>
    /// URI reference identifying this occurrence of the problem (RFC 9457 section 3.1.5), typically the request path.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("instance")]
    [Format(FormatKind.UriReference)]
    public string? Instance { get; init; }

    /// <summary>
    /// List of errors.
    /// </summary>
    [JsonPropertyName("errors")]
    public required IReadOnlyList<CommonErrorFulfillmentInboundPlans> Errors
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonErrorListFulfillmentInboundPlans? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Type.ValueEquals(other.Type)
            && Title.ValueEquals(other.Title)
            && Status.ValueEquals(other.Status)
            && Detail.ValueEquals(other.Detail)
            && Instance.ValueEquals(other.Instance)
            && Errors.ValueEquals(other.Errors)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Type);
        hash.AddValue(Title);
        hash.AddValue(Status);
        hash.AddValue(Detail);
        hash.AddValue(Instance);
        hash.AddValue(Errors);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
