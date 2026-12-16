using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// Response returned after submitting a request to create, update, patch, or delete a listings item.
/// </summary>
public record ListingsItemSubmissionResponse
{
    /// <summary>
    /// Seller SKU associated with the submission.
    /// </summary>
    [JsonPropertyName("sku")]
    public required string Sku
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Status of the submitted request.
    /// </summary>
    [JsonPropertyName("status")]
    public required StatusListingsItemSubmissionResponse Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Unique identifier for the submission request.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("submissionId")]
    public string? SubmissionId { get; init; }

    /// <summary>
    /// Issues associated with the submission.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("issues")]
    public IReadOnlyList<Issue>? Issues { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(ListingsItemSubmissionResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Sku.ValueEquals(other.Sku)
            && Status.ValueEquals(other.Status)
            && SubmissionId.ValueEquals(other.SubmissionId)
            && Issues.ValueEquals(other.Issues)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Sku);
        hash.AddValue(Status);
        hash.AddValue(SubmissionId);
        hash.AddValue(Issues);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
