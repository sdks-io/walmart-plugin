namespace WalmartApIs.Requests.ShippingTemplateApi;

/// <summary>
/// The inputs of the DeleteShippingTemplate operation.
/// </summary>
public sealed record DeleteShippingTemplateRequest
{
    /// <summary>
    /// The unique identifier of the shipping template to delete.
    /// </summary>
    public required string ShippingTemplateId { get; init; }
}
