/**
 * ASL.DEV — Google Sheets (database) + Gmail notifier
 *
 * Bu skript portfolio contact formasidan kelgan xabarlarni:
 *   1) Google Sheets jadvaliga (database) yozadi;
 *   2) Gmail'ingizga (OWNER_EMAIL) xabar yuboradi.
 *
 * O'RNATISH (bir marta, ~2 daqiqa):
 *   1. https://sheets.new havolasini ochib, yangi Google Sheets jadval yarating.
 *      (Nomi: "AAB_012.uz — Xabarlar")
 *   2. Jadval ichida: Extensions (Kengaytmalar) -> Apps Script.
 *   3. Ushbu Code.gs faylidagi BARCHA kodni nusxalab, ochilgan muharrirga qo'ying.
 *   4. OWNER_EMAIL ni tekshiring (asilcikbro12@gmail.com bo'lishi kerak).
 *   5. Saqlang (Ctrl+S), keyin "Deploy" -> "New deployment".
 *      - Select type: "Web app"
 *      - Execute as: "Me" (siz)
 *      - Who has access: "Anyone"
 *      - Deploy -> Google ruxsat so'raganda "Authorize access" qilib ruxsat bering.
 *   6. Berilgan "Web app URL" (https://script.google.com/macros/s/.../exec) ni nusxalab,
 *      config.js faylidagi googleScriptUrl: "" qatoriga yozing.
 *   7. Saytni yangilab, formadan test xabar yuboring — xabar Google Sheets'ga yoziladi
 *      va Gmail'ingizga keladi.
 */

var OWNER_EMAIL = "asilcikbro12@gmail.com";
var SHEET_NAME = "Messages";
var SPREADSHEET_TITLE = "AAB_012.uz — Xabarlar (Database)";

function doGet() {
  return jsonResponse({ success: true, message: "AAB_012.uz form server ishlayapti." });
}

function doPost(e) {
  try {
    var data = parseBody(e);
    var name = String(data.name || "").trim().slice(0, 70);
    var email = String(data.email || "").trim().slice(0, 120);
    var topic = String(data.topic || "Savol").trim().slice(0, 80);
    var message = String(data.message || "").trim().slice(0, 2000);

    if (!name || !email || !message) {
      return jsonResponse({ success: false, message: "Ism, email va xabar maydonlari to'ldirilishi shart." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ success: false, message: "Email manzil noto'g'ri." });
    }

    var sheet = getMessagesSheet();
    // Sana | Ism | Email | Mavzu | Xabar
    sheet.appendRow([new Date(), name, email, topic, message]);

    var emailed = true;
    try {
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        replyTo: email,
        subject: "[AAB_012.uz] " + topic + " — " + name,
        htmlBody:
          "<h2>AAB_012.uz saytidan yangi xabar</h2>" +
          "<p><b>Ism:</b> " + escapeHtml(name) + "</p>" +
          "<p><b>Email:</b> " + escapeHtml(email) + "</p>" +
          "<p><b>Mavzu:</b> " + escapeHtml(topic) + "</p>" +
          "<p><b>Xabar:</b></p>" +
          "<p style=\"white-space:pre-wrap\">" + escapeHtml(message) + "</p>" +
          "<hr><p style=\"color:#888;font-size:12px\">Bu xabar Google Apps Script orqali yuborildi. " +
          "Barcha xabarlar Google Sheets jadvalida saqlanadi.</p>"
      });
    } catch (mailError) {
      emailed = false;
      console.error("Email yuborilmadi:", mailError);
    }

    return jsonResponse({
      success: true,
      emailed: emailed,
      sheetUrl: sheet.getParent().getUrl()
    });
  } catch (error) {
    console.error(error);
    return jsonResponse({
      success: false,
      message: "Server xatoligi: " + (error && error.message ? error.message : String(error))
    });
  }
}

/**
 * Bound spreadsheet bo'lsa o'shandan, bo'lmasa yangi jadval yaratib,
 * ID sini Script Properties'da saqlab qoladi.
 */
function getMessagesSheet() {
  var spreadsheet;
  var props = PropertiesService.getScriptProperties();
  var savedId = props.getProperty("SPREADSHEET_ID");

  if (savedId) {
    try {
      spreadsheet = SpreadsheetApp.openById(savedId);
    } catch (err) {
      spreadsheet = null;
    }
  }
  if (!spreadsheet) {
    try {
      spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    } catch (err) {
      spreadsheet = null;
    }
  }
  if (!spreadsheet) {
    spreadsheet = SpreadsheetApp.create(SPREADSHEET_TITLE);
    props.setProperty("SPREADSHEET_ID", spreadsheet.getId());
  }

  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Sana", "Ism", "Email", "Mavzu", "Xabar"]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 220);
    sheet.setColumnWidth(4, 120);
    sheet.setColumnWidth(5, 420);
  }
  return sheet;
}

function parseBody(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  try {
    return JSON.parse(e.postData.contents);
  } catch (err) {
    // Form-urlencoded yuborilgan bo'lsa ham ishlashi uchun.
    var result = {};
    var parts = String(e.postData.contents).split("&");
    parts.forEach(function (part) {
      var pair = part.split("=");
      if (pair.length === 2) {
        result[decodeURIComponent(pair[0].replace(/\+/g, " "))] =
          decodeURIComponent(pair[1].replace(/\+/g, " "));
      }
    });
    return result;
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
