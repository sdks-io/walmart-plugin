using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record AccessPoint
{
    [JsonPropertyName("accessPointId")]
    public required string AccessPointId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("name")]
    public required string Name
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("type")]
    public TypeAccessPoint? Type { get; init; }

    [JsonPropertyName("address")]
    public required AddressMerchantFulfillmentSellerFulfilledLabels Address
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Per-day operating hours. Compressed shape; full
    /// DayOfWeekTimeMap fidelity tracked in a follow-up PR.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("operatingHours")]
    public IReadOnlyDictionary<string, JsonElement>? OperatingHours
    {
        get;
        init => field = value?.ToOrdinalDictionary();
    }

    /// <summary>
    /// IANA timezone name (e.g. America/Los_Angeles).
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("timezone")]
    public string? Timezone { get; init; }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(AccessPoint? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return AccessPointId.ValueEquals(other.AccessPointId)
            && Name.ValueEquals(other.Name)
            && Type.ValueEquals(other.Type)
            && Address.ValueEquals(other.Address)
            && OperatingHours.ValueEquals(other.OperatingHours)
            && Timezone.ValueEquals(other.Timezone)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(AccessPointId);
        hash.AddValue(Name);
        hash.AddValue(Type);
        hash.AddValue(Address);
        hash.AddValue(OperatingHours);
        hash.AddValue(Timezone);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
