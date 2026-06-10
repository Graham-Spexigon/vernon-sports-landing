/**
 * Vernon Indoor Sports Project -- form intake
 *
 * Receives form submissions from the landing page (index.html, info.html)
 * and writes each one as a row in this spreadsheet, on a tab named for
 * the form type. Creates the tab and header row automatically the first
 * time it sees a new form type.
 *
 * Setup: see README.md "Wiring up form submissions (Google Sheets)".
 */

const SHEET_NAMES = {
  court_time: "Court Time Requests",
  membership: "Memberships",
  sponsorship: "Sponsorships",
  contact: "Contact",
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheetName = SHEET_NAMES[data.formType] || "Other";

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(Object.keys(data));
    }

    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const row = headers.map((h) => (data[h] !== undefined ? data[h] : ""));
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
