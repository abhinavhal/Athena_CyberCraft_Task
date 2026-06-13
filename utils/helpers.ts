import { Page, expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

export async function screenshot(page: Page, name: string): Promise<void> {
  const dir = path.join('reports', 'screenshots');
  fs.mkdirSync(dir, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ path: path.join(dir, `${name}_${ts}.png`), fullPage: true });
}

export function randomSuffix(len = 6): string {
  return Math.random().toString(36).slice(2, 2 + len);
}

export async function waitForToast(page: Page): Promise<string> {
  const toast = page.locator('.oxd-toast-content-text').first();
  await toast.waitFor({ state: 'visible', timeout: 10_000 });
  return (await toast.innerText()).trim();
}

export async function assertToastContains(page: Page, keyword: string): Promise<void> {
  const text = await waitForToast(page);
  expect(text.toLowerCase()).toContain(keyword.toLowerCase());
}

export async function closeToastIfVisible(page: Page): Promise<void> {
  const close = page.locator('.oxd-toast-close').first();
  if (await close.isVisible()) await close.click();
}

export async function selectDropdownOption(page: Page, dropdownLocator: string, optionText: string): Promise<void> {
  await page.locator(dropdownLocator).click();
  await page.locator(`.oxd-select-dropdown >> text="${optionText}"`).click();
}

export async function typeAndSelectAutocomplete(page: Page, inputLocator: string, text: string): Promise<void> {
  await page.locator(inputLocator).fill(text);
  await page.locator('.oxd-autocomplete-option').first().waitFor({ state: 'visible', timeout: 8000 });
  await page.locator('.oxd-autocomplete-option').first().click();
}
