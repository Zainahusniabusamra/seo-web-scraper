// src/crawlSiteAsync.ts
import { ConcurrentCrawler } from "./concurrentCrawler";
import { ExtractedPageData } from "./types"; 

export async function crawlSiteAsync(
  baseURL: string,
  maxConcurrency: number = 5,
  maxPages: number = 50
): Promise<Record<string, ExtractedPageData>> {
  const crawler = new ConcurrentCrawler(baseURL, maxConcurrency, maxPages);
  const pages = await crawler.crawl();
  return pages;
}