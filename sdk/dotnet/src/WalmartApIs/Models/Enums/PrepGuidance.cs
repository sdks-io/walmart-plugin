using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

/// <summary>
/// High-level guidance on whether/how an item needs to be prepped.
/// </summary>
[JsonConverter(typeof(StringEnumConverter<PrepGuidance>))]
public sealed class PrepGuidance : OpenStringEnum<PrepGuidance>
{
    private PrepGuidance(string value) : base(value)
    {
    }

    public static readonly PrepGuidance ConsultHelpDocuments = new("ConsultHelpDocuments");

    public static readonly PrepGuidance NoAdditionalPrepRequired = new("NoAdditionalPrepRequired");

    public static readonly PrepGuidance SeePrepInstructionsList = new("SeePrepInstructionsList");

    public TResult Match<TResult>(Func<TResult> onConsultHelpDocuments,
        Func<TResult> onNoAdditionalPrepRequired,
        Func<TResult> onSeePrepInstructionsList,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == ConsultHelpDocuments => onConsultHelpDocuments(),
            _ when this == NoAdditionalPrepRequired => onNoAdditionalPrepRequired(),
            _ when this == SeePrepInstructionsList => onSeePrepInstructionsList(),
            _ => otherwise(Value)
        };

    public void Match(Action onConsultHelpDocuments,
        Action onNoAdditionalPrepRequired,
        Action onSeePrepInstructionsList,
        Action<string> otherwise)
    {
        if (this == ConsultHelpDocuments) onConsultHelpDocuments();
        else if (this == NoAdditionalPrepRequired) onNoAdditionalPrepRequired();
        else if (this == SeePrepInstructionsList) onSeePrepInstructionsList();
        else otherwise(Value);
    }
}
