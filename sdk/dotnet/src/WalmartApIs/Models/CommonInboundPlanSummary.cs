using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// A light-weight inbound plan.
/// </summary>
public record CommonInboundPlanSummary
{
    /// <summary>
    /// The time at which the inbound plan was created. In ISO 8601 datetime format with pattern <c>yyyy-MM-ddTHH:mm:ssZ</c>.
    /// </summary>
    [JsonPropertyName("createdAt")]
    public required DateTimeOffset CreatedAt { get; init; }

    /// <summary>
    /// Identifier of an inbound plan.
    /// </summary>
    [JsonPropertyName("inboundPlanId")]
    [StringLength(38, MinimumLength = 38)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string InboundPlanId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The time at which the inbound plan was last updated. In ISO 8601 datetime format with pattern <c>yyyy-MM-ddTHH:mm:ssZ</c>.
    /// </summary>
    [JsonPropertyName("lastUpdatedAt")]
    public required DateTimeOffset LastUpdatedAt { get; init; }

    /// <summary>
    /// A list of Walmart marketplace IDs associated with this inbound plan.
    /// </summary>
    [JsonPropertyName("marketplaceIds")]
    public required IReadOnlyList<string> MarketplaceIds
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Human-readable name of the inbound plan.
    /// </summary>
    [JsonPropertyName("name")]
    public required string Name
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Specific details to identify a place.
    /// </summary>
    [JsonPropertyName("sourceAddress")]
    public required CommonAddress SourceAddress
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The current status of the inbound plan. Possible values: <c>ACTIVE</c>, <c>INACTIVE</c>, <c>VOIDED</c>, <c>SHIPPED</c>, <c>ERRORED</c>. <c>INACTIVE</c> covers a plan cancelled before submission -- returned here with its real status instead of a 404 once the cancellation has completed.
    /// </summary>
    [JsonPropertyName("status")]
    [StringLength(1024, MinimumLength = 1)]
    public required string Status
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonInboundPlanSummary? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return CreatedAt.ValueEquals(other.CreatedAt)
            && InboundPlanId.ValueEquals(other.InboundPlanId)
            && LastUpdatedAt.ValueEquals(other.LastUpdatedAt)
            && MarketplaceIds.ValueEquals(other.MarketplaceIds)
            && Name.ValueEquals(other.Name)
            && SourceAddress.ValueEquals(other.SourceAddress)
            && Status.ValueEquals(other.Status)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(CreatedAt);
        hash.AddValue(InboundPlanId);
        hash.AddValue(LastUpdatedAt);
        hash.AddValue(MarketplaceIds);
        hash.AddValue(Name);
        hash.AddValue(SourceAddress);
        hash.AddValue(Status);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
