using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>generateShipmentContentUpdatePreviews</c> request.
/// </summary>
public record GenerateShipmentContentUpdatePreviewsRequest
{
    /// <summary>
    /// A list of boxes that will be present in the shipment after the update.
    /// </summary>
    [JsonPropertyName("boxes")]
    [MinLength(1)]
    [MaxLength(5000)]
    public required IReadOnlyList<CommonBoxUpdateInput> Boxes
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// A list of all items that will be present in the shipment after the update.
    /// </summary>
    [JsonPropertyName("items")]
    [MinLength(1)]
    [MaxLength(2000)]
    public required IReadOnlyList<CommonItemInput> Items
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(GenerateShipmentContentUpdatePreviewsRequest? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Boxes.ValueEquals(other.Boxes)
            && Items.ValueEquals(other.Items)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Boxes);
        hash.AddValue(Items);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
