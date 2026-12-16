using System.ComponentModel.DataAnnotations;

namespace WalmartApIs.Requests.Reports;

/// <summary>
/// The inputs of the DownloadOldReport operation.
/// </summary>
public sealed record DownloadOldReportRequest
{
    /// <summary>
    /// Settlement summary report identifier — the report date in MMddyyyy format (e.g. 06172026)
    /// </summary>
    public required string SummaryReportId { get; init; }

    /// <summary>
    /// Numeric partner/seller ID
    /// </summary>
    [RegularExpression("^[0-9]{1,50}$")]
    public required string PartnerId { get; init; }
}
