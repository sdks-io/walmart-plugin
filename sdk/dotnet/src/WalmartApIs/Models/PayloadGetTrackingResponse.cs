using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record PayloadGetTrackingResponse
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("trackingId")]
    public string? TrackingId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("alternateLegTrackingId")]
    public string? AlternateLegTrackingId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("eventHistory")]
    public IReadOnlyList<Event>? EventHistory { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("promisedDeliveryDate")]
    public DateTimeOffset? PromisedDeliveryDate { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("summary")]
    public TrackingSummary? Summary { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("proofOfDelivery")]
    public ProofOfDelivery? ProofOfDelivery { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PayloadGetTrackingResponse? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return TrackingId.ValueEquals(other.TrackingId)
            && AlternateLegTrackingId.ValueEquals(other.AlternateLegTrackingId)
            && EventHistory.ValueEquals(other.EventHistory)
            && PromisedDeliveryDate.ValueEquals(other.PromisedDeliveryDate)
            && Summary.ValueEquals(other.Summary)
            && ProofOfDelivery.ValueEquals(other.ProofOfDelivery)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(TrackingId);
        hash.AddValue(AlternateLegTrackingId);
        hash.AddValue(EventHistory);
        hash.AddValue(PromisedDeliveryDate);
        hash.AddValue(Summary);
        hash.AddValue(ProofOfDelivery);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
