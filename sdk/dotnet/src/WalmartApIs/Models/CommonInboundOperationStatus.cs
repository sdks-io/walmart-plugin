using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using WalmartApIs.Core.Extensions;
using WalmartApIs.Core.Models;
using WalmartApIs.Models.Enums;

namespace WalmartApIs.Models;

/// <summary>
/// GetInboundOperationStatus response.
/// </summary>
public record CommonInboundOperationStatus
{
    /// <summary>
    /// The name of the operation in the asynchronous API call.
    /// </summary>
    [JsonPropertyName("operation")]
    [StringLength(1024, MinimumLength = 1)]
    public required string Operation
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The operation ID returned by the asynchronous API call.
    /// </summary>
    [JsonPropertyName("operationId")]
    [StringLength(38, MinimumLength = 36)]
    [RegularExpression("^[a-zA-Z0-9-]*$")]
    public required string OperationId
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The problems in the processing of the asynchronous operation.
    /// </summary>
    [JsonPropertyName("operationProblems")]
    public required IReadOnlyList<CommonOperationProblem> OperationProblems
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    /// <summary>
    /// The status of an operation.
    /// </summary>
    [JsonPropertyName("operationStatus")]
    public required CommonOperationStatus OperationStatus
    {
        get;
        init => field = value ?? throw new ArgumentNullException(nameof(value));
    }

    [JsonExtensionData]
    public AdditionalProperties AdditionalProperties { get; init; } = [];

    public virtual bool Equals(CommonInboundOperationStatus? other)
    {
        if (ReferenceEquals(this, other))
            return true;

        if (other is null || EqualityContract != other.EqualityContract)
            return false;

        return Operation.ValueEquals(other.Operation)
            && OperationId.ValueEquals(other.OperationId)
            && OperationProblems.ValueEquals(other.OperationProblems)
            && OperationStatus.ValueEquals(other.OperationStatus)
            && AdditionalProperties.ValueEquals(other.AdditionalProperties);
    }

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(EqualityContract);
        hash.AddValue(Operation);
        hash.AddValue(OperationId);
        hash.AddValue(OperationProblems);
        hash.AddValue(OperationStatus);
        hash.AddValue(AdditionalProperties);

        return hash.ToHashCode();
    }
}
