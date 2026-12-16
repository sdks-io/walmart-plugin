using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

/// <summary>
/// Inbound plan containing details of the WFS inbound workflow. <c>sourceAddress</c> is required in the general case, but may be absent for an <c>INACTIVE</c> plan cancelled before submission: upstream resolves it from the original create-plan request, and on the rare operational edge case where that request can no longer be read, returns the plan without it rather than failing the whole read.
/// </summary>
public record CommonInboundPlan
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
    /// A list of Walmart marketplace IDs.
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
    /// Packing options for the inbound plan. Populated after generation via the corresponding operation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("packingOptions")]
    public IReadOnlyList<CommonPackingOptionSummary>? PackingOptions { get; init; }

    /// <summary>
    /// Placement options for the inbound plan. Populated after generation via the corresponding operation.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("placementOptions")]
    public IReadOnlyList<CommonPlacementOptionSummary>? PlacementOptions { get; init; }

    /// <summary>
    /// A list of shipment IDs for the inbound plan. Populated after <c>confirmPlacementOptions</c>.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("shipments")]
    public IReadOnlyList<CommonShipmentSummary>? Shipments { get; init; }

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
    /// Current status of the inbound plan. Possible values: <c>ACTIVE</c>, <c>INACTIVE</c>, <c>VOIDED</c>, <c>SHIPPED</c>, <c>ERRORED</c>. <c>INACTIVE</c> covers a plan cancelled before submission -- returned here with its real status instead of a 404 once the cancellation has completed.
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

    public virtual bool Equals(CommonInboundPlan? other)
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
            && PackingOptions.ValueEquals(other.PackingOptions)
            && PlacementOptions.ValueEquals(other.PlacementOptions)
            && Shipments.ValueEquals(other.Shipments)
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
        hash.AddValue(PackingOptions);
        hash.AddValue(PlacementOptions);
        hash.AddValue(Shipments);
        hash.AddValue(SourceAddress);
        hash.AddValue(Status);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
