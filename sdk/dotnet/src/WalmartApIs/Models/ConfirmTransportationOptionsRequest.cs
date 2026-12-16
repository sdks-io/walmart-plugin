using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>confirmTransportationOptions</c> request.
/// </summary>
public record ConfirmTransportationOptionsRequest
{
    /// <summary>
    /// Information needed to confirm one of the available transportation options.
    /// </summary>
    [JsonPropertyName("transportationSelections")]
    [MinLength(1)]
    public required IReadOnlyList<CommonTransportationSelection> TransportationSelections
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ConfirmTransportationOptionsRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return TransportationSelections.ValueEquals(other.TransportationSelections)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(TransportationSelections);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
