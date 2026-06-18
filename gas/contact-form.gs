/**
 * ============================================================
 *  Contact Form Backend — Google Apps Script
 *  Connects to: Contact.tsx  →  GAS_ENDPOINT constant
 *  Stores submissions in the active Google Sheet.
 * ============================================================
 *
 *  SHEET COLUMNS (auto-created on first submission):
 *  A: Timestamp  B: Name  C: Email  D: Message
 * ============================================================
 */

/** Called when the portfolio form POSTs to this deployment URL */
function doPost(e) {
  try {
    // ── Parse JSON body ──────────────────────────────────────
    const data = JSON.parse(e.postData.contents);

    // ── Honeypot bot check ───────────────────────────────────
    // The "website" field is hidden from real users. If it's
    // filled in, it was a bot — silently discard.
    if (data.website && data.website.trim() !== "") {
      return jsonResponse({ status: "ok", note: "honeypot" });
    }

    // ── Validate required fields ─────────────────────────────
    if (!data.name || !data.email || !data.message) {
      return jsonResponse({ status: "error", message: "Missing required fields" });
    }

    // ── Write to Sheet ───────────────────────────────────────
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Add header row automatically if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Message"]);
      sheet.getRange(1, 1, 1, 4).setFontWeight("bold").setBackground("#fdfd96");
    }

    sheet.appendRow([
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.name.trim(),
      data.email.trim().toLowerCase(),
      data.message.trim(),
    ]);

    // ── Optional: send email notification ───────────────────
    // Uncomment the block below to get an email every time
    // someone submits the form.
    /*
    MailApp.sendEmail({
      to: "professorauggie@gmail.com",
      subject: "📬 New Portfolio Contact: " + data.name,
      body: [
        "Name:    " + data.name,
        "Email:   " + data.email,
        "Message: " + data.message,
        "",
        "Received at: " + new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      ].join("\n"),
    });
    */

    return jsonResponse({ status: "success" });

  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

/** Health-check — visit the /exec URL in a browser to confirm it's live */
function doGet(e) {
  return jsonResponse({ status: "ok", message: "Contact form API is running ✅" });
}

/** Helper: wrap a JS object as a JSON ContentService response */
function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
