const fs = require('fs');
const path = require('path');

class CsvResultReporter {
  constructor() {
    // Store results in memory until the run ends, then update one stable CSV report.
    this.resultsMap = new Map();
    this.csvPath = path.resolve(__dirname, '../TEST_CASES.csv');
  }

  // Playwright calls this for every test; this extracts the reusable test-case ID.
  onTestEnd(test, result) {
    // Match IDs like LOGIN-001, PROD-001, CART-001, CHK-001, E2E-001 anywhere at the start of the title
    const match = test.title.trim().match(/^([A-Z0-9]+-\d+)/i);
    if (!match) return;

    const testCaseId = match[1].toUpperCase();
    const status = result.status === 'passed' ? 'Pass' : 'Fail';
    this.resultsMap.set(testCaseId, status);
  }

  onEnd() {
    if (!fs.existsSync(this.csvPath)) return;

    const rawCsv = fs.readFileSync(this.csvPath, 'utf-8');
    const lines = rawCsv.split(/\r?\n/).filter((line) => line.trim() !== '');
    if (lines.length === 0) return;

    const headers = lines[0].split(',').map((h) => h.trim());
    let resultColIndex = headers.findIndex((h) => h.toLowerCase() === 'result');
    if (resultColIndex === -1) {
      headers.push('Result');
      resultColIndex = headers.length - 1;
    }

    const updatedLines = [headers.join(',')];

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',');
      const rowId = (cols[0] || '').trim().toUpperCase();

      while (cols.length <= resultColIndex) {
        cols.push('');
      }

      if (this.resultsMap.has(rowId)) {
        cols[resultColIndex] = this.resultsMap.get(rowId);
      }

      updatedLines.push(cols.map((c) => c.trim()).join(','));
    }

    fs.writeFileSync(this.csvPath, updatedLines.join('\n') + '\n', 'utf-8');
  }
}

module.exports = CsvResultReporter;