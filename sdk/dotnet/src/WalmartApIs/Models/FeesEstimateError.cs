using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Error information returned when a fee estimate cannot be calculated.
/// </summary>
public record FeesEstimateError
{
    /// <summary>
    /// Type of fee estimate error.
    /// </summary>
    [JsonPropertyName("Type")]
    public required string Type
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Code identifying the fee estimate error.
    /// </summary>
    [JsonPropertyName("Code")]
    public required string Code
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Message describing the fee estimate error.
    /// </summary>
    [JsonPropertyName("Message")]
    public required string Message
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Additional details about the fee estimate error.
    /// </summary>
    [JsonPropertyName("Detail")]
    public required IReadOnlyList<string> Detail
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(FeesEstimateError? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Type.ValueEquals(other.Type)
            && Code.ValueEquals(other.Code)
            && Message.ValueEquals(other.Message)
            && Detail.ValueEquals(other.Detail)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Type);
        hash.AddValue(Code);
        hash.AddValue(Message);
        hash.AddValue(Detail);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
