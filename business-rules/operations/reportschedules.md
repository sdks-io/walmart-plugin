# ReportSchedules

## `GET /v4/reports/report-schedules` (`getReportSchedules`)

- **loud**, account-config/-: The report type is in the definition's enum but not enabled in production for the seller → outcome not stated. **Do:** Use only report types the Partner Reporting Platform docs list as enabled in production, and handle a refusal of any other type. Also: `createReport`, `getReports`, `createReportSchedule`. *(spec `spec/walmart-apis.json`; `createReport.2`)*
- **silent**, -/lists: getReportSchedules is called → All schedules come back in one response, with no paging token. **Do:** Read the whole reportSchedules list from one call; do not page. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/reports.md`; `getReportSchedules.1`)*

## `POST /v4/reports/report-schedules` (`createReportSchedule`)

- **loud**, account-config/-: The report type is in the definition's enum but not enabled in production for the seller → outcome not stated. **Do:** Use only report types the Partner Reporting Platform docs list as enabled in production, and handle a refusal of any other type. Also: `createReport`, `getReports`, `getReportSchedules`. *(spec `spec/walmart-apis.json`; `createReport.2`)*
- **silent**, state/side-effects: A report schedule's settings must change → No operation updates a schedule; the replacement schedule gets a new reportScheduleId. **Do:** Cancel the old schedule, create a new one with the full settings, and store the new reportScheduleId. Also: `cancelReportSchedule`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/reports.md`; `cancelReportSchedule.1`)*
- **silent**, -/values: createReportSchedule is called without nextReportCreationTime → The schedule first runs now. **Do:** Send nextReportCreationTime when the first run must not start immediately. *(spec `spec/walmart-apis.json`; `createReportSchedule.1`)*
- **silent**, -/values: A schedule is created with period P30D → The report runs every 30 days, not on a calendar day of the month. **Do:** Do not use P30D where a report must run on a fixed day of the month; calendar-monthly and yearly schedules cannot be expressed. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/reports.md`; `createReportSchedule.2`)*

## `DELETE /v4/reports/report-schedules/{schedule-id}` (`cancelReportSchedule`)

- **silent**, state/side-effects: A report schedule's settings must change → No operation updates a schedule; the replacement schedule gets a new reportScheduleId. **Do:** Cancel the old schedule, create a new one with the full settings, and store the new reportScheduleId. Also: `createReportSchedule`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/reports.md`; `cancelReportSchedule.1`)*
