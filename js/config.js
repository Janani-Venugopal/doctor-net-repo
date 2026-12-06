/**
 * DoctorNet India — AppSheet + Google Sheets Live Sync Configuration
 *
 * HOW APPSHEET SYNC WORKS (ZERO CODE FOR VOLUNTEERS):
 * 1. Import the 6 pre-filled CSV files from data/appsheet-template/ as 6 tabs
 *    in ONE Google Sheet: Stats, Appeals, Newsletters, FieldVisits, Press, Volunteers.
 * 2. In Google Sheets: Extensions -> AppSheet -> Create an app.
 *    Volunteers get a mobile + web app to manage Newsletters (Canva/PDF/Video),
 *    Field Visits, Appeals, Press items, Volunteers, and Headline Stats.
 * 3. In Google Sheets: File -> Share -> Publish to web -> publish each tab as
 *    "Comma-separated values (.csv)" and paste the 6 URLs below.
 *
 * Rows marked Status = "Published" / "Active" / "Completed" / "Memorial" sync live.
 * Rows marked "Draft" stay hidden. Leave any URL empty ("") to use built-in data
 * from js/data.js.
 */

window.DOCTORNET_CONFIG = {
  appSheetCsv: {
    // Tab 1: Stats — Columns: Key, Value, SubLabel
    stats: "",

    // Tab 2: Appeals — Columns: ID, Status, PatientName, Age, Condition, Hospital, Story, GoalINR, CollectedINR, CoordinatorName, CoordinatorPhone, OutcomeBadge, VideoID
    appeals: "",

    // Tab 3: Newsletters — Columns: ID, Status, Date, Title, PatientsMetric, Summary, CanvaURL, PdfURL, VideoID
    newsletters: "",

    // Tab 4: FieldVisits — Columns: ID, Status, Date, Location, Title, Summary, VideoID
    fieldVisits: "",

    // Tab 5: Press — Columns: ID, Status, Outlet, Date, Title, Blurb, ArticleURL
    press: "",

    // Tab 6: Volunteers — Columns: ID, Status, Name, Group, Role
    volunteers: ""
  }
};
