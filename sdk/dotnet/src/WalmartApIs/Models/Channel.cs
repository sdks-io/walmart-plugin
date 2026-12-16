using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;

namespace WalmartApIs.Models;

public record Channel
{
    [JsonPropertyName("channelOwner")]
    public required string ChannelOwner
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("channelName")]
    public required string ChannelName
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("type")]
    public required string Type
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("webhookConfig")]
    public IReadOnlyDictionary<string, JsonElement>? WebhookConfig
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("status")]
    public string? Status { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("channelId")]
    public string? ChannelId { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("createdTimestamp")]
    public long? CreatedTimestamp { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("lastModifiedTimestamp")]
    public long? LastModifiedTimestamp { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(Channel? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return ChannelOwner.ValueEquals(other.ChannelOwner)
            && ChannelName.ValueEquals(other.ChannelName)
            && Type.ValueEquals(other.Type)
            && WebhookConfig.ValueEquals(other.WebhookConfig)
            && Status.ValueEquals(other.Status)
            && ChannelId.ValueEquals(other.ChannelId)
            && CreatedTimestamp.ValueEquals(other.CreatedTimestamp)
            && LastModifiedTimestamp.ValueEquals(other.LastModifiedTimestamp)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(ChannelOwner);
        hash.AddValue(ChannelName);
        hash.AddValue(Type);
        hash.AddValue(WebhookConfig);
        hash.AddValue(Status);
        hash.AddValue(ChannelId);
        hash.AddValue(CreatedTimestamp);
        hash.AddValue(LastModifiedTimestamp);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
