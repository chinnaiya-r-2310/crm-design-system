# Manage Scheduled Emails

Storybook: **Work Items / Manage Scheduled Emails / Default**.

Recreates the supplied CRM Analytics reference with the existing NextGenLeftMenu, NextGenTopBand, Input, Dropdown, SetupTable, Button, Modal and WMSBar components. Typography and colors use design tokens, including the configured Puvi font.

- 98 sample schedules, preserving the reference's first five entries and repeated leads rows.
- Search, dashboard/status/frequency filters, visible-row selection and page-size/pagination controls are interactive.
- Narrow table values truncate with full values available through native title tooltips or schedule details.
- New Scheduler creates an in-memory example only. No backend requests, emails or persistent schedules.
- The screenshot's pink highlight is an annotation and is intentionally excluded.
- Created and Last Modified audit details follow Usage Limit: white structured tooltips with semibold headings, a cursor-following Created tooltip beside the component name, and an anchored arrow tooltip with a 2px offset for the avatar/date. Avatar sizing and audit spacing use the same tokens.
- Existing work items are unchanged.

Validation: story interaction test covers search, selection, frequency filtering and the preview-only creation dialog. Verify at desktop and narrow viewport widths; the table retains horizontal scrolling while the sidebar can be toggled on narrow screens.
