using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>createMarketplaceItemLabels</c> response.
/// </summary>
public record CreateMarketplaceItemLabelsResponse
{
    /// <summary>
    /// Resources to download the requested document.
    /// </summary>
    [JsonPropertyName("documentDownloads")]
    public required IReadOnlyList<CommonDocumentDownload> DocumentDownloads
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CreateMarketplaceItemLabelsResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return DocumentDownloads.ValueEquals(other.DocumentDownloads)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(DocumentDownloads);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
