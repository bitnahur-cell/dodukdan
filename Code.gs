/**
 * 도둑단 출석부 · Google Apps Script 저장소
 * 구글 시트(도둑단 출석부)에서 확장 프로그램 > Apps Script 에 붙여넣고 웹 앱으로 배포하세요.
 * 데이터는 같은 파일의 '웹데이터' 탭에 저장됩니다.
 */
const SHEET_NAME = '웹데이터';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['key', 'json', 'updated']);
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function rows_() {
  const sh = sheet_();
  const n = sh.getLastRow();
  return n < 2 ? [] : sh.getRange(2, 1, n - 1, 2).getValues();
}

function doGet(e) {
  const a = e.parameter.a;
  const list = rows_();
  if (a === 'members') {
    const items = list.filter(r => String(r[0]).indexOf('m:') === 0)
      .map(r => ({ id: String(r[0]).slice(2), name: JSON.parse(r[1]).name }));
    return out_({ ok: true, items });
  }
  if (a === 'att') {
    const w = String(e.parameter.w || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(w)) return out_({ ok: false, error: 'week' });
    const p = 'a:' + w + ':';
    const items = {};
    list.filter(r => String(r[0]).indexOf(p) === 0).forEach(r => { items[String(r[0]).slice(p.length)] = JSON.parse(r[1]); });
    return out_({ ok: true, items });
  }
  return out_({ ok: false, error: 'action' });
}

function put_(key, value) {
  const sh = sheet_();
  const keys = sh.getLastRow() < 2 ? [] : sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => r[0]);
  const i = keys.indexOf(key);
  const row = [key, value === null ? '' : JSON.stringify(value), new Date()];
  if (value === null) { if (i >= 0) sh.deleteRow(i + 2); return; }
  if (i >= 0) sh.getRange(i + 2, 1, 1, 3).setValues([row]);
  else sh.appendRow(row);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const okId = s => /^[a-z0-9]{4,40}$/i.test(String(s || ''));
    if (b.a === 'setMember' && okId(b.id)) {
      const name = String(b.name || '').trim().slice(0, 24);
      if (!name) return out_({ ok: false, error: 'name' });
      put_('m:' + b.id, { name });
      return out_({ ok: true });
    }
    if (b.a === 'delMember' && okId(b.id)) {
      put_('m:' + b.id, null);
      return out_({ ok: true });
    }
    if (b.a === 'setAtt' && okId(b.id) && /^\d{4}-\d{2}-\d{2}$/.test(String(b.w))) {
      const d = b.data || {};
      const clean = { name: String(d.name || '').slice(0, 24), c: {}, b: {}, at: Date.now() };
      Object.keys(d.c || {}).slice(0, 100).forEach(k => { if (/^[\w]{1,20}$/.test(k)) clean.c[k] = true; });
      Object.keys(d.b || {}).slice(0, 400).forEach(k => { if (/^[\w|]{1,30}$/.test(k)) clean.b[k] = true; });
      put_('a:' + b.w + ':' + b.id, clean);
      return out_({ ok: true });
    }
    return out_({ ok: false, error: 'bad request' });
  } finally {
    lock.releaseLock();
  }
}
