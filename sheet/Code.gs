const longestEmail = 254;
const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formulaPrefixes = ['=', '+', '-', '@'];

function doPost(event) {
  const email = String(event.parameter.email || '').trim();
  if (!isAcceptableEmail(email)) return reply({ ok: false, error: 'invalid_email' });
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([new Date(), email]);
  return reply({ ok: true });
}

function isAcceptableEmail(email) {
  return email.length <= longestEmail && emailShape.test(email) && !formulaPrefixes.includes(email[0]);
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
