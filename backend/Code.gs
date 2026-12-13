/**
 * NGEN forms backend — Google Apps Script Web App.
 * ---------------------------------------------------------------------
 * Handles the forms on the site:
 *   - Newsletter signup (site-wide footer + homepage)      -> formType: "newsletter"
 *   - Contact / apply form                                 -> formType: "contact"
 *   - Investor deal-flow request (/capital-network/investors) -> formType: "investor-request"
 *   - Fellowship interest (/global-fellowship)                 -> formType: "fellowshipInterest"
 *     Appends a row on the "Fellowship Interest" tab and emails
 *     info@ngennetwork.org. It does not email the parent.
 *     Columns: timestamp, parentName, parentEmail, grade, school,
 *     message, language, page, source.
 *     Redeploy this web app (new version of the existing deployment)
 *     before the site can save a row. Until then the site asks the
 *     family to email info@ instead.
 *
 * The old consultation handlers (startup-challenge, startupChallengeLead,
 * and startupChallengeSession) were removed from this file on December 13,
 * 2026. They are in archive/global-fellowship/backend/Code.gs. The deployed
 * web app may still run them until this file is redeployed. Do not post
 * new interest through startupChallengeLead: that handler emails the parent
 * a consultation note with a booking link.
 *
 * All are posted as JSON (see src/lib/submitToAppsScript.js on the
 * Next.js side). Every submission is appended as a row to a tab in the
 * Google Sheet named in SPREADSHEET_ID below; a submitted resume file
 * (contact form only) is saved into the Drive folder named in
 * DRIVE_FOLDER_ID and linked from the sheet row.
 *
 * See SETUP.md at the project root for how to wire this up end to end —
 * this file alone does nothing until it's pasted into an Apps Script
 * project, the two IDs below are filled in, and it's deployed as a Web
 * App.
 */

// Fill these in — see SETUP.md steps 1 and 2 for where to find them.
const SPREADSHEET_ID = "PUT_YOUR_GOOGLE_SHEET_ID_HERE";
const DRIVE_FOLDER_ID = "PUT_YOUR_DRIVE_FOLDER_ID_HERE";

const RESUME_MIME_TYPES = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.formType === "newsletter") {
      return handleNewsletter(data);
    }
    if (data.formType === "contact") {
      return handleContact(data);
    }
    if (data.formType === "investor-request") {
      return handleInvestorRequest(data);
    }
    if (data.formType === "fellowshipInterest") {
      return handleFellowshipInterest(data);
    }
    return jsonResponse({ ok: false, error: "Unknown form type." });
  } catch (err) {
    return jsonResponse({ ok: false, error: "Server error: " + err.message });
  }
}

// Lets you open the deployed URL directly in a browser to confirm it's
// live, without submitting anything.
function doGet() {
  return ContentService.createTextOutput("NGEN forms backend is running.");
}

function handleNewsletter(data) {
  const email = (data.email || "").trim();
  if (!email) {
    return jsonResponse({ ok: false, error: "Email is required." });
  }

  const sheet = getOrCreateSheet("Newsletter", ["Timestamp", "Email"]);

  // Skip exact duplicates so re-submitting doesn't pile up repeat rows.
  // A header-only sheet has no data rows; getRange rejects a row count of 0.
  const lastRow = sheet.getLastRow();
  const existingEmails = lastRow > 1 ? sheet.getRange(2, 2, lastRow - 1, 1).getValues().flat() : [];
  if (existingEmails.some((e) => String(e).toLowerCase() === email.toLowerCase())) {
    return jsonResponse({ ok: true });
  }

  sheet.appendRow([new Date(), email]);
  return jsonResponse({ ok: true });
}

function handleContact(data) {
  const firstName = (data.firstName || "").trim();
  const lastName = (data.lastName || "").trim();
  const email = (data.email || "").trim();
  const message = (data.message || "").trim();

  if (!firstName || !lastName || !email || !message) {
    return jsonResponse({ ok: false, error: "Please fill in all required fields." });
  }

  let resumeLink = "";
  if (data.resumeBase64 && data.resumeFileName) {
    try {
      resumeLink = saveResume(data.resumeBase64, data.resumeFileName);
    } catch (err) {
      // Don't fail the whole submission just because the resume upload
      // broke — the message itself still matters.
      resumeLink = "Upload failed: " + err.message;
    }
  }

  const sheet = getOrCreateSheet("Contact", [
    "Timestamp",
    "First Name",
    "Last Name",
    "Email",
    "Message",
    "Resume",
  ]);
  sheet.appendRow([new Date(), firstName, lastName, email, message, resumeLink]);
  return jsonResponse({ ok: true });
}

function handleInvestorRequest(data) {
  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const role = (data.role || "").trim();

  if (!name || !email || !role) {
    return jsonResponse({ ok: false, error: "Please fill in all required fields." });
  }

  const sheet = getOrCreateSheet("Investor Requests", [
    "Timestamp",
    "Name",
    "Email",
    "Role",
    "Sectors",
    "Check Size",
    "LinkedIn / Fund URL",
  ]);
  sheet.appendRow([
    new Date(),
    name,
    email,
    role,
    data.sectors || "",
    data.checkSize || "",
    data.linkedin || "",
  ]);
  return jsonResponse({ ok: true });
}

function resumeBlob(base64, fileName) {
  var ext = (fileName.split(".").pop() || "").toLowerCase();
  var mimeType = RESUME_MIME_TYPES[ext] || MimeType.PLAIN_TEXT;
  var bytes = Utilities.base64Decode(base64);
  return Utilities.newBlob(bytes, mimeType, fileName);
}

function saveResume(base64, fileName) {
  var folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
  var file = folder.createFile(resumeBlob(base64, fileName));

  // Leave the file on the folder's own sharing. Résumés stay private to
  // whoever already has access to the info@ Drive folder.
  return file.getUrl();
}

function getOrCreateSheet(name, headerRow) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
    sheet.appendRow(headerRow);
    sheet.getRange(1, 1, 1, headerRow.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function isEmailAddress(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

function oneLine(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

var FELLOWSHIP_INTEREST_HEADERS = ["timestamp", "parentName", "parentEmail", "grade", "school", "message", "language", "page", "source"];
var FELLOWSHIP_INBOX = "info@ngennetwork.org";

function handleFellowshipInterest(data) {
  var parentName = oneLine(data.parentName);
  var parentEmail = oneLine(data.parentEmail);
  var grade = oneLine(data.grade);
  var school = oneLine(data.school);
  var message = oneLine(data.message);
  var language = oneLine(data.language) || "en";
  var page = oneLine(data.page);
  var source = oneLine(data.source).toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || "direct";

  if (!parentName || !isEmailAddress(parentEmail) || !grade) {
    return jsonResponse({ ok: false, error: "Please fill in all required fields." });
  }

  var sheet = getOrCreateSheet("Fellowship Interest", FELLOWSHIP_INTEREST_HEADERS);
  sheet.appendRow([new Date(), parentName, parentEmail, grade, school, message, language, page, source]);

  try {
    MailApp.sendEmail({
      to: FELLOWSHIP_INBOX,
      replyTo: parentEmail,
      subject: "Fellowship interest: " + parentName,
      body: [
        "Someone left their details on the closed Global Fellowship page.",
        "",
        "Parent: " + parentName,
        "Email: " + parentEmail,
        "Grade: " + grade,
        "School: " + (school || "—"),
        "Message: " + (message || "—"),
        "Language: " + language,
        "Page: " + (page || "—"),
        "Source: " + source,
      ].join("\n"),
    });
  } catch (err) {
    // The row is already saved. The team can still read it from the sheet.
  }

  return jsonResponse({ ok: true });
}

/**
 * Run this once manually from the Apps Script editor (select it in the
 * function dropdown, then click Run) to confirm SPREADSHEET_ID and
 * DRIVE_FOLDER_ID are both correct before wiring up the live site — it
 * writes one obviously-fake row to each tab and uploads one tiny test
 * file, so you can check the Sheet and Drive folder by hand.
 */
function test_verifySetup() {
  handleNewsletter({ email: "setup-test@example.com" });
  handleContact({
    firstName: "Setup",
    lastName: "Test",
    email: "setup-test@example.com",
    message: "This is a test row from test_verifySetup(). Safe to delete.",
    resumeBase64: Utilities.base64Encode("This is a test file."),
    resumeFileName: "setup-test.pdf",
  });
  handleFellowshipInterest({
    parentName: "TEST Setup Parent",
    parentEmail: FELLOWSHIP_INBOX,
    grade: "TEST",
    school: "TEST",
    message: "TEST row from test_verifySetup(). Safe to delete.",
    language: "en",
    page: "/global-fellowship",
    source: "test",
  });
  Logger.log("Done — check the Sheet tabs, the Drive folder, and info@ only for the test emails.");
}
