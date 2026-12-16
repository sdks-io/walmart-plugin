using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record PayloadShipping
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("rates")]
    public IReadOnlyList<Rate>? Rates { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("ineligibleRates")]
    public IReadOnlyList<IneligibleRate>? IneligibleRates { get; init; }

    /// <summary>
    /// Opaque token to be passed back on subsequent purchaseShipment
    /// or getAdditionalInputs calls to identify this rate quote
    /// session.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("requestToken")]
    public string? RequestToken { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PayloadShipping? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Rates.ValueEquals(other.Rates)
            && IneligibleRates.ValueEquals(other.IneligibleRates)
            && RequestToken.ValueEquals(other.RequestToken)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Rates);
        hash.AddValue(IneligibleRates);
        hash.AddValue(RequestToken);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
