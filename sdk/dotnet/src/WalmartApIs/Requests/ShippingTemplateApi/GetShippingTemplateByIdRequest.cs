namespace WalmartApIs.Requests.ShippingTemplateApi;

/// <summary>
/// The inputs of the GetShippingTemplateById operation.
/// </summary>
public sealed record GetShippingTemplateByIdRequest
{
    /// <summary>
    /// The unique identifier of the shipping template.
    /// </summary>
    public required string ShippingTemplateId { get; init; }
}
