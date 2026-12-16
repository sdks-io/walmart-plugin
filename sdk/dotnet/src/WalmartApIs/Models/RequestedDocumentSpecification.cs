using System;
using System.Collections.Generic;
using System.Text.Json;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

public record RequestedDocumentSpecification
{
    [JsonPropertyName("format")]
    public required FormatShipping Format
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("size")]
    public required Size Size
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonPropertyName("dpi")]
    public required Dpi Dpi
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("pageLayout")]
    public PageLayout? PageLayout { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("needFileJoining")]
    public bool? NeedFileJoining { get; init; }

    /// <summary>
    /// Optional list of additional print specs (customs forms,
    /// invoice attachments, etc). Compressed shape; full fidelity
    /// tracked in a follow-up PR.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonPropertyName("printOptions")]
    public IReadOnlyList<IReadOnlyDictionary<string, JsonElement>>? PrintOptions
    {
        get;
        init => field = value?.ToOrdinalDictionaries();
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(RequestedDocumentSpecification? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Format.ValueEquals(other.Format)
            && Size.ValueEquals(other.Size)
            && Dpi.ValueEquals(other.Dpi)
            && PageLayout.ValueEquals(other.PageLayout)
            && NeedFileJoining.ValueEquals(other.NeedFileJoining)
            && PrintOptions.ValueEquals(other.PrintOptions)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Format);
        hash.AddValue(Size);
        hash.AddValue(Dpi);
        hash.AddValue(PageLayout);
        hash.AddValue(NeedFileJoining);
        hash.AddValue(PrintOptions);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
