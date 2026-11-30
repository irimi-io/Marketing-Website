const longestEmail = 254;
const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formulaPrefixes = ['=', '+', '-', '@'];
const referenceShape = /^[A-Za-z0-9_-]{1,64}$/;

function doPost(event) {
  const email = String(event.parameter.email || '').trim();
  if (!isAcceptableEmail(email)) return reply({ ok: false, error: 'invalid_email' });
  const reference = String(event.parameter.ref || '');
  const recordedReference = referenceShape.test(reference) ? reference : '';
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([new Date(), email, recordedReference]);
  return reply({ ok: true });
}

function isAcceptableEmail(email) {
  return email.length <= longestEmail && emailShape.test(email) && !formulaPrefixes.includes(email[0]);
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
