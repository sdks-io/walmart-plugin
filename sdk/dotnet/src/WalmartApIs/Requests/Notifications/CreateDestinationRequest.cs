using System.Collections.Generic;
using System.Text.Json;

namespace WalmartApIs.Requests.Notifications;

/// <summary>
/// The inputs of the CreateDestination operation.
/// </summary>
public sealed record CreateDestinationRequest
{
    public required IReadOnlyDictionary<string, JsonElement> Body { get; init; }
}
