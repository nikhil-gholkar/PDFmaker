import { PDFParse } from 'pdf-parse';
import { readFileSync, writeFileSync } from 'fs';
const buf = readFileSync('src/assets/GPF_NR _Format.pdf');
const p = new PDFParse({ data: buf });
await p.load();
const pages = p.doc.numPages;
const result = [];
for (let i = 1; i <= pages; i++) {
  const pg = await p.doc.getPage(i);
  const tc = await pg.getTextContent();
  const items = tc.items.map(x => ({
    str: x.str,
    x: Math.round(x.transform[4]),
    y: Math.round(x.transform[5]),
    w: Math.round(x.width),
    h: Math.round(x.height)
  }));
  result.push({ page: i, items });
}
writeFileSync('coords.json', JSON.stringify(result, null, 2));
console.log('done, pages:', pages);
