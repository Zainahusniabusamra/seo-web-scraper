import { ConcurrentCrawler } from './concurrentCrawler';
import { writeJSONReport } from './report';

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.log("Usage: npm run start <URL> <maxConcurrency> <maxPages>");
    process.exit(1);
  }

  const baseURL = args[0];
  const maxConcurrency = parseInt(args[1]);
  const maxPages = parseInt(args[2]);

  const crawler = new ConcurrentCrawler(baseURL, maxConcurrency, maxPages);
  
  const pages = await crawler.crawl();

  writeJSONReport(pages, "report.json");
}

main();
