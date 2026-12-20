/**
 * DevAura – lead capture web app.
 * Paste this whole file into Extensions → Apps Script of the leads Google Sheet,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Full steps: google-apps-script/README.md
 */

// Email that gets a notification for every new lead. Leave "" to disable.
var NOTIFY_EMAIL = "";

var TIMEZONE = "Africa/Cairo";
var MAX_FIELD_LENGTH = 2000;

// Column order per tab. Unknown fields are appended as extra columns automatically.
var SHEETS = {
  "Subscriptions": ["timestamp", "plan", "price", "currency", "regularPrice", "offerActive", "name", "phone", "business", "notes", "page", "language"],
  "Consultations": ["timestamp", "projectType", "budget", "name", "phone", "email", "details", "page", "language"],
  "Demo Requests": ["timestamp", "name", "phone", "whatsapp", "email", "projectDetails", "page", "language"]
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var sheetName = body.sheet;
    var data = body.data || {};
    if (!SHEETS.hasOwnProperty(sheetName)) return json_({ ok: false, error: "unknown sheet" });
    if (data.website) return json_({ ok: true }); // honeypot

    lock.waitLock(10000);
    var sheet = getSheet_(sheetName);
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

    // Add columns for any new field names.
    Object.keys(data).forEach(function (key) {
      if (headers.indexOf(key) === -1) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key).setFontWeight("bold");
      }
    });

    data.timestamp = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd HH:mm:ss");
    var row = headers.map(function (h) { return clean_(data[h]); });
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) notify_(sheetName, headers, row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

// Lets you open the web-app URL in a browser to check it is live.
function doGet() {
  return json_({ ok: true, service: "devaura-leads" });
}

function getSheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, SHEETS[name].length).setValues([SHEETS[name]]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trim, cap length and neutralise spreadsheet formulas (=, +, -, @) so user input is stored as text.
function clean_(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean" || typeof value === "number") return value;
  var s = String(value).trim().slice(0, MAX_FIELD_LENGTH);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function notify_(sheetName, headers, row) {
  var lines = headers.map(function (h, i) { return h + ": " + row[i]; }).join("\n");
  MailApp.sendEmail(NOTIFY_EMAIL, "DevAura – new lead (" + sheetName + ")", lines);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor (select "setup" → Run) to create the three tabs and grant permissions.
function setup() {
  Object.keys(SHEETS).forEach(getSheet_);
}
