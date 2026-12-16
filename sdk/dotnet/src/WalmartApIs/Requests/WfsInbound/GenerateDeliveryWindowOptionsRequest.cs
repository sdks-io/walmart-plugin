using System.ComponentModel.DataAnnotations;

namespace WalmartApIs.Requests.WfsInbound;

/// <summary>
/// The inputs of the GenerateDeliveryWindowOptions operation.
/// </summary>
public sealed record GenerateDeliveryWindowOptionsRequest
{
    /// <summary>
    /// Identifier of an inbound plan.
    /// </summary>
    public required string PlanId { get; init; }

    /// <summary>
    /// The shipment to generate delivery window options for.
    /// </summary>
    public required string ShipmentId { get; init; }

    /// <summary>
    /// Walmart extension (not in SP-API). Standard Carrier Alpha Code of the carrier delivering the shipment, case preserved. Supplying it generates drop trailer windows; omitting it generates live unload windows. The delivery type chosen here is kept when a generated window is confirmed. Carrier existence and drop trailer eligibility are validated when the window is confirmed.
    /// </summary>
    [StringLength(38, MinimumLength = 2)]
    [RegularExpression("^[A-Za-z0-9]{2,38}$")]
    public string? Scac { get; init; }
}
