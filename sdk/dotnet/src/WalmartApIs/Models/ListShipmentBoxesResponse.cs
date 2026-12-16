using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>listShipmentBoxes</c> response.
/// </summary>
public record ListShipmentBoxesResponse
{
    /// <summary>
    /// A list of boxes in a shipment.
    /// </summary>
    [JsonPropertyName("boxes")]
    public required IReadOnlyList<CommonBox> Boxes
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Contains tokens to fetch from a certain page.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("pagination")]
    public CommonPagination? Pagination { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListShipmentBoxesResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Boxes.ValueEquals(other.Boxes)
            && Pagination.ValueEquals(other.Pagination)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Boxes);
        hash.AddValue(Pagination);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
