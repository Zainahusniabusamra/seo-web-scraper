import fs from 'fs';
import path from 'path';

export interface ExtractedPageData {
  url: string;
  heading: string;
  first_paragraph: string;
  outgoing_links: string[];
  image_urls: string[];
}

export function writeJSONReport(
  pageData: Record<string, ExtractedPageData>,
  filename = "report.json"
): void {
  const sorted = Object.values(pageData).sort((a, b) => 
    a.url.localeCompare(b.url)
  );

  const jsonContent = JSON.stringify(sorted, null, 2);

  const fullPath = path.resolve(process.cwd(), filename);

  try {
    fs.writeFileSync(fullPath, jsonContent);
    console.log(`✅ Report successfully created: ${filename}`);
  } catch (err) {
    console.error(`❌ Error writing report file: ${err}`);
  }
}
