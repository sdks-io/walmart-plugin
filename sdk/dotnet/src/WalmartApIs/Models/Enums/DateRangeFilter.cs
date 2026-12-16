using System;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Enum;

namespace WalmartApIs.Models.Enums;

[JsonConverter(typeof(StringEnumConverter<DateRangeFilter>))]
public sealed class DateRangeFilter : OpenStringEnum<DateRangeFilter>
{
    private DateRangeFilter(string value) : base(value)
    {
    }

    public static readonly DateRangeFilter LastUpdatedAfter = new("LastUpdatedAfter");

    public static readonly DateRangeFilter LastUpdatedBefore = new("LastUpdatedBefore");

    public TResult Match<TResult>(Func<TResult> onLastUpdatedAfter,
        Func<TResult> onLastUpdatedBefore,
        Func<string, TResult> otherwise) =>
        this switch
        {
            _ when this == LastUpdatedAfter => onLastUpdatedAfter(),
            _ when this == LastUpdatedBefore => onLastUpdatedBefore(),
            _ => otherwise(Value)
        };

    public void Match(Action onLastUpdatedAfter, Action onLastUpdatedBefore, Action<string> otherwise)
    {
        if (this == LastUpdatedAfter) onLastUpdatedAfter();
        else if (this == LastUpdatedBefore) onLastUpdatedBefore();
        else otherwise(Value);
    }
}
