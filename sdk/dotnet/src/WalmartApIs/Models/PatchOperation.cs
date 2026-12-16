using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// A change to apply to a listing attribute. Each operation specifies the attribute to change and the new value.
/// </summary>
public record PatchOperation
{
    /// <summary>
    /// Type of operation to perform on the attribute.
    /// </summary>
    [JsonPropertyName("op")]
    public required Op Op
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// JSON Pointer path to the attribute to change. For example, <c>/attributes/brand</c> refers to the <c>brand</c> attribute in the listing's attributes object.
    /// </summary>
    [JsonPropertyName("path")]
    public required string Path
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// Value to set for the attribute. This field is absent for <c>delete</c> operations.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("value")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? Value
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(PatchOperation? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Op.ValueEquals(other.Op)
            && Path.ValueEquals(other.Path)
            && Value.ValueEquals(other.Value)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Op);
        hash.AddValue(Path);
        hash.AddValue(Value);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
