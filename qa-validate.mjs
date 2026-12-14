import fs from 'fs';
const d = JSON.parse(fs.readFileSync('qa-shots/recheck-results.json', 'utf8'));
console.log('JSON OK: checks=' + d.checks.length, 'pass=' + d.summary.checks_pass, 'fails=' + d.summary.checks_fail,
  'defects=' + d.defects.length, 'console=' + d.console_errors.length, 'failedReq=' + d.failed_requests.length);
