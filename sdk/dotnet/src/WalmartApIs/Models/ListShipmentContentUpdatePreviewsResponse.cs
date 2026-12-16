using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>listShipmentContentUpdatePreviews</c> response.
/// </summary>
public record ListShipmentContentUpdatePreviewsResponse
{
    /// <summary>
    /// A list of content update previews in a shipment.
    /// </summary>
    [JsonPropertyName("contentUpdatePreviews")]
    public required IReadOnlyList<CommonContentUpdatePreview> ContentUpdatePreviews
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

    public virtual bool Equals(ListShipmentContentUpdatePreviewsResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ContentUpdatePreviews.ValueEquals(other.ContentUpdatePreviews)
            && Pagination.ValueEquals(other.Pagination)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ContentUpdatePreviews);
        hash.AddValue(Pagination);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
