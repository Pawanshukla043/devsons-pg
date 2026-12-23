/**
 * Google Apps Script: Store Booking Data in Google Sheet
 * Sheet ID: 1MizBhT-1WjCZGrvHdIR1S4SqKEuEwd4l3ZG0O15AAwA
 *
 * Setup:
 * 1. Open https://script.google.com/ using ps0871249@gmail.com
 * 2. Create a new project and add Code.gs and EmailService.gs
 * 3. Deploy -> New deployment -> Web app
 *    - Execute as: Me (ps0871249@gmail.com)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into script.js (GOOGLE_SCRIPT_URL)
 */

const SPREADSHEET_ID = '1MizBhT-1WjCZGrvHdIR1S4SqKEuEwd4l3ZG0O15AAwA';
const SHEET_NAME = 'Bookings';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp',
        'Full Name',
        'Phone Number',
        'Email',
        'Room Type',
        'Move-in Date',
        'Message'
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
    }

    sheet.appendRow([
      new Date(),
      data.fullName || '',
      data.phone || '',
      data.email || '',
      data.roomType || '',
      data.moveInDate || '',
      data.message || ''
    ]);

    // Send confirmation email using EmailService.gs
    if (data.email) {
      sendBookingConfirmationEmail(data);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
