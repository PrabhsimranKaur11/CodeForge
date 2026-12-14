import fs from 'fs';
let rawData = fs.readFileSync('e:/projects/SyncUp/syncup-workspace/lint_output.json', 'utf8');
if (rawData.charCodeAt(0) === 0xFEFF) {
  rawData = rawData.slice(1);
}
const data = JSON.parse(rawData);
const errors = data.filter(f => f.errorCount > 0 || f.warningCount > 0);
let out = '';
for (const file of errors) {
  out += `\nFILE: ${file.filePath} (Errors: ${file.errorCount}, Warnings: ${file.warningCount})\n`;
  for (const msg of file.messages) {
    out += `  L${msg.line}:${msg.column} [${msg.severity === 2 ? 'ERROR' : 'WARNING'}] (${msg.ruleId}): ${msg.message}\n`;
  }
}
fs.writeFileSync('e:/projects/SyncUp/syncup-workspace/parse_lint_output.txt', out, 'utf8');
console.log("Done");
