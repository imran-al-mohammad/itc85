/**
 * ITC85 Alumni Picnic-2027
 * Minimal Apps Script endpoint (doPost only)
 * Deploy as Web App → Execute as: Me, Who has access: Anyone
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const MEMBER_COST = 2000;
    const SPOUSE_COST = 1300;
    const CHILD_COST = 1300;
    const DRIVER_COST = 800;

    const numChildren = parseInt(data.children, 10) || 0;
    const spouseCost = data.spouse ? SPOUSE_COST : 0;
    const childrenCost = numChildren * CHILD_COST;
    const driverCost = data.driver ? DRIVER_COST : 0;
    const total = MEMBER_COST + spouseCost + childrenCost + driverCost;

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Registrations');

    if (!sheet) {
      sheet = ss.insertSheet('Registrations');
      sheet.appendRow([
        'Timestamp', 'Name', 'Mobile', 'Spouse', 'No. of Children', 'Driver',
        'Bus Stoppage', 'Payment Method', 'Payment Details',
        'Member Cost', 'Spouse Cost', 'Children Cost', 'Driver Cost', 'Total Amount',
        'Transport'
      ]);
      sheet.getRange(1, 1, 1, 15).setFontWeight('bold').setBackground('#232626').setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
    }

    // Add the new header to existing registration sheets without shifting columns.
    const transportHeader = sheet.getRange(1, 15);
    if (!transportHeader.getValue()) {
      transportHeader.setValue('Transport')
        .setFontWeight('bold')
        .setBackground('#232626')
        .setFontColor('#FFFFFF');
    }

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.mobile || '',
      data.spouse ? 'Yes' : 'No',
      numChildren,
      data.driver ? 'Yes' : 'No',
      data.busStoppage || '',
      data.paymentMethod || '',
      data.paymentDetails || '',
      MEMBER_COST,
      spouseCost,
      childrenCost,
      driverCost,
      total,
      data.transport || ''
    ]);

    // Optional: refresh dashboard
    setupDashboard(ss);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, total: total }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, message: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Create / refresh Dashboard sheet
 */
function setupDashboard(ss) {
  ss = ss || SpreadsheetApp.getActiveSpreadsheet();
  let dash = ss.getSheetByName('Dashboard');
  if (!dash) {
    dash = ss.insertSheet('Dashboard', 0);
  }
  dash.clear();

  dash.getRange('A1').setValue('ITC85 Alumni Picnic-2027 — Dashboard').setFontSize(18).setFontWeight('bold');
  dash.getRange('A1:F1').merge();

  dash.getRange('A3').setValue('SUMMARY').setFontWeight('bold').setBackground('#232626').setFontColor('#FFFFFF');
  dash.getRange('A3:B3').merge();

  const summary = [
    ['Total Registrations', '=COUNTA(Registrations!B2:B)'],
    ['Total Members', '=COUNTA(Registrations!B2:B)'],
    ['Total Spouses', '=COUNTIF(Registrations!D2:D,"Yes")'],
    ['Total Children', '=SUM(Registrations!E2:E)'],
    ['Total Drivers', '=COUNTIF(Registrations!F2:F,"Yes")'],
    ['Total People', '=B5+B6+B7+B8'],
    ['Total Amount Collected (৳)', '=SUM(Registrations!N2:N)'],
    ['Average per Registration (৳)', '=IF(B4=0,0,B10/B4)']
  ];
  dash.getRange(4, 1, summary.length, 2).setValues(summary);
  dash.getRange('A4:A11').setFontWeight('bold');
  dash.getRange('B4:B11').setNumberFormat('#,##0');

  dash.getRange('A13').setValue('BUS STOPPAGE BREAKDOWN').setFontWeight('bold').setBackground('#232626').setFontColor('#FFFFFF');
  dash.getRange('A13:B13').merge();
  dash.getRange('A14').setValue('Stoppage');
  dash.getRange('B14').setValue('Count');
  dash.getRange('A14:B14').setFontWeight('bold');
  dash.getRange('A15').setFormula('=QUERY(Registrations!G2:G,"SELECT G, COUNT(G) WHERE G IS NOT NULL GROUP BY G ORDER BY COUNT(G) DESC",0)');

  dash.getRange('D3').setValue('RECENT REGISTRATIONS (Last 15)').setFontWeight('bold').setBackground('#232626').setFontColor('#FFFFFF');
  dash.getRange('D3:I3').merge();
  dash.getRange('D4:I4').setValues([['Timestamp','Name','Mobile','Stoppage','Total','Payment']]).setFontWeight('bold');
  dash.getRange('D5').setFormula('=QUERY(Registrations!A2:N,"SELECT A, B, C, G, N, H ORDER BY A DESC LIMIT 15",0)');

  dash.setColumnWidth(1, 280);
  dash.setColumnWidth(2, 120);
}

function setupSheet() {
  setupDashboard();
}
