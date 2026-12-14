/**
 * Add these functions to the EXISTING bound Apps Script project.
 * Keep the existing doGet() for the legacy Apps Script UI only if needed;
 * replace it with this doGet(e) so JSONP employee loading works.
 */
function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : '';
  if (action === 'employees') {
    const data = getAttendanceFormData();
    const callback = String(e.parameter.callback || 'callback').replace(/[^\w.$]/g, '');
    return ContentService.createTextOutput(callback + '(' + JSON.stringify(data) + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return HtmlService.createHtmlOutput('R3 LPG Attendance API is running.');
}

function doPost(e) {
  try {
    const p = e && e.parameter ? e.parameter : {};
    if (p.action !== 'submit') throw new Error('Invalid request.');
    const result = submitAttendance({
      employeeName: p.employeeName,
      location: p.hub,
      action: p.attendanceAction,
      selfieData: p.selfieData,
      latitude: p.latitude,
      longitude: p.longitude,
      accuracy: p.accuracy
    });
    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const log = ss.getSheetByName('EMAIL LOG') || ss.insertSheet('EMAIL LOG');
    log.appendRow([new Date(), 'ATTENDANCE API ERROR', String(err.message || err)]);
    return ContentService.createTextOutput(JSON.stringify({success:false,error:String(err.message || err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
