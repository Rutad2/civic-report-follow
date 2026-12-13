// =====================================
// After You Report It – statuses.js
// The words for each status in the practice report.
// To update the wording, change it here. report.js reads this list.
//
// These names are simplified for the practice. Real SF311 status
// wording may be different. Sources: sf.gov "Report damaged public
// property" and "SF311 Mobile App FAQ" (checked December 2026).
// =====================================

const STATUSES = [
  {
    name: "Received",
    means: "311 has your report and gave you a tracking number.",
    notMean: "Nobody has looked at the bench yet.",
    youCan: "Save your tracking number. You'll need it to check on your report."
  },
  {
    name: "Sent to a department",
    means: "311 passed your report to the city department in charge of this kind of problem.",
    notMean: "311 doesn't fix the bench itself. The department does.",
    youCan: "Wait. You don't need to report the same bench again."
  },
  {
    name: "Waiting for inspection",
    means: "The department plans to send someone to look at the bench. The city's typical time for this is 5 business days.",
    notMean: "5 days is for checking the bench, not fixing it. The repair can come later.",
    youCan: "If it's been a lot longer than 5 business days, check your report or call 311."
  },
  {
    name: "Closed",
    means: "The department finished its part of this request.",
    notMean: "Closed doesn't always mean fixed. Some departments close a request once the repair is on their work list.",
    youCan: "Go look at the bench, then answer the question below."
  }
];
