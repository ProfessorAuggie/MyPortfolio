/**
 * ============================================================
 *  Contact Form Backend — Google Apps Script
 *  Sheet: "Test Sheet" (Portfolio Contact Submissions)
 *  Deployment: AKfycbzseeH7s2aH-M-KKBV1nnVddqG8jJnnDSXctjWq5gjYmNN24cnEqBde9-4-DaN_N8NV0g
 * ============================================================
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Honeypot — silently discard bots
    if (data.website && data.website.trim() !== "") {
      return jsonResponse({ status: "ok" });
    }

    // Write to Sheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Message"]);
    }
    sheet.appendRow([new Date(), data.name, data.email, data.message]);

    // Email notification
    MailApp.sendEmail(
      "professorauggie@gmail.com",
      "New Contact: " + data.name,
      "Name: " + data.name + "\nEmail: " + data.email + "\nMessage: " + data.message
    );

    return jsonResponse({ status: "ok" });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

function jsonResponse(d) {
  return ContentService
    .createTextOutput(JSON.stringify(d))
    .setMimeType(ContentService.MimeType.JSON);
}
