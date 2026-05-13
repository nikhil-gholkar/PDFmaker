import { PDFParse } from 'pdf-parse';
import { readFileSync, writeFileSync } from 'fs';
const p = new PDFParse({});
await p.load({ data: readFileSync('src/assets/GPF_NR _Format.pdf') });
const pages = p.shouldParse();
let text = '';
for (let i = 0; i < pages; i++) {
  text += `\n--- PAGE ${i+1} ---\n`;
  text += await p.getPageText(i);
}
writeFileSync('out.txt', text);
console.log('done, pages:', pages);
