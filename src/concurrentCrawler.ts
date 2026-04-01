// src/concurrentCrawler.ts
import { normalizeURL } from "./normalizeURL";
import { extractPageData } from "./extractPageData";
import pLimit from "p-limit";
import fetch from "node-fetch";
import { ExtractedPageData } from "./types"; 

export class ConcurrentCrawler {
  baseURL: string;
  pages: Record<string, ExtractedPageData>;
  limit: ReturnType<typeof pLimit>;
  maxPages: number;
  shouldStop: boolean;
  allTasks: Set<Promise<void>>;

  constructor(baseURL: string, maxConcurrency: number = 5, maxPages: number = 50) {
    this.baseURL = baseURL;
    this.pages = {};
    this.limit = pLimit(maxConcurrency);
    this.maxPages = maxPages;
    this.shouldStop = false;
    this.allTasks = new Set();
  }

  private addPageVisit(normalizedURL: string): boolean {
    if (this.shouldStop) return false;
    if (this.pages[normalizedURL]) return false;
    if (Object.keys(this.pages).length >= this.maxPages) {
      this.shouldStop = true;
      console.log("Reached maximum number of pages to crawl.");
      return false;
    }
    return true;
  }

  private async getHTML(currentURL: string): Promise<string> {
    return this.limit(async () => {
      const res = await fetch(currentURL);
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("text/html")) {
        throw new Error(`content not HTML for ${currentURL}`);
      }
      return res.text();
    });
  }

   private async crawlPage(currentURL: string): Promise<void> {
    if (this.shouldStop) return;

    try {
      const baseURLObj = new URL(this.baseURL);
      const currentURLObj = new URL(currentURL);
      
      if (baseURLObj.hostname !== currentURLObj.hostname) {
        return;
      }
    } catch (err) {
      return;
    }

    const normalizedURL = normalizeURL(currentURL);
    
    if (!this.addPageVisit(normalizedURL)) return;

    let html: string;
    try {
      html = await this.getHTML(currentURL);
      console.log("Crawling:", currentURL);
    } catch (err: unknown) {
      if (err instanceof Error) console.log(err.message);
      return;
    }

    const data: ExtractedPageData = extractPageData(html, currentURL);
    this.pages[normalizedURL] = data;

    const promises = data.outgoing_links.map((nextURL: string) => {
      const task = this.crawlPage(nextURL).finally(() => this.allTasks.delete(task));
      this.allTasks.add(task);
      return task;
    });

    await Promise.all(promises);
  }

  async crawl(): Promise<Record<string, ExtractedPageData>> {
    await this.crawlPage(this.baseURL);
    await Promise.all(this.allTasks);
    return this.pages;
  }
}