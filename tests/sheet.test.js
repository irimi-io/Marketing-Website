import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { types } from 'node:util';
import vm from 'node:vm';

const scriptSource = readFileSync(new URL('../sheet/Code.gs', import.meta.url), 'utf8');

function loadScript() {
  const rows = [];
  const sheet = { appendRow: (row) => rows.push(row) };
  const globals = {
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheets: () => [sheet] }) },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (text) => ({ setMimeType: () => ({ text }) }),
    },
  };
  vm.createContext(globals);
  vm.runInContext(scriptSource, globals);
  const post = (parameter) => JSON.parse(globals.doPost({ parameter }).text);
  return { post, rows };
}

test('a signup appends the time and the trimmed email', () => {
  const { post, rows } = loadScript();
  assert.deepEqual(post({ email: '  ada@example.com ' }), { ok: true });
  assert.equal(rows.length, 1);
  assert.ok(types.isDate(rows[0][0]));
  assert.equal(rows[0][1], 'ada@example.com');
});

for (const [ref, recorded] of [[undefined, ''], ['ada-launch_1', 'ada-launch_1'], ['=HYPERLINK("x")', ''], ['a'.repeat(65), '']]) {
  test(`records the link reference ${JSON.stringify(ref)?.slice(0, 20)} as ${JSON.stringify(recorded)}`, () => {
    const { post, rows } = loadScript();
    post(ref === undefined ? { email: 'ada@example.com' } : { email: 'ada@example.com', ref });
    assert.equal(rows[0][2], recorded);
  });
}

for (const email of [undefined, '', 'not an email', 'ada@example', '=HYPERLINK("x")@a.co', '+1@a.co', '-a@b.co', `${'a'.repeat(250)}@b.co`]) {
  test(`rejects ${JSON.stringify(email)?.slice(0, 40)} without writing`, () => {
    const { post, rows } = loadScript();
    assert.deepEqual(post(email === undefined ? {} : { email }), { ok: false, error: 'invalid_email' });
    assert.equal(rows.length, 0);
  });
}
