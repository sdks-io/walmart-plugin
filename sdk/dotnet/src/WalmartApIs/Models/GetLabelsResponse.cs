using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// The <c>getLabels</c> response . Wraps the shared <c>DocumentDownload</c> shape (same one used by <c>getBillOfLading</c>/<c>getDeliveryChallanDocument</c>), since upstream's payload is likewise just a single signed download URL.
/// </summary>
public record GetLabelsResponse
{
    /// <summary>
    /// Resource to download the requested document.
    /// </summary>
    [JsonPropertyName("documentDownload")]
    public required CommonDocumentDownload DocumentDownload
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];
}
