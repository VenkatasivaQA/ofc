import { chromium, Browser, BrowserContext } from '@playwright/test';

let browser: Browser;
let loggedInContext: BrowserContext;
let nonLoggedInContext: BrowserContext;

export class BrowserContextHelper {
  static async getBrowser(): Promise<Browser> {
    if (!browser) {
      browser = await chromium.launch();
    }
    return browser;
  }

  static async getNonLoggedInContext(): Promise<BrowserContext> {
    if (!nonLoggedInContext) {
      const browser = await this.getBrowser();
      nonLoggedInContext = await browser.newContext();
    }
    return nonLoggedInContext;
  }

  static async getLoggedInContext(): Promise<BrowserContext> {
    if (!loggedInContext) {
      const browser = await this.getBrowser();
      loggedInContext = await browser.newContext({
        storageState: 'storage/auth.json'
      });
    }
    return loggedInContext;
  }

  static async closeBrowser() {
    await browser?.close();
  }
}