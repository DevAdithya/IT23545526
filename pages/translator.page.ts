import { Page, Locator } from '@playwright/test';

export class TranslatorPage {
  readonly page: Page;
  readonly singlishInput: Locator;
  readonly sinhalaOutput: Locator;

  
  constructor(page: Page) {
    this.page = page;

    // Singlish input textarea
    this.singlishInput = page.locator('textarea').first();

    // Sinhala output text (NOT a textarea)
    this.sinhalaOutput = page.locator('div, p, span').filter({
      hasText: /[අ-ෆ]/ // Sinhala Unicode range
    }).first();
  }

  async open() {
    await this.page.goto('https://www.swifttranslator.com/', {
      waitUntil: 'domcontentloaded'
    });

    await this.singlishInput.waitFor({ state: 'visible' });
  }

  async typeSinglish(text: string) {
    await this.singlishInput.click();
    await this.singlishInput.fill(text);
  }

  async getSinhalaOutput() {
    // Wait for translation to appear
    await this.page.waitForTimeout(1500);
  
    // Get all visible text on page
    const fullText = await this.page.locator('body').innerText();
  
    // Extract only Sinhala words (filter UI noise)
    const sinhalaOnly = fullText.match(/[අ-ෆ]+/g);
  
    return sinhalaOnly ? sinhalaOnly.join(' ') : '';
  }
  
}
