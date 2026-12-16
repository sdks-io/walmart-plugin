using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Order lines to acknowledge.
/// </summary>
public record AcknowledgeOrderRequest
{
    /// <summary>
    /// Order lines to acknowledge.
    /// </summary>
    [JsonPropertyName("orderLines")]
    public required IReadOnlyList<AcknowledgeOrderLine> OrderLines
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(AcknowledgeOrderRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return OrderLines.ValueEquals(other.OrderLines)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(OrderLines);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
