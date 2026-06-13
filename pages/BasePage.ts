import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage
 * All page objects extend this class.
 * Provides semantic, re-usable Playwright helpers with smart waits.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── Navigation ─────────────────────────────────────────────────────
  async navigate(path: string): Promise<void> {
    const base = process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com';
    await this.page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded' });
  }

  get currentUrl(): string {
    return this.page.url();
  }

  async waitForUrlContains(partial: string): Promise<void> {
    await this.page.waitForURL(`**${partial}**`, { timeout: 20_000 });
  }

  // ── Interactions ───────────────────────────────────────────────────
  async clickElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(value);
  }

  async getTextContent(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.innerText()).trim();
  }

  // ── OrangeHRM-specific dropdown (oxd-select) ───────────────────────
  async selectOxdDropdown(triggerLocator: Locator, optionText: string): Promise<void> {
    await triggerLocator.click();
    const option = this.page.locator('.oxd-select-dropdown').locator(`text="${optionText}"`);
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  // ── Autocomplete (e.g. Employee Name, Hiring Manager) ─────────────
  async selectAutocomplete(inputLocator: Locator, searchText: string): Promise<void> {
    await inputLocator.fill(searchText);
    const firstOption = this.page.locator('.oxd-autocomplete-option').first();
    await firstOption.waitFor({ state: 'visible', timeout: 10_000 });
    await firstOption.click();
  }

  // ── Toast messages ─────────────────────────────────────────────────
  async getToastMessage(): Promise<string> {
    const toast = this.page.locator('.oxd-toast-content-text').first();
    await toast.waitFor({ state: 'visible', timeout: 10_000 });
    return (await toast.innerText()).trim();
  }

  // ── Validation errors ──────────────────────────────────────────────
  async getValidationErrors(): Promise<string[]> {
    await this.page.locator('.oxd-input-field-error-message').first()
      .waitFor({ state: 'visible', timeout: 8_000 });
    return await this.page.locator('.oxd-input-field-error-message').allInnerTexts();
  }

  // ── Visibility ─────────────────────────────────────────────────────
  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  // ── Screenshots ────────────────────────────────────────────────────
  async screenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `reports/screenshots/${name}.png`, fullPage: true });
  }
}
